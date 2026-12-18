// Builds the three logo routes for "Face à face" at the same level of finish.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ROUGE = "#d20a0a", BLEU = "#1446c4", BLEU_NOIR = "#3d6bff", NOIR = "#000000", BLANC = "#ffffff";
type Encres = { rouge: string; bleu: string; trait: string; texte: string };
const CLAIR: Encres = { rouge: ROUGE, bleu: BLEU, trait: NOIR, texte: NOIR };
const SOMBRE: Encres = { rouge: ROUGE, bleu: BLEU_NOIR, trait: BLANC, texte: BLANC };
const MONO: Encres = { rouge: NOIR, bleu: NOIR, trait: NOIR, texte: NOIR };
const MONO_BLANC: Encres = { rouge: BLANC, bleu: BLANC, trait: BLANC, texte: BLANC };

const mot = (f: string) => {
  const s = readFileSync(f, "utf8");
  const [w, h] = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)!.slice(1).map(Number) as [number, number];
  return { d: s.match(/ d="([^"]+)"/)![1]!, w, h };
};
// Wordmark metrics at 100 units of body: baseline 90, cap top 24.5, cap height 65.5.
const BASE = 90, CAP = 65.5, HAUT = BASE - CAP;
const nom = mot("mots/nom.svg"), face = mot("mots/face.svg"), e = mot("mots/e.svg");
const R = (x: number, y: number, w: number, h: number) => `M${+x.toFixed(2)} ${+y.toFixed(2)}h${+w.toFixed(2)}v${+h.toFixed(2)}h${+(-w).toFixed(2)}z`;
const axe = (x: number, y0: number, y1: number, pas: number, epais: number) => {
  let d = R(x - epais / 2, y0, epais, y1 - y0);
  for (let i = 0, y = y0; y <= y1 + 0.01; i++, y += pas) {
    const w = i % 5 === 0 ? pas * 1.7 : pas * 0.9;
    d += R(x - w / 2, y - epais / 2, w, epais);
  }
  return d;
};
const svg = (vb: [number, number, number, number], corps: string, titre: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map((n) => +n.toFixed(2)).join(" ")}" role="img" aria-label="${titre}">${corps}</svg>\n`;
const ecrire = (f: string, s: string) => { mkdirSync(f.slice(0, f.lastIndexOf("/")), { recursive: true }); writeFileSync(f, s); };

// ---- Route B: two heads in profile, nose to nose across the measuring axis. ----
// Head facing right in a 46 x 70 box: rounded skull, the features cut in short straight facets like the
// condensed type, the nose tip at x = 46 so it is the point nearest the axis.
const TETE = "M20 0C30 0 37 3 38.5 12L39 22L37.6 26L39.2 29L46 37L40.3 39.6L41 43.4L38.6 45L40.6 48.4L39 54Q37.5 57.5 33 57.5L27 58.5L27 70L3 70L4 58C-1 42 -1 2 20 0Z";
const PROFIL: [number, number][] = [[24, 0], [33, 2], [38.5, 12], [39, 22], [37.6, 26], [39.2, 29], [46, 37], [40.3, 39.6], [41, 43.4], [38.6, 45], [40.6, 48.4], [39, 54], [35, 57.5], [27, 58.5], [27, 70]];
const tete = (k: number, x: number, y: number, sens: 1 | -1, encre: string) =>
  `<path fill="${encre}" transform="translate(${+x.toFixed(2)} ${+y.toFixed(2)}) scale(${+(sens * k).toFixed(4)} ${+k.toFixed(4)})" d="${TETE}"/>`;
function dessinB(h: number, x0: number, y0: number, enc: Encres, graduations = true) {
  const k = h / 70, ecart = 5 * k, L = 46 * k, cx = x0 + L + ecart;
  const trait = graduations ? `<path fill="${enc.trait}" d="${axe(cx, y0 - 6 * k, y0 + h + 4 * k, 4.2 * k, 1.1 * k)}"/>` : "";
  return { corps: tete(k, x0, y0, 1, enc.rouge) + tete(k, x0 + 2 * (L + ecart), y0, -1, enc.bleu) + trait, largeur: 2 * (L + ecart) };
}

// ---- Route C: two corner blocks whose facing edges are the profiles; the faces live in the gap. ----
function dessinC(h: number, x0: number, y0: number, enc: Encres) {
  const k = h / 70, demi = 0.5 * h, nez = demi - 1.6 * k; // nose stops just short of the centre line
  const bord = PROFIL.map(([x, y]) => [x0 + nez - (46 - x) * k * 0.95, y0 + y * k] as const);
  const g = `M${x0} ${y0}` + bord.map(([x, y]) => `L${+x.toFixed(2)} ${+y.toFixed(2)}`).join("") + `L${x0} ${y0 + h}Z`;
  const d = `M${x0 + h} ${y0}` + bord.map(([x, y]) => `L${+(2 * x0 + h - x).toFixed(2)} ${+y.toFixed(2)}`).join("") + `L${x0 + h} ${y0 + h}Z`;
  return { corps: `<path fill="${enc.rouge}" d="${g}"/><path fill="${enc.bleu}" d="${d}"/>`, largeur: h };
}

// ---- Route A: the word and its reflection meet on the axis, like the names on the first screen. ----
function dessinA(x0: number, enc: Encres, graduations = true) {
  const ecart = 12;
  const gauche = `<g transform="translate(${+(x0 + face.w).toFixed(2)} 0) scale(-1 1)"><path fill="${enc.rouge}" d="${face.d}"/></g>`;
  const droite = `<g transform="translate(${+(x0 + face.w + 2 * ecart).toFixed(2)} 0)"><path fill="${enc.bleu}" d="${face.d}"/></g>`;
  const cx = x0 + face.w + ecart;
  const trait = graduations ? `<path fill="${enc.trait}" d="${axe(cx, HAUT - 12, BASE + 10, 4.4, 1.3)}"/>` : "";
  return { corps: gauche + droite + trait, largeur: 2 * (face.w + ecart) };
}

// Lockup: symbol at 1.45 cap heights, sitting on the baseline, one unit (the stroke) from the name.
const UNITE = 14; // stem of the 900 weight at 100 units of body, measured on the F
const nomEn = (x: number, enc: Encres) => `<g transform="translate(${+x.toFixed(2)} 0)"><path fill="${enc.texte}" d="${nom.d}"/></g>`;
for (const [cle, enc] of [["clair", CLAIR], ["sombre", SOMBRE], ["noir", MONO], ["blanc", MONO_BLANC]] as const) {
  // A: the mark is the wordmark itself.
  const a = dessinA(0, enc);
  ecrire(`pistes/a/a-logo-${cle}.svg`, svg([-2, HAUT - 14, a.largeur + 4, CAP + 26], a.corps, "Face à face"));
  // B and C: symbol + name.
  const hs = CAP * 1.45, y0 = BASE - hs;
  const b = dessinB(hs, 0, y0, enc);
  ecrire(`pistes/b/b-logo-${cle}.svg`, svg([-2, y0 - 8, b.largeur + UNITE * 1.6 + nom.w + 4, hs + 14], b.corps + nomEn(b.largeur + UNITE * 1.6, enc), "Face à face"));
  ecrire(`pistes/b/b-symbole-${cle}.svg`, svg([-2, y0 - 8, b.largeur + 4, hs + 14], b.corps, "Face à face"));
  const c = dessinC(hs, 0, y0, enc);
  ecrire(`pistes/c/c-logo-${cle}.svg`, svg([-2, y0 - 2, c.largeur + UNITE * 1.6 + nom.w + 4, hs + 4], c.corps + nomEn(c.largeur + UNITE * 1.6, enc), "Face à face"));
  ecrire(`pistes/c/c-symbole-${cle}.svg`, svg([-2, y0 - 2, c.largeur + 4, hs + 4], c.corps, "Face à face"));
}
// Favicons are redrawn for 16-32 px, not shrunk: no graduations, fatter gaps.
const fa = (() => {
  const g = `<g transform="translate(${e.w} 0) scale(-1 1)"><path fill="${ROUGE}" d="${e.d}"/></g><g transform="translate(${e.w + 10} 0)"><path fill="${BLEU}" d="${e.d}"/></g>`;
  return svg([-3, HAUT - 6, 2 * e.w + 16, CAP + 12], g, "Face à face");
})();
ecrire("pistes/a/a-favicon.svg", fa);
const fb = dessinB(70, 0, 0, CLAIR, false);
ecrire("pistes/b/b-favicon.svg", svg([-3, -8, fb.largeur + 6, 86], fb.corps, "Face à face"));
const fc = dessinC(70, 0, 0, CLAIR);
ecrire("pistes/c/c-favicon.svg", svg([0, 0, 70, 70], fc.corps, "Face à face"));
console.log("pistes écrites");
