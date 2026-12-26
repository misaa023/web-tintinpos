import { useRef, useState, type KeyboardEvent } from 'react';
import { m } from 'framer-motion';
import { Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { PREVIEW_TABS } from '@/content/site';
import { cx } from '@/lib/cx';
import { EASE_OUT, PILL_SPRING } from '@/lib/motion';

const TAB_PANEL_ID = 'preview-panel';

export function Preview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeTab = PREVIEW_TABS[activeIndex];

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = PREVIEW_TABS.length;
    let next: number | null = null;

    if (event.key === 'ArrowRight') next = (index + 1) % count;
    else if (event.key === 'ArrowLeft') next = (index - 1 + count) % count;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;

    if (next === null) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="vista-previa"
      aria-labelledby="vista-previa-title"
      className="py-20 md:py-24 lg:py-28"
    >
      <Container>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[36rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-text">
              Vista previa
            </p>
            <h2
              id="vista-previa-title"
              className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink"
            >
              Mirá el sistema por dentro antes de empezar
            </h2>
          </div>
          <p className="max-w-[44ch] text-base leading-relaxed text-muted lg:pb-1 lg:text-right">
            Cuatro pantallas reales de TinTínPOS, con datos de un comercio de demostración.
            Cambiá de pestaña para recorrer el mostrador completo.
          </p>
        </Reveal>

        <Reveal delay={60} className="mt-10">
          <div
            role="tablist"
            aria-label="Pantallas de TinTínPOS"
            className="mx-auto flex w-fit max-w-full flex-wrap justify-center gap-1.5 rounded-2xl border border-line bg-card p-1.5 sm:rounded-full"
          >
            {PREVIEW_TABS.map((tab, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={`preview-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={TAB_PANEL_ID}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={cx(
                    'relative inline-flex min-h-11 items-center justify-center rounded-full px-4 text-sm font-semibold transition-colors duration-150 sm:px-5',
                    isActive ? 'text-surface' : 'text-muted hover:text-ink',
                  )}
                >
                  {isActive && (
                    <m.span
                      layoutId="preview-tab-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={PILL_SPRING}
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-7">
          <div
            id={TAB_PANEL_ID}
            role="tabpanel"
            aria-labelledby={`preview-tab-${activeTab.id}`}
            tabIndex={0}
            className="rounded-[24px]"
          >
            <div className="rounded-[24px] border border-line bg-card p-2 shadow-[var(--shadow-window)] sm:p-2.5">
              {/* Escenario oscuro: las 4 capturas se apilan y solo cambian opacity + translateY. */}
              <div className="relative aspect-[1447/851] w-full overflow-hidden rounded-[18px] bg-[#0a0e1b]">
                {PREVIEW_TABS.map((tab, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <img
                      key={tab.id}
                      src={tab.image}
                      alt={tab.alt}
                      width={tab.width}
                      height={tab.height}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      aria-hidden={!isActive}
                      className={cx(
                        'absolute inset-0 h-full w-full object-contain transition-[opacity,translate] duration-300 ease-[var(--ease-out)]',
                        isActive
                          ? 'z-10 translate-y-0 opacity-100'
                          : 'pointer-events-none z-0 translate-y-2 opacity-0',
                      )}
                    />
                  );
                })}
              </div>
            </div>

            <m.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="mt-8 grid gap-5 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-text">
                  {activeTab.label}
                </p>
                <h3 className="mt-2 max-w-[26ch] text-[1.55rem] font-semibold leading-[1.15] text-ink sm:text-[1.7rem]">
                  {activeTab.title}
                </h3>
                <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-muted sm:text-base">
                  {activeTab.description}
                </p>
              </div>
              <ul className="flex flex-col gap-3 self-center border-t border-line pt-5 md:col-span-5 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                {activeTab.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-[15px] leading-snug text-ink">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-text"
                      aria-hidden="true"
                      strokeWidth={2.6}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </m.div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
