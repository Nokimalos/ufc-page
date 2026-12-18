import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { fighters, type Fighter } from "../data/fighters";
import { fights, type Fight } from "../data/fights";
import { EASE_ENTREE, EASE_GLISSE, EASE_SORTIE, useIntro } from "../hooks";
import { FitName } from "./FitName";

type Cote = "rouge" | "bleu";
const COTES: readonly Cote[] = ["rouge", "bleu"];
const sens = (cote: Cote): number => (cote === "rouge" ? -1 : 1);
const NBSP = "\u00a0";

function variantesCoin(cote: Cote, reduce: boolean): Variants {
  if (reduce) {
    return {
      intro: { opacity: 0 },
      entree: { opacity: 0 },
      centre: { opacity: 1 },
      sortie: { opacity: 0, transition: { duration: 0.15 } },
    };
  }
  const s = sens(cote);
  return {
    intro: { transform: `translateX(${s * 45}%)`, opacity: 0 },
    entree: { transform: `translateX(${s * 12}%)`, opacity: 0 },
    centre: { transform: "translateX(0%)", opacity: 1 },
    sortie: { transform: `translateX(${s * 12}%)`, opacity: 0, transition: { duration: 0.2, ease: EASE_SORTIE } },
  };
}

interface CoinProps {
  fighter: Fighter;
  cote: Cote;
  intro: boolean;
  reduce: boolean;
  maxNom: number;
}

function CoinContenu({ fighter, cote, intro, reduce, maxNom }: CoinProps) {
  return (
    <motion.div
      className="coin-contenu"
      variants={variantesCoin(cote, reduce)}
      initial={intro ? "intro" : "entree"}
      animate="centre"
      exit="sortie"
      transition={intro ? { duration: 0.9, delay: 0.3, ease: EASE_ENTREE } : { duration: 0.56, delay: 0.06, ease: EASE_ENTREE }}
    >
      <FitName className="coin-nom" text={fighter.nom.toUpperCase()} max={maxNom} />
      <img className="coin-photo" src={fighter.photo} alt="" draggable={false} />
    </motion.div>
  );
}

interface LigneProps {
  label: string;
  rouge: Fighter;
  bleu: Fighter;
  valeurs: [string, string];
  secondaire?: boolean;
}

function Ligne({ label, rouge, bleu, valeurs, secondaire = false }: LigneProps) {
  return (
    <div className={`mesure-ligne${secondaire ? " mesure-ligne--secondaire" : ""}`}>
      <dt>{label}</dt>
      <dd>
        <span className="sr-only">{rouge.nom}{NBSP}: </span>
        {valeurs[0]}
      </dd>
      <dd>
        <span className="sr-only">{bleu.nom}{NBSP}: </span>
        {valeurs[1]}
      </dd>
    </div>
  );
}

function Fiche({ fight }: { fight: Fight }) {
  const rouge = fighters[fight.rouge];
  const bleu = fighters[fight.bleu];
  const vainqueur = fighters[fight.vainqueur];
  return (
    <>
      <p className="fiche-evenement">{fight.evenement}</p>
      <p className="fiche-date">
        <time dateTime={fight.dateIso}>{fight.date}</time>
      </p>
      <p className="fiche-lieu">{fight.lieu}</p>
      <p className="fiche-titre">{fight.titre}</p>
      <dl className="mesures">
        <Ligne label="Taille" rouge={rouge} bleu={bleu} valeurs={[`${rouge.taille}${NBSP}cm`, `${bleu.taille}${NBSP}cm`]} />
        <Ligne label="Allonge" rouge={rouge} bleu={bleu} valeurs={[`${rouge.allonge}${NBSP}cm`, `${bleu.allonge}${NBSP}cm`]} />
        <Ligne label="Pays" rouge={rouge} bleu={bleu} valeurs={[rouge.pays, bleu.pays]} secondaire />
      </dl>
      <div className="resultat">
        <p className="resultat-label">Résultat</p>
        <p className="resultat-vainqueur">
          {vainqueur.nom} par {fight.methode}
        </p>
        <p className="resultat-temps nb">
          {fight.round}
          <sup>{fight.round === 1 ? "er" : "e"}</sup> round, {fight.temps}
        </p>
      </div>
    </>
  );
}

function Onglets({ index, onChoisir, reduce }: { index: number; onChoisir: (i: number) => void; reduce: boolean }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = fights.length;
    const cibles: Record<string, number> = { ArrowRight: (index + 1) % n, ArrowLeft: (index - 1 + n) % n, Home: 0, End: n - 1 };
    const suivant = cibles[e.key];
    if (suivant === undefined) return;
    e.preventDefault();
    onChoisir(suivant);
    refs.current[suivant]?.focus();
  };

  return (
    <div className="onglets" role="tablist" aria-label="Combats historiques" onKeyDown={onKeyDown}>
      {fights.map((f, i) => {
        const actif = i === index;
        return (
          <button
            key={f.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`onglet-${f.id}`}
            className="onglet"
            aria-selected={actif}
            aria-controls="combat-panneau"
            tabIndex={actif ? 0 : -1}
            onClick={() => onChoisir(i)}
          >
            {actif && (
              <motion.span
                layoutId="indicateur-combat"
                className="onglet-indicateur"
                transition={{ duration: reduce ? 0 : 0.42, ease: EASE_GLISSE }}
              />
            )}
            <span className="onglet-evenement">{f.evenement}</span>
            <span className="onglet-noms">
              {fighters[f.rouge].nom} – {fighters[f.bleu].nom}
            </span>
            <span className="onglet-date">{f.date}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Names start 100 px below the top of the stage and must end before the fight card begins. */
const HAUT_DES_NOMS = 100;
const INTERLIGNE_NOMS = 0.8;

function useHauteurNoms(ficheRef: RefObject<HTMLDivElement | null>): number {
  const [max, setMax] = useState(250);
  useLayoutEffect(() => {
    const fiche = ficheRef.current;
    const scene = fiche?.parentElement;
    if (!fiche || !scene) return;
    const calculer = () => {
      if (window.matchMedia("(max-width: 760px)").matches) {
        setMax(250);
        return;
      }
      const place = fiche.offsetTop - HAUT_DES_NOMS - 16;
      setMax(Math.round(Math.max(96, Math.min(250, place / INTERLIGNE_NOMS))));
    };
    calculer();
    const ro = new ResizeObserver(calculer);
    ro.observe(scene);
    ro.observe(fiche);
    return () => ro.disconnect();
  }, [ficheRef]);
  return max;
}

export function FaceOff() {
  const [index, setIndex] = useState(0);
  const fight = fights[index] ?? fights[0];
  const reduce = useReducedMotion() ?? false;
  const intro = useIntro();
  const premierAffichage = useRef(true);
  const heroRef = useRef<HTMLElement>(null);
  const ficheRef = useRef<HTMLDivElement>(null);
  const maxNom = useHauteurNoms(ficheRef);

  // 1:1 with scroll: as the face-off leaves the screen, the corners step back toward their edges.
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const reculRouge = useTransform(scrollYProgress, [0, 1], ["0vw", "-9vw"]);
  const reculBleu = useTransform(scrollYProgress, [0, 1], ["0vw", "9vw"]);

  // Warm the other fights' photos once the first screen has loaded, so a switch never shows an empty corner.
  useEffect(() => {
    const precharger = () => {
      for (const f of fights) {
        for (const id of [f.rouge, f.bleu]) {
          const img = new Image();
          img.src = fighters[id].photo;
        }
      }
    };
    // Safari has no requestIdleCallback; the DOM typings declare it anyway.
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(precharger, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = window.setTimeout(precharger, 1200);
    return () => window.clearTimeout(t);
  }, []);

  if (!fight) return null;
  const introCetteFois = intro && premierAffichage.current;

  const choisir = (i: number) => {
    premierAffichage.current = false;
    setIndex(i);
  };

  return (
    <section ref={heroRef} className="hero" id="combats" aria-labelledby="titre-hero">
      <div className="scene" role="tabpanel" id="combat-panneau" aria-labelledby={`onglet-${fight.id}`} tabIndex={0}>
        <div className="plateau">
          {COTES.map((cote) => (
            <motion.div
              key={cote}
              className={`coin coin--${cote}`}
              style={reduce ? undefined : { x: cote === "rouge" ? reculRouge : reculBleu }}
            >
              <AnimatePresence initial={intro}>
                <CoinContenu
                  key={fight.id}
                  fighter={fighters[cote === "rouge" ? fight.rouge : fight.bleu]}
                  cote={cote}
                  intro={introCetteFois}
                  reduce={reduce}
                  maxNom={maxNom}
                />
              </AnimatePresence>
            </motion.div>
          ))}
          <motion.div
            className="axe"
            aria-hidden="true"
            style={{ originY: 0 }}
            initial={intro ? { scaleY: 0 } : false}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.45, ease: EASE_ENTREE }}
          />
        </div>
        <motion.div
          ref={ficheRef}
          className="fiche"
          initial={intro ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.85 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={fight.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.2, delay: 0.08 } }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
            >
              <Fiche fight={fight} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
      <div className="hero-pied">
        <h1 id="titre-hero">Trois face-à-face qui ont fait l’UFC</h1>
        <Onglets index={index} onChoisir={choisir} reduce={reduce} />
      </div>
    </section>
  );
}
