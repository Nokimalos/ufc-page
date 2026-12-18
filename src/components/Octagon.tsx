import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const NBSP = "\u00a0";

/** Regular octagon with a vertex at 0°, so the red and blue corners sit on the horizontal axis. */
function octogone(cx: number, cy: number, rayon: number): string {
  const points = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return `${(cx + rayon * Math.cos(a)).toFixed(1)} ${(cy + rayon * Math.sin(a)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

const CX = 300;
const CY = 280;
const RAYON = 230;
const RAYON_REDUIT = (RAYON * 25) / 30;
const POTEAUX = Array.from({ length: 8 }, (_, i) => i).filter((i) => i % 4 !== 0);

const faits: readonly { label: string; valeur: string; detail?: string }[] = [
  { label: "Diamètre", valeur: `9,14${NBSP}m`, detail: `7,62${NBSP}m dans la version réduite` },
  { label: "Grillage", valeur: `1,75${NBSP}m au-dessus de la toile` },
  { label: "Durée", valeur: `3 rounds de 5${NBSP}minutes`, detail: "5 rounds pour un titre ou un combat principal" },
  { label: "Repos", valeur: `1${NBSP}minute entre deux rounds` },
  { label: "Juges", valeur: `3 juges, 10${NBSP}points par round`, detail: "10 au vainqueur du round, 9 ou moins à l’autre" },
  { label: "Victoire", valeur: "KO, soumission ou décision des juges" },
];

export function Octagon() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  // The fence is drawn at the pace of the scroll and is complete once the section's top passes a third of the
  // screen, so arriving through the nav link always shows the whole plan.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 35%"] });
  const trace = useTransform(scrollYProgress, [0.15, 1], [0, 1]);

  return (
    <section ref={ref} className="section section--noir" id="octogone" aria-labelledby="titre-octogone">
      <div className="octogone">
        <svg
          className="plan"
          viewBox="0 0 600 600"
          role="img"
          aria-label="Plan de l’Octogone vu du dessus : 9,14 mètres d’un sommet à l’autre, coin rouge et coin bleu face à face."
        >
          <path d={octogone(CX, CY, RAYON_REDUIT)} fill="none" stroke="#9a9aa0" strokeWidth="1" strokeDasharray="4 6" />
          <path d={octogone(CX, CY, RAYON)} fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="2" />
          <motion.path
            d={octogone(CX, CY, RAYON)}
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinejoin="miter"
            style={{ pathLength: reduce ? 1 : trace }}
          />
          <line x1={CX - RAYON + 14} y1={CY} x2={CX + RAYON - 14} y2={CY} stroke="#fff" strokeWidth="1" strokeDasharray="2 6" />
          <g fill="#fff">
            {POTEAUX.map((i) => {
              const a = (i * Math.PI) / 4;
              return <rect key={i} x={CX + RAYON * Math.cos(a) - 3} y={CY + RAYON * Math.sin(a) - 3} width="6" height="6" />;
            })}
          </g>
          <rect x={CX - RAYON - 8} y={CY - 8} width="16" height="16" fill="#d20a0a" />
          <rect x={CX + RAYON - 8} y={CY - 8} width="16" height="16" fill="#1446c4" />
          <text className="etiquette" x={CX - RAYON + 72} y={CY + 38} fontWeight="600">
            Coin rouge
          </text>
          <text className="etiquette" x={CX + RAYON - 72} y={CY + 38} fontWeight="600" textAnchor="end">
            Coin bleu
          </text>
          <text className="etiquette" x={CX} y={CY - RAYON_REDUIT + 82} fontWeight="600" textAnchor="middle" fill="#9a9aa0">
            7,62 m, version réduite
          </text>
          <g stroke="#9a9aa0" strokeWidth="1">
            <line x1={CX - RAYON} y1={CY + 16} x2={CX - RAYON} y2={578} />
            <line x1={CX + RAYON} y1={CY + 16} x2={CX + RAYON} y2={578} />
          </g>
          <g stroke="#fff" strokeWidth="1">
            <line x1={CX - RAYON} y1="566" x2={CX - 40} y2="566" />
            <line x1={CX + 40} y1="566" x2={CX + RAYON} y2="566" />
            <line x1={CX - RAYON - 6} y1="572" x2={CX - RAYON + 6} y2="560" />
            <line x1={CX + RAYON - 6} y1="572" x2={CX + RAYON + 6} y2="560" />
          </g>
          <text className="etiquette" x={CX} y="574" fontWeight="700" textAnchor="middle">
            9,14 m
          </text>
        </svg>
        <div>
          <h2 className="h2" id="titre-octogone">
            Huit côtés, 9,14{NBSP}mètres
          </h2>
          <p className="chapeau">
            Huit côtés plutôt que quatre : des angles plus ouverts, et un grillage à la place des cordes. Deux coins seulement portent
            une couleur, face à face.
          </p>
          <dl className="faits">
            {faits.map((f) => (
              <div className="fait" key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  {f.valeur}
                  {f.detail && <small>{f.detail}</small>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
