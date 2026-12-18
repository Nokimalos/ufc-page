// Twelve rough silhouettes for the "Face à face" mark, one per idea, drawn fast to judge on a board.
import { writeFileSync } from "node:fs";

const R = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;
const ticks = (x: number, y0: number, y1: number, step = 6, long = 5) =>
  Array.from({ length: Math.floor((y1 - y0) / step) + 1 }, (_, i) => {
    const y = y0 + i * step, w = i % long === 0 ? 10 : 5;
    return R(x - w / 2, y - 0.6, w, 1.2);
  }).join("") + R(x - 0.6, y0, 1.2, y1 - y0);
const mirror = (d: string) => `<g transform="translate(100 0) scale(-1 1)"><path d="${d}"/></g>`;

// A head in profile facing right, cut in straight segments like the condensed type.
const tete = "M14 18H62L74 30V46L82 60L74 64V70L78 74L72 78L74 86L62 92V100H14Z";
const vignettes: Record<string, string> = {
  "01-toise": `<path d="${R(22, 22, 20, 70)}${R(58, 34, 20, 58)}${ticks(50, 14, 92)}"/>`,
  "02-blocs-axe": `<path d="${R(16, 24, 26, 60)}${R(58, 24, 26, 60)}${ticks(50, 14, 94)}"/>`,
  "03-profils": `<g transform="translate(-6 0) scale(.62 .9)"><path d="${tete}"/></g>${mirror(`M0 0`)}<g transform="translate(106 0) scale(-.62 .9)"><path d="${tete}"/></g>`,
  "04-reserve-profils": `<path fill-rule="evenodd" d="M8 14H92V96H8Z M44 14H56L52 30V40L46 48L52 52V58L48 62L52 66L48 72L54 80V96H46V80L52 72L48 66L52 62L48 58V52L54 48L48 40V30Z"/>`,
  "05-ff-miroir": `<path d="M8 16H26V94H8Z M26 16H48V30H26Z M26 48H42V60H26Z"/>${mirror("M8 16H26V94H8Z M26 16H48V30H26Z M26 48H42V60H26Z")}`,
  "06-poings": `<path d="M6 36H40V44H46V52H40V60H46V68H40V76H6Z"/>${mirror("M6 36H40V44H46V52H40V60H46V68H40V76H6Z")}`,
  "07-ring-dessus": `<path fill-rule="evenodd" d="M12 12H88V88H12Z M20 20V80H80V20Z"/><path d="${R(8, 8, 16, 16)}${R(76, 76, 16, 16)}"/><path d="M22 22L78 78" stroke="#000" stroke-width="3" stroke-dasharray="4 5"/>`,
  "08-chevrons": `<path d="M10 20L44 55L10 90V72L26 55L10 38Z"/>${mirror("M10 20L44 55L10 90V72L26 55L10 38Z")}`,
  "09-parentheses": `<path d="M34 12C16 30 16 80 34 98H44C28 80 28 30 44 12Z"/>${mirror("M34 12C16 30 16 80 34 98H44C28 80 28 30 44 12Z")}<path d="${ticks(50, 20, 90)}"/>`,
  "10-balance": `<path d="${R(8, 70, 84, 3)}"/>${Array.from({ length: 15 }, (_, i) => `<path d="${R(10 + i * 5.7, 62 + (i % 5 === 0 ? -6 : 0), 1.4, i % 5 === 0 ? 8 : 6)}"/>`).join("")}<path d="M48 22H52V78H48Z"/><path d="M42 16H58L50 28Z"/>`,
  "11-regards": `<path d="M8 46L40 40L44 50L40 60L8 54Z"/>${mirror("M8 46L40 40L44 50L40 60L8 54Z")}<path d="${ticks(50, 20, 80)}"/>`,
  "12-epaules": `<path d="M30 20H44V50L46 56H6V96H44V20Z M10 56C10 44 18 40 30 40"/>${mirror("M30 20H44V50L46 56H6V96H44V20Z")}`,
};

for (const [nom, corps] of Object.entries(vignettes)) {
  writeFileSync(`vignettes/${nom}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110">${corps}</svg>\n`);
}
const cases = Object.keys(vignettes).map((n) => {
  const src = `vignettes/${n}.svg`;
  return `<figure><div class="g"><img src="${src}"></div><div class="p"><img src="${src}" style="height:24px"><img src="${src}" style="height:16px"></div><figcaption>${n}</figcaption></figure>`;
}).join("");
writeFileSync("vignettes.html", `<!DOCTYPE html><meta charset="utf-8"><style>body{margin:0;padding:24px;font:14px system-ui;display:grid;grid-template-columns:repeat(6,1fr);gap:16px}
figure{margin:0;border:1px solid #ddd}.g{height:170px;display:grid;place-items:center}.g img{height:150px}.p{display:flex;gap:14px;align-items:center;justify-content:center;padding:8px;background:#f3f3f3}figcaption{padding:6px 8px;font-weight:600}</style>${cases}`);
console.log(Object.keys(vignettes).length, "vignettes");
