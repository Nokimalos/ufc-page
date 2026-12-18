import { fighters, roster, type Fighter } from "./fighters";

const NBSP = "\u00a0";

/** The three measures the comparator draws, in the order of its rows. */
export const mesures = (f: Fighter) => ({ taille: f.taille, allonge: f.allonge, envergure: f.allonge - f.taille });

/** Largest gap any pair of fighters can produce on any row: the chart is scaled so this one still fits. */
export const ECART_MAX = Math.max(
  ...roster.flatMap((a) =>
    roster.map((b) => {
      const [ma, mb] = [mesures(fighters[a]), mesures(fighters[b])];
      return Math.max(Math.abs(ma.taille - mb.taille), Math.abs(ma.allonge - mb.allonge), Math.abs(ma.envergure - mb.envergure));
    }),
  ),
);

/**
 * Pixels per centimetre for a half-chart of `demi` pixels: the largest possible gap fills it minus a margin,
 * never more than 8 px, rounded to half pixels so the graduations stay crisp. The same step drives the bars
 * and the axis, so "one graduation is one centimetre" holds at every width.
 */
export function pasParCentimetre(demi: number, ecartMax = ECART_MAX, marge = 12): number {
  if (demi <= marge) return 1;
  return Math.max(1, Math.min(8, Math.floor(((demi - marge) / ecartMax) * 2) / 2));
}

/** French elides "que" before a vowel sound: qu’Aldo, but que Nurmagomedov. */
const que = (nom: string): string => (/^[AEIOUÉÈ]/i.test(nom) ? `qu’${nom}` : `que ${nom}`);
const cm = (n: number): string => `${Math.abs(n)}${NBSP}cm`;

/** States the two measured gaps and nothing more: the comparator measures size, it does not predict a fight. */
export function verdict(r: Fighter, b: Fighter): string {
  const dt = r.taille - b.taille;
  const da = r.allonge - b.allonge;
  if (dt === 0 && da === 0) return "Même taille, même allonge.";
  if (dt === 0) {
    const [x, y] = da > 0 ? [r, b] : [b, r];
    return `Même taille, mais ${x.nom} a ${cm(da)} d’allonge de plus ${que(y.nom)}.`;
  }
  if (da === 0) {
    const [x, y] = dt > 0 ? [r, b] : [b, r];
    return `Même allonge, mais ${x.nom} mesure ${cm(dt)} de plus ${que(y.nom)}.`;
  }
  const [grand, petit] = dt > 0 ? [r, b] : [b, r];
  if (Math.sign(dt) === Math.sign(da)) {
    return `${grand.nom} mesure ${cm(dt)} de plus ${que(petit.nom)} et a ${cm(da)} d’allonge en plus.`;
  }
  return `${grand.nom} mesure ${cm(dt)} de plus ${que(petit.nom)}, qui a ${cm(da)} d’allonge en plus.`;
}
