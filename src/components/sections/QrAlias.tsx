import { useState } from 'react';
import { Check, Info, Landmark, QrCode } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { QR_ALIAS, type QrAliasShot } from '@/content/site';

function ShotFallback({ shot }: { shot: QrAliasShot }) {
  const Icon = shot.icon === 'qr' ? QrCode : Landmark;

  return (
    <div
      role="img"
      aria-label={`${shot.fallbackLabel}: captura no disponible`}
      className="flex aspect-[3/4] w-full max-w-[340px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/20 bg-white/[0.03] px-6 text-center"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-amber/30 bg-amber-soft text-amber">
        <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.9} />
      </span>
      <p className="text-sm font-semibold text-on-dark">{shot.fallbackLabel}</p>
      <p className="text-xs leading-relaxed text-on-dark-muted">
        La captura de esta pantalla no está disponible por el momento.
      </p>
    </div>
  );
}

function CobroCard({ shot }: { shot: QrAliasShot }) {
  const [failed, setFailed] = useState(false);
  const Icon = shot.icon === 'qr' ? QrCode : Landmark;
  const headingId = `cobro-${shot.id}-title`;

  return (
    <article
      aria-labelledby={headingId}
      className="liquid-glass liquid-glass--interactive flex h-full flex-col rounded-[20px] p-5 sm:p-6 lg:p-7"
    >
      <div className="flex items-start gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-amber-text/25 bg-amber-soft text-amber-text">
          <Icon className="h-5 w-5" aria-hidden="true" strokeWidth={2} />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase leading-snug tracking-[0.12em] text-amber-text">
            Venta #23 · misma pantalla de cobro
          </p>
          <h3 id={headingId} className="mt-1 text-xl font-semibold text-ink">
            {shot.label}
          </h3>
        </div>
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-muted">{shot.description}</p>

      <div className="mt-5 flex flex-1 items-center justify-center rounded-2xl border border-line bg-[#0a0e1b] p-2 sm:p-3">
        {failed ? (
          <ShotFallback shot={shot} />
        ) : (
          <div className="aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-xl">
            <img
              src={shot.image}
              width={shot.width}
              height={shot.height}
              loading="lazy"
              decoding="async"
              alt={shot.alt}
              onError={() => setFailed(true)}
              className="block h-full w-full object-contain"
              style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
            />
          </div>
        )}
      </div>
    </article>
  );
}

export function QrAlias() {
  return (
    <section
      id="cobros"
      aria-labelledby="cobros-title"
      className="relative isolate overflow-x-clip border-b border-line bg-surface py-20 md:py-24 lg:py-28"
    >
      <Container className="relative">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[38rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-text">
              {QR_ALIAS.kicker}
            </p>
            <h2
              id="cobros-title"
              className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink"
            >
              {QR_ALIAS.title}
            </h2>
          </div>
          <p className="max-w-[46ch] text-base leading-relaxed text-muted lg:pb-1 lg:text-right">
            {QR_ALIAS.description}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-2 lg:gap-6">
          {QR_ALIAS.shots.map((shot, index) => (
            <Reveal key={shot.id} delay={40 + index * 40} className="h-full">
              <CobroCard shot={shot} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={100} className="mt-5">
          <div className="liquid-glass flex flex-col gap-5 rounded-[20px] p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {QR_ALIAS.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm leading-snug text-muted">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-text"
                    aria-hidden="true"
                    strokeWidth={2.6}
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-text/25 bg-amber-soft p-4 lg:max-w-[26rem]">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-text"
                aria-hidden="true"
                strokeWidth={2.2}
              />
              <p className="text-sm font-medium leading-snug text-ink">
                {QR_ALIAS.clarification}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
