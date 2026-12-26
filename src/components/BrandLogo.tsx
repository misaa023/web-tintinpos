import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import logoSvg from '@/assets/tintinpos-logo.svg?raw';
import { cx } from '@/lib/cx';

type BrandLogoProps = {
  /** Alto del logo (p. ej. "h-9 md:h-10" en header, "h-11 lg:h-12" en footer). */
  className?: string;
  /** Fuerza los colores para fondos oscuros (footer / franja oscura). */
  onDark?: boolean;
  /** Tintinea la campana una sola vez al montar (por defecto true). */
  ringOnMount?: boolean;
};

/** Duración del tintineo (coincide con la animación CSS `ttl-bell-ring`). */
const RING_DURATION_MS = 600;
const RING_CLEANUP_MS = RING_DURATION_MS + 100;

/**
 * Logo real de TinTínPOS (toldo + campana + wordmark) como SVG inline sin fondo.
 * - El SVG se importa como raw desde `src/assets/tintinpos-logo.svg` (fuente única).
 * - Solo la capa `.ttl-bell` rota: 0 → -10 → 8 → -4 → 0 en ~600 ms.
 * - Se dispara una vez al montar y en hover/focus; nunca en loop.
 * - Respeta prefers-reduced-motion (no anima y deja la campana quieta).
 */
export function BrandLogo({ className, onDark = false, ringOnMount = true }: BrandLogoProps) {
  const reduceMotion = useReducedMotion();
  const [ringing, setRinging] = useState(false);
  const cleanupTimer = useRef<number | null>(null);
  const frame = useRef<number | null>(null);

  const clearPending = useCallback(() => {
    if (cleanupTimer.current !== null) {
      window.clearTimeout(cleanupTimer.current);
      cleanupTimer.current = null;
    }
    if (frame.current !== null) {
      window.cancelAnimationFrame(frame.current);
      frame.current = null;
    }
  }, []);

  const ring = useCallback(() => {
    if (reduceMotion) return;
    clearPending();
    // Quita la clase, deja que el navegador pinte y la vuelve a poner para reiniciar la animación.
    setRinging(false);
    frame.current = window.requestAnimationFrame(() => {
      frame.current = window.requestAnimationFrame(() => {
        frame.current = null;
        setRinging(true);
        cleanupTimer.current = window.setTimeout(() => {
          setRinging(false);
          cleanupTimer.current = null;
        }, RING_CLEANUP_MS);
      });
    });
  }, [clearPending, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) {
      clearPending();
      setRinging(false);
      return;
    }
    if (ringOnMount) ring();
    return clearPending;
  }, [clearPending, reduceMotion, ring, ringOnMount]);

  return (
    <span
      className={cx(
        'brand-logo inline-flex shrink-0 items-center',
        onDark && 'brand-logo--on-dark',
        ringing && 'is-ringing',
        className,
      )}
      onPointerEnter={ring}
      onFocus={ring}
      onAnimationEnd={(event) => {
        if (event.animationName === 'ttl-bell-ring') setRinging(false);
      }}
    >
      <span
        aria-hidden="true"
        className="brand-logo__svg block h-full"
        // SVG propio y versionado del repo (no proviene de input del usuario).
        dangerouslySetInnerHTML={{ __html: logoSvg }}
      />
      <span className="sr-only">TinTínPOS</span>
    </span>
  );
}
