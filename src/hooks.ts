import { useLayoutEffect, useState, type RefObject } from "react";
import { useReducedMotion } from "motion/react";

export const EASE_ENTREE = [0.16, 1, 0.3, 1] as const;
export const EASE_SORTIE = [0.7, 0, 0.84, 0] as const;
export const EASE_GLISSE = [0.65, 0, 0.35, 1] as const;

/** True only on the first visit of the session, and never with reduced motion (index.html sets `.vu`). */
export function useIntro(): boolean {
  const reduce = useReducedMotion() ?? false;
  const [premiereVisite] = useState(() => !document.documentElement.classList.contains("vu"));
  return premiereVisite && !reduce;
}

export function useLargeur(ref: RefObject<HTMLElement | null>): number {
  const [largeur, setLargeur] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setLargeur(el.clientWidth);
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setLargeur(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return largeur;
}

/** Reads a pixel length custom property, so JS geometry follows the CSS breakpoints. */
export function useLongueurCss(ref: RefObject<HTMLElement | null>, nom: string, largeur: number): number {
  const [valeur, setValeur] = useState(8);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const lu = parseFloat(getComputedStyle(el).getPropertyValue(nom));
    if (Number.isFinite(lu)) setValeur(lu);
  }, [ref, nom, largeur]);
  return valeur;
}
