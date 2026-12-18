import type { Fighter } from "./fighters";

const NBSP = "\u00a0";

/** French elides "que" before a vowel sound: qu’Aldo, but que Nurmagomedov. */
const que = (mot: string): string => (/^[AEIOUÉÈ]/i.test(mot) ? `qu’${mot}` : `que ${mot}`);
const grand = (f: Fighter): string => (f.genre === "f" ? "plus grande" : "plus grand");
const cm = (n: number): string => `${Math.abs(n)}${NBSP}cm`;

/** One plain sentence that says who has the edge, the way a commentator would. */
export function verdict(r: Fighter, b: Fighter): string {
  const dt = r.taille - b.taille;
  const da = r.allonge - b.allonge;
  if (dt === 0 && da === 0) return `Mêmes mesures${NBSP}: tout se jouera ailleurs.`;
  if (dt === 0) {
    const [x, y] = da > 0 ? [r, b] : [b, r];
    return `Même taille, mais ${x.nom} a ${cm(da)} d’allonge de plus ${que(y.nom)}.`;
  }
  if (da === 0) {
    const [x, y] = dt > 0 ? [r, b] : [b, r];
    return `Même allonge, mais ${x.nom} est ${grand(x)} ${que(y.nom)} de ${cm(dt)}.`;
  }
  if (Math.sign(dt) === Math.sign(da)) {
    const x = dt > 0 ? r : b;
    return `${x.nom} a l’avantage partout${NBSP}: ${cm(dt)} de taille et ${cm(da)} d’allonge en plus.`;
  }
  const [x, y] = dt > 0 ? [r, b] : [b, r];
  return `${x.nom} est ${grand(x)} de ${cm(dt)}, mais ${y.nom} a ${cm(da)} d’allonge de plus.`;
}
