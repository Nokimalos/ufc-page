import { credits, CREDIT_NOTE } from "../data/credits";
import { Logo } from "./Logo";

const CALENDRIER = "https://www.ufc.com/events";
const FIGHT_PASS = "https://ufcfightpass.com";

function LienExterne({ href, className, children }: { href: string; className: string; children: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  );
}

export function Nav() {
  return (
    <header className="nav">
      <a className="wordmark" href="#combats" aria-label="Face à face, retour au premier écran">
        <Logo decoratif />
      </a>
      <nav className="nav-liens" aria-label="Sections">
        <a href="#combats">Combats</a>
        <a href="#comparateur">Comparateur</a>
        <a href="#octogone">L’Octogone</a>
        <a href="#categories">Catégories</a>
      </nav>
      <LienExterne className="btn btn--rouge" href={CALENDRIER}>
        Calendrier des événements
      </LienExterne>
    </header>
  );
}

export function FinalCall() {
  return (
    <section className="section section--rouge" aria-labelledby="titre-appel">
      <div className="appel">
        <h2 className="h2" id="titre-appel">
          Les mesures sont prises.
          <br />
          Il manque le combat.
        </h2>
        <div className="appel-bas">
          <p>Prochaines cartes, horaires et billetterie : tout est sur le site officiel de l’UFC.</p>
          <div className="appel-actions">
            <LienExterne className="btn btn--blanc" href={CALENDRIER}>
              Voir le calendrier
            </LienExterne>
            <LienExterne className="btn btn--noir" href={FIGHT_PASS}>
              Regarder sur UFC Fight Pass
            </LienExterne>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="pied">
      <div className="pied-haut">
        <div>
          <Logo className="wordmark" />
          <p className="pied-mention">
            Concept non officiel, réalisé à titre de démonstration. Sans lien avec l’UFC, Zuffa ou TKO Group Holdings. UFC est une
            marque déposée de Zuffa, LLC.
          </p>
        </div>
        <div className="credits">
          <h3>Photos, Wikimedia Commons</h3>
          <ul>
            {credits.map((c) => (
              <li key={c.sujet}>
                <a href={c.source} target="_blank" rel="noopener noreferrer">
                  {c.sujet}
                </a>{" "}
                : {c.auteur}, {c.licence}
              </li>
            ))}
          </ul>
          <p className="credits-note">{CREDIT_NOTE}</p>
        </div>
      </div>
    </footer>
  );
}
