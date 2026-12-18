import { useLayoutEffect, useRef } from "react";

interface Props {
  text: string;
  max: number;
  className: string;
}

/** Sets a name to the full width of its column, the way a fight poster does. */
export function FitName({ text, max, className }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const span = el?.firstElementChild;
    if (!el || !(span instanceof HTMLElement)) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const naturelle = span.offsetWidth;
      if (naturelle > 0) el.style.fontSize = `${Math.min(max, (100 * el.clientWidth) / naturelle)}px`;
    };
    fit();
    void document.fonts.ready.then(fit);
    const ro = new ResizeObserver(fit);
    if (el.parentElement) ro.observe(el.parentElement);
    return () => ro.disconnect();
  }, [text, max]);

  return (
    <p ref={ref} className={className}>
      <span>{text}</span>
    </p>
  );
}
