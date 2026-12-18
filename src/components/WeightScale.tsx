import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { fighters } from "../data/fighters";
import { divisions, kilos, positionSurBalance, type Division } from "../data/divisions";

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
            <li key={c.nom} className={`champion${c.photo ? "" : " champion--sans-photo"}`}>
              {c.photo && (
                <span className="champion-photo">
                  <img src={fighters[c.photo].photo} alt="" loading="lazy" decoding="async" />
                </span>
              )}
              {c.nom}
              {c.note && <small> {c.note}</small>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function WeightScale() {
  const [choix, setChoix] = useState("h-155");
  const division = divisions.find((d) => d.id === choix) ?? divisions[0];
  if (!division) return null;

  const bouton = (d: Division) => (
    <button
      key={d.id}
      type="button"
      className={`categorie categorie--${d.genre}`}
      style={{ left: `${positionSurBalance(d.limite)}%` }}
      aria-pressed={d.id === choix}
      aria-label={etiquette(d)}
      onClick={() => setChoix(d.id)}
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

      <div className="balance">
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
          <span />
          <span>Femmes</span>
        </div>
        {POIDS.map((poids) => {
          const h = divisions.find((d) => d.genre === "h" && d.limite === poids);
          const f = divisions.find((d) => d.genre === "f" && d.limite === poids);
          const active = division.limite === poids;
          const cellule = (d: Division | undefined) =>
            d ? (
              <button type="button" aria-pressed={d.id === choix} aria-label={etiquette(d)} onClick={() => setChoix(d.id)}>
                {d.nom}
              </button>
            ) : (
              <span />
            );
          return (
            <div key={poids} className={`miroir-ligne${active ? " miroir-ligne--active" : ""}`}>
              {cellule(h)}
              <span className="miroir-poids" aria-hidden="true">
                {poids}
              </span>
              {cellule(f)}
            </div>
          );
        })}
      </div>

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
    </section>
  );
}
