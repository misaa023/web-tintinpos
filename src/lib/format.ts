import { ANNUAL_DISCOUNT, type Billing, type Plan } from '@/content/site';

const ars = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });

/** Formatea un importe entero en pesos argentinos: 14900 → "$ 14.900". */
export function formatARS(value: number): string {
  return `$ ${ars.format(value)}`;
}

export type PlanPrice = {
  /** Importe que se muestra grande, por mes. */
  perMonth: number;
  /** Total facturado en el año (solo plan anual pago). */
  billedAnnually?: number;
};

/** Precio visible según el plan y la modalidad de facturación. */
export function getPlanPrice(plan: Plan, billing: Billing): PlanPrice {
  if (billing === 'monthly' || plan.monthly === 0) {
    return { perMonth: plan.monthly };
  }
  const perMonth = Math.round((plan.monthly * (1 - ANNUAL_DISCOUNT)) / 10) * 10;
  return { perMonth, billedAnnually: perMonth * 12 };
}
