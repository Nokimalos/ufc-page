import { describe, expect, it } from "vitest";
import { fighters } from "./fighters";
import { verdict } from "./verdict";
import { kilos, positionSurBalance } from "./divisions";

const NBSP = "\u00a0";

describe("verdict", () => {
  it("names the reach edge when both are the same height", () => {
    expect(verdict(fighters.jones, fighters.adesanya)).toBe(`Même taille, mais Jones a 12${NBSP}cm d’allonge de plus qu’Adesanya.`);
  });

  it("names the height edge when the reach is equal", () => {
    expect(verdict(fighters.aldo, fighters.khabib)).toBe(`Même allonge, mais Nurmagomedov est plus grand qu’Aldo de 8${NBSP}cm.`);
  });

  it("does not elide before a consonant", () => {
    expect(verdict(fighters.adesanya, fighters.jones)).toBe(`Même taille, mais Jones a 12${NBSP}cm d’allonge de plus qu’Adesanya.`);
    expect(verdict(fighters.khabib, fighters.makhachev)).toBe(`Même taille, mais Makhachev a 1${NBSP}cm d’allonge de plus que Nurmagomedov.`);
  });

  it("says who leads on both measures", () => {
    expect(verdict(fighters.aldo, fighters.adesanya)).toBe(
      `Adesanya a l’avantage partout${NBSP}: 23${NBSP}cm de taille et 25${NBSP}cm d’allonge en plus.`,
    );
  });

  it("splits the edges and agrees in gender", () => {
    expect(verdict(fighters.nunes, fighters.aldo)).toBe(`Nunes est plus grande de 3${NBSP}cm, mais Aldo a 3${NBSP}cm d’allonge de plus.`);
  });

  it("never leaves a colon at the start of a line", () => {
    for (const a of Object.values(fighters)) {
      for (const b of Object.values(fighters)) {
        if (a.id !== b.id) expect(verdict(a, b)).not.toMatch(/ :/);
      }
    }
  });
});

describe("weight scale", () => {
  it("converts pound limits to kilograms with a French decimal comma", () => {
    expect(kilos(155)).toBe("70,3");
    expect(kilos(205)).toBe("93,0");
    expect(kilos(265)).toBe("120,2");
  });

  it("places the scale ends at 0 and 100 %", () => {
    expect(positionSurBalance(110)).toBe(0);
    expect(positionSurBalance(270)).toBe(100);
    expect(positionSurBalance(155)).toBeCloseTo(28.125);
  });
});
