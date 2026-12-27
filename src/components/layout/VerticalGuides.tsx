/**
 * Dos líneas guía verticales fijas (solo escritorio): acompañan el scroll en los
 * bordes del contenedor de 1200 px y usan el token de tema claro/oscuro.
 */
export function VerticalGuides() {
  return (
    <>
      <div
        aria-hidden="true"
        className="vertical-guide vertical-guide--left pointer-events-none fixed inset-y-0 z-20 hidden w-px bg-guide md:block"
      />
      <div
        aria-hidden="true"
        className="vertical-guide vertical-guide--right pointer-events-none fixed inset-y-0 z-20 hidden w-px bg-guide md:block"
      />
    </>
  );
}
