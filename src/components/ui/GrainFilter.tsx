/**
 * Filtro SVG de grano (feTurbulence) para superponer con CSS (`filter: url(#id)`).
 * Cada uso recibe un ID único (p. ej. `ttl-hero-noise`, `ttl-pricing-noise`).
 */
export function GrainFilter({ id }: { id: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
    >
      <defs>
        <filter
          id={id}
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.86"
            numOctaves="2"
            seed="11"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
    </svg>
  );
}
