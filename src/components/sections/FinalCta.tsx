import { m } from 'motion/react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { useLeadRequest } from '@/components/LeadRequestProvider';
import { FINAL_CTA } from '@/content/site';
import { EASE_OUT, VIEWPORT_ONCE } from '@/lib/motion';

export function FinalCta() {
  const { openLeadRequest } = useLeadRequest();

  return (
    <section
      id="empezar"
      aria-labelledby="empezar-title"
      className="relative isolate overflow-hidden pb-20 md:pb-24 lg:pb-28"
    >
      <div aria-hidden="true" className="aura-stage -z-10">
        <span
          className="aura-orb aura-orb--amber right-[-14%] top-[-34%] h-[clamp(20rem,42vw,34rem)] w-[clamp(20rem,42vw,34rem)]"
          style={{ animationDelay: '-4s' }}
        />
        <span
          className="aura-orb aura-orb--indigo bottom-[-46%] left-[-10%] h-[clamp(18rem,38vw,30rem)] w-[clamp(18rem,38vw,30rem)]"
          style={{ animationDelay: '-10s' }}
        />
      </div>

      <Container>
        <m.div
          initial={{ opacity: 0, y: 30, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="liquid-glass overflow-hidden rounded-[28px] px-6 py-9 sm:px-9 sm:py-11 lg:px-14 lg:py-14"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,var(--halo),transparent_68%)]"
          />

          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-text">
                {FINAL_CTA.kicker}
              </p>
              <h2
                id="empezar-title"
                className="mt-3 font-display text-[clamp(1.9rem,3.8vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-ink"
              >
                {FINAL_CTA.titleBefore}
                <span className="text-amber-text">{FINAL_CTA.titleHighlight}</span>
              </h2>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-muted sm:text-base">
                {FINAL_CTA.text}
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-muted">
                {FINAL_CTA.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2">
                    <Check
                      className="h-4 w-4 shrink-0 text-amber-text"
                      aria-hidden="true"
                      strokeWidth={2.6}
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 lg:pl-2">
              <button
                type="button"
                onClick={(event) =>
                  openLeadRequest('FREE', { returnFocus: event.currentTarget })
                }
                className="btn btn--amber btn--md group w-full"
              >
                {FINAL_CTA.primary.label}
                <ArrowRight
                  className="h-[18px] w-[18px] transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                  strokeWidth={2.2}
                />
              </button>
              <a
                href={FINAL_CTA.secondary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--md w-full"
              >
                <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={2} />
                {FINAL_CTA.secondary.label}
                <span className="sr-only"> (abre en una pestaña nueva)</span>
              </a>
              <a
                href={FINAL_CTA.login.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-2 text-sm font-semibold text-muted underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-amber-text"
              >
                {FINAL_CTA.login.label}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                  strokeWidth={2.2}
                />
                <span className="sr-only"> (abre en una pestaña nueva)</span>
              </a>
            </div>
          </div>
        </m.div>
      </Container>
    </section>
  );
}
