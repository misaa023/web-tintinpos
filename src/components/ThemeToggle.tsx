import { Moon, Sun } from 'lucide-react';
import type { Theme } from '@/hooks/useTheme';
import { cx } from '@/lib/cx';

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

/** Botón de 44×44 que alterna tema claro marfil / oscuro pizarra. */
export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const dark = theme === 'dark';
  const label = dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors duration-150 hover:bg-surface-2"
    >
      <Sun
        aria-hidden="true"
        strokeWidth={1.9}
        className={cx(
          'absolute h-[18px] w-[18px] transition-[opacity,rotate,scale] duration-200 ease-[var(--ease-out)]',
          dark ? 'rotate-0 scale-100 opacity-100' : '-rotate-45 scale-75 opacity-0',
        )}
      />
      <Moon
        aria-hidden="true"
        strokeWidth={1.9}
        className={cx(
          'absolute h-[18px] w-[18px] transition-[opacity,rotate,scale] duration-200 ease-[var(--ease-out)]',
          dark ? 'rotate-45 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100',
        )}
      />
    </button>
  );
}
