import { m } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { STEPS, whatsappLink } from '@/content/site';
import { RISE_ITEM, STAGGER_CONTAINER, VIEWPORT_ONCE } from '@/lib/motion';

export function Steps() {
  return (
    <section
      id="pasos"
      aria-labelledby="pasos-title"
      className="relative isolate border-y border-line-dark bg-band py-16 text-on-dark md:py-20"
    >
      <Container>
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[34rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber">
              Para empezar
            </p>
            <h2
              id="pasos-title"
              className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-on-dark"
            >
              Tres pasos para abrir la caja
            </h2>
          </div>
          <p className="max-w-[42ch] text-[15px] leading-relaxed text-on-dark-muted lg:pb-1 lg:text-right">
            Sin servidores propios ni instalación: TinTínPOS funciona en el navegador y tu
            equipo entra con su propio usuario.
          </p>
        </Reveal>

        <m.ol
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_ONCE}
          className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5"
        >
          {STEPS.map((step) => (
            <m.li
              key={step.number}
              variants={RISE_ITEM}
              className="liquid-glass liquid-glass--dark liquid-glass--interactive flex h-full flex-col rounded-[22px] p-6 sm:p-7"
            >
              <p className="flex items-center gap-3 font-display text-sm font-semibold tracking-[0.1em] text-amber">
                PASO {step.number}
                <span aria-hidden="true" className="h-px w-8 bg-amber/50" />
              </p>
              <h3 className="mt-3 text-xl font-semibold text-on-dark sm:text-[1.35rem]">
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-[38ch] text-[15px] leading-relaxed text-on-dark-muted">
                {step.text}
              </p>
            </m.li>
          ))}
        </m.ol>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-col gap-5 border-t border-line-dark pt-6 sm:flex-row sm:items-center sm:justify-between lg:mt-12">
            <p className="max-w-[54ch] text-[15px] leading-relaxed text-on-dark-muted">
              ¿Todavía no tenés usuario? Escribinos por WhatsApp y coordinamos el alta de tu
              comercio y tu plan.
            </p>
            <a
              href={whatsappLink('Hola, quiero información para empezar a usar TinTínPOS.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--on-dark btn--sm shrink-0 self-start sm:self-auto"
            >
              <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={2} />
              Escribinos por WhatsApp
              <span className="sr-only"> (abre en una pestaña nueva)</span>
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
