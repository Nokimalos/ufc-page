import { LOGO } from "../data/logo";

interface Props {
  className?: string;
  /** When the logo sits inside a link that already names it, it is decorative. */
  decoratif?: boolean;
}

/** "Face à face": the word and its reflection meet on the measuring axis. Header version, for 24 to 40 px. */
export function Logo({ className, decoratif = false }: Props) {
  return (
    <svg
      className={className}
      viewBox={LOGO.viewBox}
      xmlns="http://www.w3.org/2000/svg"
      {...(decoratif ? { "aria-hidden": true, focusable: false } : { role: "img", "aria-label": "Face à face" })}
    >
      <g transform={LOGO.gauche.transform}>
        <path fill="var(--rouge)" d={LOGO.gauche.d} />
      </g>
      <g transform={LOGO.droite.transform}>
        <path fill="var(--bleu-sur-noir)" d={LOGO.droite.d} />
      </g>
      <path fill="var(--blanc)" d={LOGO.axe} />
    </svg>
  );
}
