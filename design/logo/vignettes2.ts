// Second round: ideas that might carry "face à face" in the form itself.
import { readFileSync, writeFileSync } from "node:fs";

const R = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;
const ticks = (x: number, y0: number, y1: number, step = 6, long = 5) =>
  Array.from({ length: Math.floor((y1 - y0) / step) + 1 }, (_, i) => {
    const y = y0 + i * step, w = i % long === 0 ? 10 : 5;
    return R(x - w / 2, y - 0.6, w, 1.2);
  }).join("") + R(x - 0.6, y0, 1.2, y1 - y0);
const word = readFileSync("vignettes/_face.svg", "utf8");
const [, vw, vh] = word.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)!.map(Number) as [string, number, number];
const d = word.match(/ d="([^"]+)"/)![1];

const head = "M0 0H30L38 10V24L46 34L38 38V42L42 46L36 50L38 58L28 62V70H0Z";
const v: Record<string, [string, string]> = {
  "13-front-a-front": ["0 0 100 110", `<path d="M14 96L34 28L48 22L50 30L36 96Z"/><path d="M86 96L66 28L52 22L50 30L64 96Z"/>`],
  "14-mot-miroir": [`0 0 ${vw * 2 + 14} ${vh}`, `<g transform="translate(${vw} 0) scale(-1 1)"><path d="${d}"/></g><g transform="translate(${vw + 14} 0)"><path d="${d}"/></g><path d="${ticks(vw + 7, 14, vh - 20, 5)}"/>`],
  "15-profils-axe": ["0 0 100 110", `<g transform="translate(6 18)"><path d="${head}"/></g><g transform="translate(94 18) scale(-1 1)"><path d="${head}"/></g><path d="${ticks(50, 10, 98)}"/>`],
  "16-tetes-16px": ["0 0 100 100", `<path d="M10 20H40L46 40L40 46V80H10Z"/><path d="M90 20H60L54 40L60 46V80H90Z"/>`],
};
for (const [n, [vb, body]] of Object.entries(v)) writeFileSync(`vignettes/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${body}</svg>\n`);
const cases = Object.keys(v).map((n) => `<figure><div class="g"><img src="vignettes/${n}.svg"></div><div class="p"><img src="vignettes/${n}.svg" style="height:24px"><img src="vignettes/${n}.svg" style="height:16px"></div><figcaption>${n}</figcaption></figure>`).join("");
writeFileSync("vignettes2.html", `<!DOCTYPE html><meta charset="utf-8"><style>body{margin:0;padding:24px;font:14px system-ui;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
figure{margin:0;border:1px solid #ddd}.g{height:190px;display:grid;place-items:center}.g img{max-height:160px;max-width:90%}.p{display:flex;gap:14px;align-items:center;justify-content:center;padding:8px;background:#f3f3f3}figcaption{padding:6px 8px;font-weight:600}</style>${cases}`);
