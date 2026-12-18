import { useLayoutEffect, useRef } from "react";

interface Props {
  text: string;
  max: number;
  className: string;
  /** Reports the size that would fill the column, before `max`, so a pair of names can be balanced. */
  onNaturel?: (taille: number) => void;
  /** Moves the name down, in px, so two names of different sizes share a baseline. */
  decalage?: number;
}

/** Sets a name to the full width of its column, the way a fight poster does. */
export function FitName({ text, max, className, onNaturel, decalage = 0 }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const span = el?.firstElementChild;
    if (!el || !(span instanceof HTMLElement)) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const naturelle = span.offsetWidth;
      if (naturelle <= 0) return;
      const remplit = (100 * el.clientWidth) / naturelle;
      onNaturel?.(Math.round(remplit));
      el.style.fontSize = `${Math.min(max, remplit)}px`;
    };
    fit();
    void document.fonts.ready.then(fit);
    const ro = new ResizeObserver(fit);
    if (el.parentElement) ro.observe(el.parentElement);
    return () => ro.disconnect();
  }, [text, max, onNaturel]);

  return (
    <p ref={ref} className={className} style={decalage ? { translate: `0 ${decalage}px` } : undefined}>
      <span>{text}</span>
    </p>
  );
}
