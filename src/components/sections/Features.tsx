import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { formatARS } from '@/lib/format';
import { cx } from '@/lib/cx';

function FeatureCheck({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return (
    <li
      className={cx(
        'flex items-start gap-2.5 text-[15px] leading-snug',
        strong ? 'font-semibold text-ink' : 'text-muted',
      )}
    >
      <Check
        className="mt-0.5 h-4 w-4 shrink-0 text-amber-text"
        aria-hidden="true"
        strokeWidth={2.6}
      />
      <span>{children}</span>
    </li>
  );
}

function FeatureHeader({
  id,
  kicker,
  title,
}: {
  id: string;
  kicker: string;
  title: string;
}) {
  return (
    <header className="border-b border-line pb-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-text">
        {kicker}
      </p>
      <h3
        id={id}
        className="mt-2.5 font-display text-[1.55rem] font-semibold leading-[1.12] tracking-[-0.02em] text-ink sm:text-[1.7rem]"
      >
        {title}
      </h3>
    </header>
  );
}

const IMPORT_FLOW = [
  {
    title: 'Plantilla oficial',
    detail: 'productos.xlsx o productos.csv',
  },
  {
    title: 'Vista previa',
    detail: 'Validación fila por fila antes de confirmar',
  },
  {
    title: 'Confirmación',
    detail: 'Altas y actualizaciones en una sola transacción',
  },
  {
    title: 'Historial',
    detail: 'Cada importación queda registrada',
  },
] as const;

const PAYMENT_SUMMARY = [
  { method: 'Efectivo', amount: 84500 },
  { method: 'Mercado Pago', amount: 42300 },
  { method: 'Otros', amount: 0 },
] as const;

const PAYMENT_TOTAL = PAYMENT_SUMMARY.reduce((sum, item) => sum + item.amount, 0);

const TENANTS = [
  { name: 'Comercio A', businessId: 'comercio_a' },
  { name: 'Comercio B', businessId: 'comercio_b' },
] as const;

const TENANT_MODULES = ['Productos', 'Ventas', 'Caja', 'Usuarios'] as const;

export function Features() {
  return (
    <section
      id="mostrador"
      aria-labelledby="mostrador-title"
      className="border-y border-line bg-surface-2 py-20 md:py-24 lg:py-28"
    >
      <Container>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[34rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-text">
              Hecho para el mostrador
            </p>
            <h2
              id="mostrador-title"
              className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink"
            >
              Pensado para el ritmo real del mostrador
            </h2>
          </div>
          <p className="max-w-[42ch] text-base leading-relaxed text-muted lg:pb-1 lg:text-right">
            Menos pasos por venta y menos cuentas al cierre. Cada módulo resuelve una parte
            concreta de la jornada, sin planillas paralelas.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-12 lg:gap-5">
          {/* Cierres de turno */}
          <Reveal className="lg:col-span-5" delay={40}>
            <article
              aria-labelledby="mostrador-cierres-title"
              className="liquid-glass liquid-glass--interactive flex h-full flex-col rounded-[20px] p-6 sm:p-7 lg:p-8"
            >
              <FeatureHeader
                id="mostrador-cierres-title"
                kicker="Cierres de turno"
                title="La caja cierra con números que se explican solos"
              />
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                Al terminar el turno, TinTínPOS separa lo esperado en Efectivo, Mercado Pago y
                Otros. Comparás contra el conteo físico y, si hay diferencia, queda registrada
                con su motivo.
              </p>

              <div className="mt-6 rounded-2xl border border-line bg-inset p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">
                    Esperado por medio de pago
                  </p>
                  <span className="shrink-0 text-[11px] text-faint">Ejemplo</span>
                </div>
                <dl className="mt-3">
                  {PAYMENT_SUMMARY.map((item, index) => (
                    <div
                      key={item.method}
                      className={cx(
                        'flex items-baseline justify-between gap-4 py-2',
                        index === 0 && 'pt-0',
                        index === PAYMENT_SUMMARY.length - 1 && 'pb-0',
                      )}
                    >
                      <dt className="text-sm text-muted">{item.method}</dt>
                      <dd className="tnum text-sm font-semibold text-ink">
                        {formatARS(item.amount)}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-line pt-3">
                  <span className="text-sm font-semibold text-ink">Total esperado</span>
                  <span className="tnum text-sm font-semibold text-ink">
                    {formatARS(PAYMENT_TOTAL)}
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-3 border-t border-line pt-5">
                <FeatureCheck>Conteo físico y motivo obligatorio ante diferencias</FeatureCheck>
                <FeatureCheck>Historial de cierres por turno</FeatureCheck>
                <FeatureCheck>Resumen listo para copiar y compartir por WhatsApp</FeatureCheck>
              </ul>
            </article>
          </Reveal>

          {/* Reglas de promoción */}
          <Reveal className="lg:col-span-7" delay={80}>
            <article
              aria-labelledby="mostrador-promos-title"
              className="liquid-glass liquid-glass--interactive flex h-full flex-col rounded-[20px] p-6 sm:p-7 lg:p-8"
            >
              <FeatureHeader
                id="mostrador-promos-title"
                kicker="Reglas de promoción"
                title="Descuentos que cuidan el margen"
              />
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                Porcentaje o monto fijo, por categoría o producto puntual, con fecha de inicio y
                fin. Definí si la promo aplica solo en efectivo o a todos los medios de pago y
                mirá la alerta de margen antes de guardar.
              </p>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">
                Disponible desde BASIC
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
                <FeatureCheck>Solo efectivo o todos los medios de pago</FeatureCheck>
                <FeatureCheck>Alerta de margen: OK, bajo o negativo</FeatureCheck>
                <FeatureCheck>Mejor promoción vigente aplicada en el carrito</FeatureCheck>
                <FeatureCheck>Exportación JSON lista para Make</FeatureCheck>
              </ul>
              <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-[#0a0e1b] p-1.5">
                <img
                  src="/shots/promo.png"
                  width={1901}
                  height={775}
                  loading="lazy"
                  decoding="async"
                  alt="Promoción del 20% en bebidas aplicable solo en efectivo, con margen OK, configurada en TinTínPOS."
                  className="block h-auto w-full rounded-xl"
                  style={{ aspectRatio: '1901 / 775' }}
                />
              </div>
            </article>
          </Reveal>

          {/* Importación Excel / CSV */}
          <Reveal className="lg:col-span-7" delay={40}>
            <article
              aria-labelledby="mostrador-import-title"
              className="liquid-glass liquid-glass--interactive flex h-full flex-col rounded-[20px] p-6 sm:p-7 lg:p-8"
            >
              <FeatureHeader
                id="mostrador-import-title"
                kicker="Importación Excel / CSV"
                title="Tu catálogo, cargado en minutos"
              />
              <div className="mt-6 grid flex-1 gap-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center">
                <div>
                  <p className="text-[15px] leading-relaxed text-muted">
                    Descargá la plantilla oficial, exportá tu catálogo actual o importá
                    productos en lote desde Excel (.xlsx) o CSV. Antes de confirmar ves qué se
                    crea, qué se actualiza y qué filas tienen errores.
                  </p>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">
                    Disponible desde BASIC
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    <FeatureCheck>Vista previa con validación por fila</FeatureCheck>
                    <FeatureCheck>Las filas con error se omiten y se informan</FeatureCheck>
                    <FeatureCheck>Límite de productos según tu plan: 50, 500 o 5.000</FeatureCheck>
                  </ul>
                </div>

                <div
                  role="group"
                  aria-label="Flujo de importación"
                  className="rounded-2xl border border-line bg-inset p-4 sm:p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-faint">
                    Cómo funciona
                  </p>
                  <ol className="mt-4 divide-y divide-line">
                    {IMPORT_FLOW.map((step, index) => (
                      <li
                        key={step.title}
                        className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2 py-3 first:pt-0 last:pb-0"
                      >
                        <span
                          aria-hidden="true"
                          className="tnum font-display text-xs font-semibold leading-6 tracking-[0.08em] text-amber-text"
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold leading-6 text-ink">
                            {step.title}
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-muted">
                            {step.detail}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Aislamiento multi-comercio */}
          <Reveal className="lg:col-span-5" delay={80}>
            <article
              aria-labelledby="mostrador-aislamiento-title"
              className="liquid-glass liquid-glass--interactive flex h-full flex-col rounded-[20px] p-6 sm:p-7 lg:p-8"
            >
              <FeatureHeader
                id="mostrador-aislamiento-title"
                kicker="Aislamiento multi-comercio"
                title="Tu comercio, separado de todos los demás"
              />
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                Cada negocio tiene su propio espacio: productos, ventas, caja, promociones,
                usuarios y suscripción. Lo que pasa en un comercio no se ve ni afecta a otro.
              </p>

              <div className="mt-6 rounded-2xl border border-line bg-inset p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">
                  Separación por business_id
                </p>
                <div className="mt-3 grid gap-2.5">
                  {TENANTS.map((tenant) => (
                    <div
                      key={tenant.businessId}
                      className="rounded-xl border border-line bg-card p-3"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <span className="text-sm font-semibold text-ink">{tenant.name}</span>
                        <code className="rounded-md bg-inset px-2 py-0.5 font-mono text-[11px] leading-5 text-muted">
                          business_id: {tenant.businessId}
                        </code>
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {TENANT_MODULES.map((module) => (
                          <span
                            key={module}
                            className="rounded-full border border-line bg-inset px-1.5 py-0.5 text-[11px] leading-5 text-muted sm:px-2 sm:text-xs"
                          >
                            {module}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[13px] leading-snug text-faint">
                  Sin cruces de datos entre comercios: cada uno ve solo lo suyo.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
