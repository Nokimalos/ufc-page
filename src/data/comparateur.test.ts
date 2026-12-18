import { describe, expect, it } from "vitest";
import { fighters, roster } from "./fighters";
import { ECART_MAX, pasParCentimetre, verdict } from "./comparateur";

const NBSP = "\u00a0";

describe("chart scale", () => {
  it("knows the largest gap in the data: Jones's reach against Holloway or Nunes", () => {
    expect(ECART_MAX).toBe(40);
  });

  it("never lets the largest gap overflow a half-chart", () => {
    for (const demi of [130, 144, 179, 260, 300, 520]) {
      expect(pasParCentimetre(demi) * ECART_MAX).toBeLessThanOrEqual(demi - 12);
    }
  });

  it("gives distinct lengths to 33, 36, 37 and 40 cm at 1280 px", () => {
    const pas = pasParCentimetre(260);
    const longueurs = [33, 36, 37, 40].map((e) => e * pas);
    expect(new Set(longueurs).size).toBe(4);
    expect(pas).toBe(6);
  });

  it("caps the step at 8 px per centimetre on wide charts", () => {
    expect(pasParCentimetre(2000)).toBe(8);
  });
});

describe("verdict", () => {
  it("states the measured gaps without claiming more", () => {
    expect(verdict(fighters.jones, fighters.holloway)).toBe(`Jones mesure 13${NBSP}cm de plus que Holloway et a 40${NBSP}cm d’allonge en plus.`);
    for (const a of roster) for (const b of roster) if (a !== b) expect(verdict(fighters[a], fighters[b])).not.toMatch(/avantage|partout/);
  });

  it("handles an equal height and elides before a vowel", () => {
    expect(verdict(fighters.jones, fighters.adesanya)).toBe(`Même taille, mais Jones a 12${NBSP}cm d’allonge de plus qu’Adesanya.`);
  });

  it("handles an equal reach", () => {
    expect(verdict(fighters.aldo, fighters.khabib)).toBe(`Même allonge, mais Nurmagomedov mesure 8${NBSP}cm de plus qu’Aldo.`);
  });

  it("splits opposite edges between the two fighters", () => {
    expect(verdict(fighters.aldo, fighters.volkanovski)).toBe(`Aldo mesure 2${NBSP}cm de plus que Volkanovski, qui a 4${NBSP}cm d’allonge en plus.`);
  });
});
