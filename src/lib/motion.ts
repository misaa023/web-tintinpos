import type { Variants } from 'motion/react';

/** Curva cinematográfica del proyecto: cubic-bezier(0.22, 1, 0.36, 1). */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Resorte corto para el indicador que se desliza entre pestañas/opciones. */
export const PILL_SPRING = {
  type: 'spring',
  stiffness: 480,
  damping: 38,
  mass: 0.7,
} as const;

/** Dispara las entradas una sola vez, cuando el bloque ya asoma en viewport. */
export const VIEWPORT_ONCE = { once: true, amount: 0.18 } as const;

/** Contenedor con escalonado corto para grillas de tarjetas (pasos, planes). */
export const STAGGER_CONTAINER: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

/** Ítem que sube y aparece con la curva del proyecto. */
export const RISE_ITEM: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: EASE_OUT },
  },
};

/** Entrada del hero: contenedor con escalonado corto. */
export const HERO_CONTAINER: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

export const HERO_ITEM: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: EASE_OUT },
  },
};
