import { LEAD_FORM, PLANS, type Plan, type PlanCode } from '@/content/site';
import { formatARS } from '@/lib/format';

/** Rubro declarado en el formulario; vacío = sin especificar (campo opcional). */
export type LeadRubro = (typeof LEAD_FORM.rubroOptions)[number] | '';

/** Datos que completan el formulario de alta asistida. */
export type LeadRequest = {
  fullName: string;
  businessName: string;
  rubro: LeadRubro;
  contact: string;
  plan: PlanCode;
  understandsHandoff: boolean;
};

export type PlanOption = {
  code: PlanCode;
  label: string;
};

/** Etiqueta visible del plan: "FREE — Gratis", "BASIC — $29.999/mes", ... */
export function planOptionLabel(plan: Plan): string {
  if (plan.monthly === 0) return `${plan.code} — Gratis`;
  return `${plan.code} — ${formatARS(plan.monthly).replace('$ ', '$')}/mes`;
}

/** Opciones del selector de plan, derivadas de PLANS para no duplicar precios. */
export const PLAN_OPTIONS: readonly PlanOption[] = PLANS.map((plan) => ({
  code: plan.code,
  label: planOptionLabel(plan),
}));

export function getPlanOptionLabel(code: PlanCode): string {
  return PLAN_OPTIONS.find((option) => option.code === code)?.label ?? code;
}

/** Resumen en texto plano, listo para copiar o enviar por WhatsApp. */
export function buildLeadSummary(lead: LeadRequest): string {
  const rubro = lead.rubro.trim() || 'No especificado';

  return [
    'Solicitud de alta asistida — TinTínPOS',
    '',
    `Nombre y apellido: ${lead.fullName.trim()}`,
    `Nombre del local: ${lead.businessName.trim()}`,
    `Rubro / tipo de comercio: ${rubro}`,
    `Email o teléfono de contacto: ${lead.contact.trim()}`,
    `Plan de interés: ${getPlanOptionLabel(lead.plan)}`,
    `Confirmación: ${LEAD_FORM.handoffConsent}`,
  ].join('\n');
}

export type LeadSubmitResult = {
  /** false solo si el webhook estaba configurado y falló. */
  ok: boolean;
  /** true si el webhook confirmó la recepción (hoy no hay backend: siempre false). */
  delivered: boolean;
  error?: string;
};

export type LeadSubmitPayload = LeadRequest & {
  planLabel: string;
  summary: string;
  submittedAt: string;
};

/**
 * Envío desacoplado de la UI.
 *
 * Sin backend, resuelve al instante con `{ ok: true, delivered: false }` para que
 * el modal muestre el resumen y el envío por WhatsApp. Para conectar Make más
 * adelante alcanza con definir `VITE_LEAD_WEBHOOK_URL` en el entorno: esta función
 * hace el POST del resumen y devuelve el resultado sin tocar ningún componente.
 */
export async function submitLeadRequest(lead: LeadRequest): Promise<LeadSubmitResult> {
  const webhookUrl = (import.meta.env.VITE_LEAD_WEBHOOK_URL ?? '').trim();
  if (!webhookUrl) {
    return { ok: true, delivered: false };
  }

  const payload: LeadSubmitPayload = {
    ...lead,
    planLabel: getPlanOptionLabel(lead.plan),
    summary: buildLeadSummary(lead),
    submittedAt: new Date().toISOString(),
  };

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      return {
        ok: false,
        delivered: false,
        error: `El webhook respondió con estado ${response.status}.`,
      };
    }
    return { ok: true, delivered: true };
  } catch {
    return {
      ok: false,
      delivered: false,
      error: 'No pudimos conectar con el webhook.',
    };
  }
}
