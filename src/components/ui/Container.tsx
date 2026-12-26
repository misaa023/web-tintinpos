import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

/** Ancho máximo y gutters consistentes para todas las secciones. */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cx('mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8', className)}>
      {children}
    </div>
  );
}
