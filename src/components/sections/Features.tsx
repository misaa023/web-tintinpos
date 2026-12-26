import type { ReactNode } from 'react';
import {
  BadgePercent,
  Check,
  Eye,
  FileSpreadsheet,
  History,
  ListChecks,
  LockKeyhole,
  ReceiptText,
  ShieldCheck,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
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

function FeatureIcon({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-text">
      {children}
    </span>
  );
}

const IMPORT_FLOW = [
  {
    icon: FileSpreadsheet,
    title: 'Plantilla oficial',
    detail: 'productos.xlsx o productos.csv',
  },
  {
    icon: Eye,
    title: 'Vista previa',
    detail: 'Validación fila por fila antes de confirmar',
  },
  {
    icon: ListChecks,
    title: 'Confirmación',
    detail: 'Altas y actualizaciones en una sola transacción',
  },
  {
    icon: History,
    title: 'Historial',
    detail: 'Cada importación queda registrada',
  },
] as const;

const TENANTS = ['Comercio A', 'Comercio B'] as const;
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
            <article className="flex h-full flex-col rounded-[20px] border border-line bg-card p-6 sm:p-7 lg:p-8">
              <FeatureIcon>
                <ReceiptText className="h-5 w-5" aria-hidden="true" strokeWidth={1.9} />
              </FeatureIcon>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-amber-text">
                Cierres de turno
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-ink">
                La caja cierra con números que se explican solos
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Al terminar el turno, TinTínPOS separa lo esperado en Efectivo, Mercado Pago y
                Otros. Comparás contra el conteo físico y, si hay diferencia, queda registrada
                con su motivo.
              </p>
              <ul className="mt-6 space-y-3 border-t border-line pt-5">
                <FeatureCheck>Resumen esperado por medio de pago</FeatureCheck>
                <FeatureCheck>Conteo físico y motivo obligatorio ante diferencias</FeatureCheck>
                <FeatureCheck>Historial de cierres por turno</FeatureCheck>
                <FeatureCheck>Resumen listo para copiar y compartir por WhatsApp</FeatureCheck>
              </ul>
            </article>
          </Reveal>

          {/* Reglas de promoción */}
          <Reveal className="lg:col-span-7" delay={80}>
            <article className="flex h-full flex-col rounded-[20px] border border-line bg-card p-6 sm:p-7 lg:p-8">
              <div className="flex items-start gap-4">
                <FeatureIcon>
                  <BadgePercent className="h-5 w-5" aria-hidden="true" strokeWidth={1.9} />
                </FeatureIcon>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-text">
                    Reglas de promoción
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-ink">
                    Descuentos que cuidan el margen
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Porcentaje o monto fijo, por categoría o producto puntual, con fecha de inicio y
                fin. Definí si la promo aplica solo en efectivo o a todos los medios de pago y
                mirá la alerta de margen antes de guardar.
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
            <article className="flex h-full flex-col rounded-[20px] border border-line bg-card p-6 sm:p-7 lg:p-8">
              <div className="grid flex-1 gap-7 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center">
                <div>
                  <FeatureIcon>
                    <FileSpreadsheet className="h-5 w-5" aria-hidden="true" strokeWidth={1.9} />
                  </FeatureIcon>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-amber-text">
                    Importación Excel / CSV
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-ink">
                    Tu catálogo, cargado en minutos
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">
                    Descargá la plantilla oficial, exportá tu catálogo actual o importá
                    productos en lote desde Excel (.xlsx) o CSV. Antes de confirmar ves qué se
                    crea, qué se actualiza y qué filas tienen errores.
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    <FeatureCheck>Vista previa con validación por fila</FeatureCheck>
                    <FeatureCheck>Las filas con error se omiten y se informan</FeatureCheck>
                    <FeatureCheck>Límite de productos según tu plan: 50, 500 o 5.000</FeatureCheck>
                  </ul>
                </div>

                <div className="rounded-2xl border border-line bg-inset p-4 sm:p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-faint">
                    Cómo funciona
                  </p>
                  <ol className="mt-4 space-y-4">
                    {IMPORT_FLOW.map((step, index) => {
                      const Icon = step.icon;
                      return (
                        <li key={step.title} className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-card text-amber-text">
                            <Icon className="h-4 w-4" aria-hidden="true" strokeWidth={2} />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-ink">
                              {index + 1}. {step.title}
                            </span>
                            <span className="mt-0.5 block text-[13px] leading-snug text-muted">
                              {step.detail}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Aislamiento multi-comercio */}
          <Reveal className="lg:col-span-5" delay={80}>
            <article className="flex h-full flex-col rounded-[20px] border border-line bg-card p-6 sm:p-7 lg:p-8">
              <FeatureIcon>
                <ShieldCheck className="h-5 w-5" aria-hidden="true" strokeWidth={1.9} />
              </FeatureIcon>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-amber-text">
                Aislamiento multi-comercio
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-ink">
                Tu comercio, separado de todos los demás
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Cada negocio tiene su propio espacio: productos, ventas, caja, promociones,
                usuarios y suscripción. Lo que pasa en un comercio no se ve ni afecta a otro.
              </p>

              <div className="mt-6 rounded-2xl border border-line bg-inset p-4">
                <div className="grid grid-cols-2 gap-2.5">
                  {TENANTS.map((tenant) => (
                    <div key={tenant} className="rounded-xl border border-line bg-card p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-ink">{tenant}</span>
                        <LockKeyhole
                          className="h-4 w-4 shrink-0 text-amber-text"
                          aria-hidden="true"
                          strokeWidth={2}
                        />
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {TENANT_MODULES.map((module) => (
                          <span
                            key={module}
                            className="rounded-full border border-line bg-inset px-2 py-0.5 text-xs leading-5 text-muted"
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
