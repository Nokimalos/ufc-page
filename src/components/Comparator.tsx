import { useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { fighters, roster, type FighterId } from "../data/fighters";
import { pasParCentimetre, verdict } from "../data/comparateur";
import { EASE_ENTREE, EASE_SORTIE, useLargeur } from "../hooks";

type Cote = "rouge" | "bleu";
const NBSP = "\u00a0";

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
            width={1200}
            height={1500}
            loading="lazy"
            decoding="async"
            draggable={false}
            initial={reduce ? { opacity: 0 } : { opacity: 0, transform: `translateX(${s * 5}%)` }}
            animate={{ opacity: 1, transform: "translateX(0%)", transition: { duration: reduce ? 0.15 : 0.3, ease: EASE_ENTREE } }}
            exit={
              reduce
                ? { opacity: 0, transition: { duration: 0.1 } }
                : { opacity: 0, transform: `translateX(${s * 5}%)`, transition: { duration: 0.14, ease: EASE_SORTIE } }
            }
          />
        </AnimatePresence>
      </div>
      <figcaption>
        <label className="portrait-coin" htmlFor={selectId}>
          {cote === "rouge" ? "Coin rouge" : "Coin bleu"}
        </label>
        <div className="selecteur">
          <select id={selectId} value={id} onChange={(e) => { const v = roster.find((f) => f === e.target.value); if (v) onChange(v); }}>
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

/** Width of "+40 cm" at 14 px bold, plus room: whether the label fits past the bar or goes inside it. */
const LARGEUR_ETIQUETTE = 58;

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
  const r = fighters[rouge];
  const b = fighters[bleu];
  const demi = largeur / 2;
  // One step for the three bars and the axis, fixed by the chart's width so the largest gap in the data still fits.
  const graduation = pasParCentimetre(demi);

  const lignes = [
    { label: "Taille", rouge: r.taille, bleu: b.taille, signe: false },
    { label: "Allonge", rouge: r.allonge, bleu: b.allonge, signe: false },
    { label: "Allonge moins taille", rouge: r.allonge - r.taille, bleu: b.allonge - b.taille, signe: true },
  ];

  return (
    <section className="section section--blanc" id="comparateur" aria-labelledby="titre-comparateur">
      <div className="tete">
        <h2 id="titre-comparateur">Mettez deux légendes face à face</h2>
        <p>Choisissez deux combattants. Chaque graduation vaut 1{"\u00a0"}cm.</p>
      </div>
      <div className="comparateur">
        <Portrait cote="rouge" id={rouge} autre={bleu} onChange={setRouge} reduce={reduce} />
        <div className="releve" ref={releveRef} style={{ "--graduation": `${graduation}px` } as CSSProperties}>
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
