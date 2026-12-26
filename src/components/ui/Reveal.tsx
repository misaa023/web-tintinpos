import type { CSSProperties, ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { cx } from '@/lib/cx';

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Retardo en ms para un escalonado suave (máx. 60–120 ms). */
  delay?: number;
};

/**
 * Bloque que aparece una sola vez con opacity + translateY (CSS, sin librería).
 * El estado visible lo marca useReveal cuando entra en viewport.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useReveal<HTMLDivElement>();
  const style =
    delay > 0
      ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties)
      : undefined;

  return (
    <div ref={ref} className={cx('reveal', className)} style={style}>
      {children}
    </div>
  );
}
