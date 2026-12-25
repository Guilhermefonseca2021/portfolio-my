/**
 * Marca do site: </> em roxo de identidade (#8B3DFF) com a barra em
 * azul complementar, sobre o fundo #050615. Mesma arte do favicon
 * (src/app/icon.svg) — sem glow, sem sombra colorida.
 */
export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect width="100" height="100" rx="22" fill="#050615" />
      <rect
        x="1"
        y="1"
        width="98"
        height="98"
        rx="21"
        fill="none"
        stroke="#8b3dff"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <path
        d="M38 34 L20 50 L38 66"
        fill="none"
        stroke="#8b3dff"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M62 34 L80 50 L62 66"
        fill="none"
        stroke="#8b3dff"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M56 28 L44 72"
        fill="none"
        stroke="#4f7cff"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
