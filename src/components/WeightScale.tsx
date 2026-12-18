import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { divisions, kilos, positionSurBalance, type Division } from "../data/divisions";
import { useMedia } from "../hooks";

const NBSP = "\u00a0";
const CHIFFRES = [120, 140, 160, 180, 200, 220, 240, 260];
const POIDS = [...new Set(divisions.map((d) => d.limite))].sort((a, b) => a - b);

const etiquette = (d: Division): string => `Poids ${d.nom.toLowerCase()}, ${d.genre === "h" ? "hommes" : "femmes"}, jusqu’à ${d.limite} livres`;

function Detail({ division }: { division: Division }) {
  const fourchette = division.plancher ? `De ${division.plancher} à ${division.limite}${NBSP}lb` : `Jusqu’à ${division.limite}${NBSP}lb`;
  return (
    <div className="detail">
      <div>
        <p className="detail-nom">Poids {division.nom.toLowerCase()}</p>
        <p className="detail-limite">
          {division.genre === "h" ? "Hommes" : "Femmes"}, {fourchette.charAt(0).toLowerCase() + fourchette.slice(1)}{" "}
          <span>
            soit {kilos(division.limite)}
            {NBSP}kg au plus
          </span>
        </p>
      </div>
      <div>
        <h3>Parmi celles et ceux qui y ont tenu la ceinture</h3>
        <ul className="champions">
          {division.champions.map((c) => (
            <li key={c.nom} className="champion">
              {c.nom}
              {c.note && <small>{c.note}</small>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The same width at which styles.css swaps the horizontal scale for the mirrored list. */
const LISTE_EN_MIROIR = "(max-width: 1100px)";

function DetailAnime({ division }: { division: Division }) {
  return (
    <div aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={division.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.18 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
        >
          <Detail division={division} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function WeightScale() {
  const [choix, setChoix] = useState("h-155");
  const [auClavier, setAuClavier] = useState(false);
  // In the mirrored list the detail opens under the chosen row, so choosing never pushes the result off screen.
  const enMiroir = useMedia(LISTE_EN_MIROIR);
  const division = divisions.find((d) => d.id === choix) ?? divisions[0];
  if (!division) return null;

  // A click with detail 0 comes from the keyboard (Enter or Space): the needle then moves without animating.
  const choisir = (id: string) => (e: MouseEvent<HTMLButtonElement>) => {
    setAuClavier(e.detail === 0);
    setChoix(id);
  };

  const bouton = (d: Division) => (
    <button
      key={d.id}
      type="button"
      className={`categorie categorie--${d.genre}`}
      style={{ left: `${positionSurBalance(d.limite)}%` }}
      aria-pressed={d.id === choix}
      aria-label={etiquette(d)}
      onClick={choisir(d.id)}
    >
      {d.genre === "h" ? (
        <>
          <span className="categorie-nom">{d.nom}</span>
          <span className="categorie-poids">{d.limite}</span>
        </>
      ) : (
        <>
          <span className="categorie-poids">{d.limite}</span>
          <span className="categorie-nom">{d.nom}</span>
        </>
      )}
    </button>
  );

  return (
    <section className="section section--blanc" id="categories" aria-labelledby="titre-categories">
      <div className="tete">
        <h2 id="titre-categories">Onze catégories, une balance</h2>
        <p>
          La pesée a lieu la veille du combat. Pour un titre, aucune tolérance : une livre de trop, et la ceinture n’est plus en jeu
          pour celui qui l’a manquée.
        </p>
      </div>

      <div className={`balance${auClavier ? " balance--clavier" : ""}`}>
        <span className="balance-legende balance-legende--h">Hommes</span>
        <span className="balance-legende balance-legende--f">Femmes</span>
        <div className="balance-graduations" aria-hidden="true" />
        <div className="balance-regle" aria-hidden="true" />
        {CHIFFRES.map((c) => (
          <span key={c} className="balance-chiffre" style={{ left: `${positionSurBalance(c)}%` }} aria-hidden="true">
            {c === 260 ? `${c}${NBSP}lb` : c}
          </span>
        ))}
        <div className="aiguille-rail" style={{ transform: `translateX(${positionSurBalance(division.limite)}%)` }} aria-hidden="true">
          <span className="aiguille" />
        </div>
        {divisions.filter((d) => d.genre === "h").map(bouton)}
        {divisions.filter((d) => d.genre === "f").map(bouton)}
      </div>

      <div className="miroir">
        <div className="axe" aria-hidden="true" />
        <div className="miroir-tete" aria-hidden="true">
          <span>Hommes</span>
          <span className="miroir-unite">lb</span>
          <span>Femmes</span>
        </div>
        {POIDS.map((poids) => {
          const h = divisions.find((d) => d.genre === "h" && d.limite === poids);
          const f = divisions.find((d) => d.genre === "f" && d.limite === poids);
          const active = division.limite === poids;
          const cellule = (d: Division | undefined) =>
            d ? (
              <button type="button" aria-pressed={d.id === choix} aria-label={etiquette(d)} onClick={choisir(d.id)}>
                {d.nom}
              </button>
            ) : (
              <span />
            );
          return (
            <div key={poids}>
              <div className={`miroir-ligne${active ? " miroir-ligne--active" : ""}`}>
                {cellule(h)}
                <span className="miroir-poids" aria-hidden="true">
                  {poids}
                </span>
                {cellule(f)}
              </div>
              {enMiroir && active && (
                <div className="miroir-detail">
                  <DetailAnime division={division} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!enMiroir && <DetailAnime division={division} />}
    </section>
  );
}
