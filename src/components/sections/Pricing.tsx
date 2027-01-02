import { useCallback, useState, type PointerEvent, type ReactNode } from 'react';
import { m } from 'motion/react';
import { Check, Info, Minus } from 'lucide-react';
import { GrainFilter } from '@/components/ui/GrainFilter';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { useLeadRequest } from '@/components/LeadRequestProvider';
import {
  BILLING_OPTIONS,
  PLANS,
  type Billing,
  type Plan,
  whatsappLink,
} from '@/content/site';
import { cx } from '@/lib/cx';
import { formatARS, getPlanPrice } from '@/lib/format';
import {
  EASE_OUT,
  PILL_SPRING,
  RISE_ITEM,
  STAGGER_CONTAINER,
  VIEWPORT_ONCE,
} from '@/lib/motion';

function PlanLine({
  children,
  strong = false,
  excluded = false,
}: {
  children: ReactNode;
  strong?: boolean;
  excluded?: boolean;
}) {
  return (
    <li
      className={cx(
        'flex items-start gap-2.5 text-[15px] leading-snug',
        strong ? 'font-semibold text-ink' : excluded ? 'text-faint' : 'text-muted',
      )}
    >
      {excluded ? (
        <Minus
          className="mt-0.5 h-4 w-4 shrink-0 text-faint"
          aria-hidden="true"
          strokeWidth={2.6}
        />
      ) : (
        <Check
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-text"
          aria-hidden="true"
          strokeWidth={2.6}
        />
      )}
      <span>{children}</span>
    </li>
  );
}

function PlanCard({
  plan,
  billing,
  onSpot,
}: {
  plan: Plan;
  billing: Billing;
  onSpot: (event: PointerEvent<HTMLElement>) => void;
}) {
  const price = getPlanPrice(plan, billing);
  const headingId = `plan-${plan.code.toLowerCase()}`;
  const { openLeadRequest } = useLeadRequest();
  const caption =
    plan.monthly === 0
      ? 'Gratis para siempre, sin vencimiento.'
      : billing === 'annual' && price.billedAnnually
        ? `Facturado anual: ${formatARS(price.billedAnnually)} · ahorrás ${formatARS(plan.monthly * 12 - price.billedAnnually)}`
        : 'Facturado mes a mes.';

  return (
    <m.article
      aria-labelledby={headingId}
      onPointerMove={onSpot}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.38, ease: EASE_OUT }}
      className={cx(
        'spot-card flex h-full flex-col',
        plan.featured &&
          'border-t-4 border-t-amber p-7 shadow-[var(--shadow-window)] sm:p-9 lg:p-10',
        !plan.featured && 'p-6 sm:p-8',
      )}
    >
      <div aria-hidden="true" className="spot-card__glow" />

      <div className="spot-card__content flex h-full flex-col">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full border border-line bg-inset px-3 py-1 font-display text-[11px] font-semibold tracking-[0.16em] text-muted">
            {plan.code}
          </span>
          {plan.badge && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-text/30 bg-amber-soft px-3 py-1 text-xs font-semibold text-amber-text">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber" />
              {plan.badge}
            </span>
          )}
        </div>

        <h3 id={headingId} className="mt-5 text-2xl font-semibold text-ink">
          {plan.name}
        </h3>
        <p className="mt-1.5 min-h-[2.625rem] text-sm leading-relaxed text-muted">{plan.tagline}</p>

        <div className="mt-6 flex items-end gap-2">
          <m.span
            key={`${plan.code}-${billing}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: EASE_OUT }}
            className="tnum inline-block font-display text-[2.5rem] font-semibold leading-none tracking-[-0.03em] text-ink sm:text-[2.75rem]"
          >
            {formatARS(price.perMonth)}
          </m.span>
          <span className="pb-1 text-sm font-medium text-muted">/mes</span>
        </div>
        <p className="mt-2 min-h-[2.6rem] text-[13px] leading-snug text-faint">{caption}</p>

        <button
          type="button"
          onClick={(event) => openLeadRequest(plan.code, { returnFocus: event.currentTarget })}
          className={cx('btn btn--md mt-2 w-full', plan.featured ? 'btn--amber' : 'btn--outline')}
        >
          {plan.cta.label}
        </button>

        <ul className="mt-7 space-y-3 border-t border-line pt-6">
          {plan.limits.map((limit) => (
            <PlanLine key={limit} strong>
              {limit}
            </PlanLine>
          ))}
        </ul>
        <ul className="mt-4 space-y-3">
          {plan.features.map((feature) => (
            <PlanLine key={feature}>{feature}</PlanLine>
          ))}
          {plan.excluded?.map((item) => (
            <PlanLine key={item} excluded>
              {item}
            </PlanLine>
          ))}
        </ul>

        <p className="mt-auto flex items-start gap-2 pt-7 text-[13px] leading-snug text-faint">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" strokeWidth={2} />
          <span>{plan.note}</span>
        </p>
      </div>
    </m.article>
  );
}

export function Pricing() {
  const [billing, setBilling] = useState<Billing>('monthly');

  // Spotlight radial: solo actualiza dos custom properties; el degradado se muestra con opacity.
  const handleSpot = useCallback((event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  }, []);

  return (
    <section
      id="planes"
      aria-labelledby="planes-title"
      className="relative isolate overflow-x-clip py-20 md:py-24 lg:py-28"
    >
      <GrainFilter id="ttl-pricing-noise" />

      {/* Fondo de planes: aura lenta, watermark tipográfico y grano SVG. */}
      <div aria-hidden="true" className="aura-stage -z-10">
        <span
          className="aura-orb aura-orb--amber right-[-16%] top-[4%] h-[clamp(20rem,40vw,34rem)] w-[clamp(20rem,40vw,34rem)]"
          style={{ animationDelay: '-5s' }}
        />
        <span
          className="aura-orb aura-orb--gold bottom-[2%] left-[-12%] h-[clamp(18rem,34vw,28rem)] w-[clamp(18rem,34vw,28rem)]"
          style={{ animationDelay: '-11s' }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
      >
        <span className="pricing-watermark block translate-y-[8%] text-[clamp(5.5rem,26vw,24rem)]">
          TINTÍNPOS
        </span>
      </div>
      <div aria-hidden="true" className="pricing-grain pointer-events-none absolute inset-0 -z-10" />

      <Container className="relative">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[36rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-text">
              Planes
            </p>
            <h2
              id="planes-title"
              className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink"
            >
              Un plan para cada tamaño de mostrador
            </h2>
          </div>
          <p className="max-w-[44ch] text-base leading-relaxed text-muted lg:pb-1 lg:text-right">
            Empezá gratis con POS y cierre básico. En BASIC sumás QR con comisión/neto,
            importación, promociones y panel; en PRO, más usuarios, productos e historial.
          </p>
        </Reveal>

        <Reveal delay={40} className="mt-8 flex justify-center">
          <div
            role="group"
            aria-label="Modalidad de facturación"
            className="relative inline-flex rounded-full border border-line bg-inset p-1"
          >
            {BILLING_OPTIONS.map((option) => {
              const isActive = option.id === billing;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setBilling(option.id)}
                  className={cx(
                    'relative inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-150',
                    isActive ? 'text-surface' : 'text-muted hover:text-ink',
                  )}
                >
                  {isActive && (
                    <m.span
                      layoutId="billing-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={PILL_SPRING}
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                  {option.id === 'annual' && (
                    <span
                      className={cx(
                        'relative z-10 rounded-full px-2 py-0.5 text-[11px] font-bold leading-4 transition-colors duration-150',
                        isActive
                          ? 'bg-amber text-amber-ink'
                          : 'bg-amber-soft text-amber-text',
                      )}
                    >
                      -20%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <m.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT_ONCE}
          className="mt-10 grid items-stretch gap-6 pt-2 lg:mt-12 lg:grid-cols-3 lg:gap-6 xl:gap-8"
        >
          {PLANS.map((plan) => (
            <m.div
              key={plan.code}
              variants={RISE_ITEM}
              className={cx('h-full', plan.featured && 'lg:-translate-y-2 lg:scale-105')}
            >
              <PlanCard plan={plan} billing={billing} onSpot={handleSpot} />
            </m.div>
          ))}
        </m.div>

        <p className="mx-auto mt-10 max-w-[74ch] text-center text-sm leading-relaxed text-muted lg:mt-12">
          Precios en pesos argentinos (ARS). El plan FREE es gratuito y no vence. Los planes
          pagos se activan con pago manual coordinado por WhatsApp; tu consumo de usuarios y
          productos se consulta en «Mi plan».{' '}
          <a
            href={whatsappLink('Hola, tengo una duda sobre los planes de TinTínPOS.')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-text underline decoration-amber-text/40 underline-offset-4 transition-colors duration-150 hover:decoration-amber-text"
          >
            Hacé tu consulta por WhatsApp
            <span className="sr-only"> (abre en una pestaña nueva)</span>
          </a>
          .
        </p>
      </Container>
    </section>
  );
}
