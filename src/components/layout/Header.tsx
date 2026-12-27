import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ChevronRight, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { useLeadRequest } from '@/components/LeadRequestProvider';
import { ThemeToggle } from '@/components/ThemeToggle';
import { APP_URL, NAV_LINKS } from '@/content/site';
import type { Theme } from '@/hooks/useTheme';
import { cx } from '@/lib/cx';
import { EASE_OUT } from '@/lib/motion';

type HeaderProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

const SCROLL_THRESHOLD = 16;
const MOBILE_MENU_ID = 'mobile-menu';

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { openLeadRequest } = useLeadRequest();

  // Compactación sutil de la cápsula: solo cambia una clase cuando se cruza el umbral.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > SCROLL_THRESHOLD);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Resalta el enlace de la sección visible (solo escritorio).
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = NAV_LINKS.map((link) => document.getElementById(link.href.slice(1))).filter(
      (node): node is HTMLElement => node !== null,
    );
    if (sections.length === 0) return;

    // Guarda qué secciones cruzan la franja central del viewport y marca la primera en orden de menú.
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) visible.add(href);
          else visible.delete(href);
        }
        const first = NAV_LINKS.find((link) => visible.has(link.href));
        setActiveHref(first ? first.href : '');
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Menú móvil: Escape cierra y devuelve el foco; al pasar a escritorio también se cierra.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onBreakpoint = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 lg:px-6 lg:pt-4" data-scrolled={scrolled}>
      <div className="pointer-events-none mx-auto w-full max-w-[1160px]">
        <div className="site-header__capsule pointer-events-auto flex h-16 items-center justify-between gap-2 rounded-full border border-line bg-header pl-4 pr-2 shadow-[var(--shadow-menu)] sm:pl-5 lg:h-[68px] lg:pl-6 lg:pr-3">
          <a
            href="#inicio"
            aria-label="TinTínPOS — ir al inicio"
            className="inline-flex min-h-11 shrink-0 items-center rounded-full"
          >
            <BrandLogo className="h-9 lg:h-10" />
          </a>

          <nav aria-label="Secciones principales" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={activeHref === link.href ? 'location' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center rounded-full px-3 text-sm font-semibold text-ink transition-colors duration-150 hover:text-amber-text lg:inline-flex"
            >
              Ingresar
              <span className="sr-only"> (abre en una pestaña nueva)</span>
            </a>

            <button
              type="button"
              onClick={(event) =>
                openLeadRequest('FREE', { returnFocus: event.currentTarget })
              }
              className="btn btn--amber btn--sm hidden sm:inline-flex"
            >
              Probar gratis
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls={MOBILE_MENU_ID}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors duration-150 hover:bg-surface-2 lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <m.div
              id={MOBILE_MENU_ID}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="pointer-events-auto mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-line bg-card p-3 shadow-[var(--shadow-menu)] lg:hidden"
            >
              <nav aria-label="Secciones principales (móvil)" className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={cx(
                      'flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-semibold text-ink transition-colors duration-150 hover:bg-surface-2',
                      activeHref === link.href && 'bg-surface-2',
                    )}
                  >
                    {link.label}
                    <ChevronRight className="h-4 w-4 text-faint" aria-hidden="true" />
                  </a>
                ))}
              </nav>
              <div className="mt-2 grid gap-2 border-t border-line pt-3">
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="btn btn--outline w-full"
                >
                  Ingresar
                  <span className="sr-only"> (abre en una pestaña nueva)</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const returnFocus = menuButtonRef.current;
                    closeMenu();
                    openLeadRequest('FREE', { returnFocus });
                  }}
                  className="btn btn--amber w-full"
                >
                  Probar gratis
                </button>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
