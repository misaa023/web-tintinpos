import { m } from 'motion/react';
import { ArrowDown, ArrowRight, Check } from 'lucide-react';
import { GrainFilter } from '@/components/ui/GrainFilter';
import { Container } from '@/components/ui/Container';
import { useLeadRequest } from '@/components/LeadRequestProvider';
import { HERO } from '@/content/site';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { EASE_OUT, HERO_CONTAINER, HERO_ITEM } from '@/lib/motion';

export function Hero() {
  const { shot, video } = HERO;
  const { openLeadRequest } = useLeadRequest();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pb-16 pt-24 sm:pt-28 lg:pb-24 lg:pt-36"
    >
      {/* Fondo cinematográfico liviano: aura en transform/opacity + grilla + grano SVG. */}
      <GrainFilter id="ttl-hero-noise" />
      <div aria-hidden="true" className="aura-stage -z-10">
        <span
          className="aura-orb aura-orb--amber right-[-10%] top-[-22%] h-[clamp(24rem,52vw,46rem)] w-[clamp(24rem,52vw,46rem)]"
          style={{ animationDelay: '-3s' }}
        />
        <span
          className="aura-orb aura-orb--ember bottom-[-36%] left-[-18%] h-[clamp(22rem,48vw,42rem)] w-[clamp(22rem,48vw,42rem)]"
          style={{ animationDelay: '-9s' }}
        />
        <span
          className="aura-orb aura-orb--indigo left-[20%] top-[-14%] h-[clamp(18rem,36vw,30rem)] w-[clamp(18rem,36vw,30rem)]"
          style={{ animationDelay: '-14s' }}
        />
      </div>
      <div aria-hidden="true" className="hero-halo pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 -z-10" />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-10 xl:gap-14">
          <m.div
            variants={HERO_CONTAINER}
            initial="hidden"
            animate="show"
            className="max-w-[36rem]"
          >
            <m.p
              variants={HERO_ITEM}
              className="flex items-center gap-2.5 text-[11px] font-semibold uppercase leading-snug tracking-[0.14em] text-amber-text sm:text-xs"
            >
              <span aria-hidden="true" className="h-px w-6 shrink-0 bg-amber" />
              {HERO.kicker}
            </m.p>

            <m.h1
              id="hero-title"
              variants={HERO_ITEM}
              className="mt-5 font-display text-[clamp(2.05rem,4.4vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"
            >
              {HERO.titleBefore}
              <span className="shiny-text relative inline-block after:absolute after:inset-x-0 after:-bottom-[0.05em] after:h-[0.09em] after:rounded-full after:bg-gradient-to-r after:from-amber after:via-amber-hover after:to-amber/25 after:content-['']">
                {HERO.titleHighlight}
              </span>
            </m.h1>

            <m.p
              variants={HERO_ITEM}
              className="mt-5 max-w-[54ch] text-[17px] leading-[1.6] text-muted sm:text-lg"
            >
              {HERO.lead}
            </m.p>

            <m.div variants={HERO_ITEM} className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button
                type="button"
                onClick={(event) =>
                  openLeadRequest('FREE', { returnFocus: event.currentTarget })
                }
                className="btn btn--amber btn--md"
              >
                Probar gratis
                <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={2.2} />
              </button>
              <a
                href="#vista-previa"
                className="group inline-flex min-h-12 items-center gap-1.5 rounded-full px-1 text-[15px] font-semibold text-ink underline decoration-line-strong decoration-2 underline-offset-[6px] transition-colors duration-150 hover:decoration-amber-text"
              >
                Ver la vista previa
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-y-0.5"
                  aria-hidden="true"
                  strokeWidth={2.2}
                />
              </a>
            </m.div>

            <m.ul
              variants={HERO_ITEM}
              className="mt-7 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-6"
            >
              {HERO.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2">
                  <Check
                    className="h-4 w-4 shrink-0 text-amber-text"
                    aria-hidden="true"
                    strokeWidth={2.6}
                  />
                  {bullet}
                </li>
              ))}
            </m.ul>
          </m.div>

          {/* Ventana limpia con la captura real del punto de venta (LCP: eager + alta prioridad). */}
          <m.figure
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_OUT, delay: 0.12 }}
            className="relative min-w-0"
          >
            <div className="rounded-[22px] border border-line bg-card p-2 shadow-[var(--shadow-window)] sm:p-2.5">
              <div className="flex items-center gap-2 px-2 pb-2 pt-1">
                <span aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-line-strong" />
                  <span className="h-2 w-2 rounded-full bg-line-strong" />
                  <span className="h-2 w-2 rounded-full bg-line-strong" />
                </span>
                <span className="ml-1.5 truncate text-xs font-medium text-faint">
                  tintinpos.vercel.app · Punto de venta
                </span>
                <span className="ml-auto hidden items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-[11px] font-semibold text-muted sm:inline-flex">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber" />
                  Captura real
                </span>
              </div>
              {/* Marco con proporción fija: evita CLS mientras el video carga. */}
              <div
                className="relative overflow-hidden rounded-2xl border border-line bg-[#0a0e1b]"
                style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
              >
                {reducedMotion ? (
                  <img
                    src={shot.src}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.alt}
                    fetchPriority="high"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 block h-full w-full object-cover"
                  />
                ) : (
                  <video
                    src={video.src}
                    poster={shot.src}
                    width={shot.width}
                    height={shot.height}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={shot.alt}
                    draggable={false}
                    className="absolute inset-0 block h-full w-full object-cover"
                  >
                    <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} />
                  </video>
                )}
              </div>
            </div>
          </m.figure>
        </div>
      </Container>
    </section>
  );
}
