import { useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { fighters, roster, type Fighter, type FighterId } from "../data/fighters";
import { EASE_ENTREE, EASE_SORTIE, useLargeur, useLongueurCss } from "../hooks";

type Cote = "rouge" | "bleu";
const NBSP = "\u00a0";

const elide = (mot: string): string => (/^[AEIOUÉÈ]/i.test(mot) ? `qu’${mot}` : `que ${mot}`);

/** One plain sentence that says who has the edge, the way a commentator would. */
export function verdict(r: Fighter, b: Fighter): string {
  const dt = r.taille - b.taille;
  const da = r.allonge - b.allonge;
  const grand = (f: Fighter) => (f.genre === "f" ? "plus grande" : "plus grand");
  if (dt === 0 && da === 0) return "Mêmes mesures : tout se jouera ailleurs.";
  if (dt === 0) {
    const [x, y] = da > 0 ? [r, b] : [b, r];
    return `Même taille, mais ${x.nom} a ${Math.abs(da)}${NBSP}cm d’allonge de plus ${elide(y.nom)}.`;
  }
  if (da === 0) {
    const [x, y] = dt > 0 ? [r, b] : [b, r];
    return `Même allonge, mais ${x.nom} est ${grand(x)} ${elide(y.nom)} de ${Math.abs(dt)}${NBSP}cm.`;
  }
  if (Math.sign(dt) === Math.sign(da)) {
    const x = dt > 0 ? r : b;
    return `${x.nom} a l’avantage partout : ${Math.abs(dt)}${NBSP}cm de taille et ${Math.abs(da)}${NBSP}cm d’allonge en plus.`;
  }
  const [x, y] = dt > 0 ? [r, b] : [b, r];
  return `${x.nom} est ${grand(x)} de ${Math.abs(dt)}${NBSP}cm, mais ${y.nom} a ${Math.abs(da)}${NBSP}cm d’allonge de plus.`;
}

interface PortraitProps {
  cote: Cote;
  id: FighterId;
  autre: FighterId;
  onChange: (id: FighterId) => void;
  reduce: boolean;
}

function Portrait({ cote, id, autre, onChange, reduce }: PortraitProps) {
  const fighter = fighters[id];
  const s = cote === "rouge" ? -1 : 1;
  const selectId = `coin-${cote}`;
  return (
    <figure className={`portrait portrait--${cote}`}>
      <div className="portrait-cadre">
        <AnimatePresence initial={false}>
          <motion.img
            key={id}
            src={fighter.photo}
            alt=""
            draggable={false}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: `${s * 8}%` }}
            animate={{ opacity: 1, x: "0%", transition: { duration: reduce ? 0.2 : 0.42, ease: EASE_ENTREE, delay: 0.05 } }}
            exit={reduce ? { opacity: 0, transition: { duration: 0.12 } } : { opacity: 0, x: `${s * 8}%`, transition: { duration: 0.18, ease: EASE_SORTIE } }}
          />
        </AnimatePresence>
      </div>
      <figcaption>
        <label className="portrait-coin" htmlFor={selectId}>
          {cote === "rouge" ? "Coin rouge" : "Coin bleu"}
        </label>
        <div className="selecteur">
          <select id={selectId} value={id} onChange={(e) => onChange(e.target.value as FighterId)}>
            {roster.map((f) => (
              <option key={f} value={f} disabled={f === autre}>
                {fighters[f].nom}
              </option>
            ))}
          </select>
        </div>
      </figcaption>
    </figure>
  );
}

interface LigneProps {
  label: string;
  rouge: number;
  bleu: number;
  signe: boolean;
  demi: number;
  graduation: number;
  noms: [string, string];
}

/** Rough width of "+37 cm" at 14px bold: enough to decide whether the label fits past the bar. */
const LARGEUR_ETIQUETTE = 64;

function LigneReleve({ label, rouge, bleu, signe, demi, graduation, noms }: LigneProps) {
  const ecart = rouge - bleu;
  const longueur = Math.abs(ecart) * graduation;
  const dedans = longueur + LARGEUR_ETIQUETTE + 8 > demi;
  const echelle = demi > 0 ? Math.min(1, longueur / demi) : 0;
  const format = (v: number) => `${signe && v > 0 ? "+" : ""}${v}`;
  const style = { "--longueur": `${longueur}px` } as CSSProperties;
  return (
    <div className="releve-ligne">
      <div className="releve-tete">
        <dt>{label}</dt>
        <dd>
          <span className="sr-only">{noms[0]}{NBSP}: </span>
          {format(rouge)}
          <span className="unite">cm</span>
        </dd>
        <dd>
          <span className="sr-only">{noms[1]}{NBSP}: </span>
          {format(bleu)}
          <span className="unite">cm</span>
        </dd>
      </div>
      <div className="piste" style={style} aria-hidden="true">
        <span className="barre barre--rouge" style={{ transform: `scaleX(${ecart > 0 ? echelle : 0})` }} />
        <span className="barre barre--bleu" style={{ transform: `scaleX(${ecart < 0 ? echelle : 0})` }} />
        <span className={`barre-valeur barre-valeur--rouge${dedans ? " barre-valeur--dedans" : ""}`} data-visible={ecart > 0}>
          +{Math.abs(ecart)}{NBSP}cm
        </span>
        <span className={`barre-valeur barre-valeur--bleu${dedans ? " barre-valeur--dedans" : ""}`} data-visible={ecart < 0}>
          +{Math.abs(ecart)}{NBSP}cm
        </span>
        <span className="egalite" data-visible={ecart === 0}>
          Égalité
        </span>
      </div>
    </div>
  );
}

export function Comparator() {
  const [rouge, setRouge] = useState<FighterId>("jones");
  const [bleu, setBleu] = useState<FighterId>("adesanya");
  const reduce = useReducedMotion() ?? false;
  const releveRef = useRef<HTMLDivElement>(null);
  const largeur = useLargeur(releveRef);
  const graduation = useLongueurCss(releveRef, "--graduation", largeur);
  const r = fighters[rouge];
  const b = fighters[bleu];
  const demi = largeur / 2;

  const lignes = [
    { label: "Taille", rouge: r.taille, bleu: b.taille, signe: false },
    { label: "Allonge", rouge: r.allonge, bleu: b.allonge, signe: false },
    { label: "Allonge moins taille", rouge: r.allonge - r.taille, bleu: b.allonge - b.taille, signe: true },
  ];

  return (
    <section className="section section--blanc" id="comparateur" aria-labelledby="titre-comparateur">
      <div className="tete">
        <h2 id="titre-comparateur">Mettez deux légendes face à face</h2>
        <p>
          Choisissez un combattant par coin. La barre part de l’axe vers celui qui a l’avantage, à raison d’un centimètre par
          graduation.
        </p>
      </div>
      <div className="comparateur">
        <Portrait cote="rouge" id={rouge} autre={bleu} onChange={setRouge} reduce={reduce} />
        <div className="releve" ref={releveRef}>
          <div className="axe" aria-hidden="true" />
          <dl>
          {lignes.map((l) => (
            <LigneReleve key={l.label} {...l} demi={demi} graduation={graduation} noms={[r.nom, b.nom]} />
          ))}
          <div className="ceintures">
            <dt>Ceintures</dt>
            <dd>
              <span className="sr-only">{r.nom}{NBSP}: </span>
              <ul>
                {r.ceintures.map((c) => (
                  <li key={c} className="ceinture">
                    {c}
                  </li>
                ))}
              </ul>
            </dd>
            <dd>
              <span className="sr-only">{b.nom}{NBSP}: </span>
              <ul>
                {b.ceintures.map((c) => (
                  <li key={c} className="ceinture">
                    {c}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          </dl>
        </div>
        <Portrait cote="bleu" id={bleu} autre={rouge} onChange={setBleu} reduce={reduce} />
      </div>
      <p className="verdict" aria-live="polite">
        {verdict(r, b)}
      </p>
    </section>
  );
}
