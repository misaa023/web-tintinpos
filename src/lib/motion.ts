/** Curva estándar de salida del proyecto (150–250 ms para microinteracciones). */
export const EASE_OUT: [number, number, number, number] = [0.2, 0, 0, 1];

/** Resorte corto para el indicador que se desliza entre pestañas/opciones. */
export const PILL_SPRING = {
  type: 'spring',
  stiffness: 480,
  damping: 38,
  mass: 0.7,
} as const;

/** Entrada del hero: contenedor con escalonado corto (máx. 60 ms entre ítems). */
export const HERO_CONTAINER = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
} as const;

export const HERO_ITEM = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: EASE_OUT },
  },
} as const;
