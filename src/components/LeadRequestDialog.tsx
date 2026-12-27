import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  LoaderCircle,
  MessageCircle,
  X,
} from 'lucide-react';
import { LEAD_FORM, LOGIN_URL, whatsappLink, type PlanCode } from '@/content/site';
import {
  PLAN_OPTIONS,
  buildLeadSummary,
  submitLeadRequest,
  type LeadRequest,
  type LeadRubro,
} from '@/lib/lead';
import { cx } from '@/lib/cx';

type LeadRequestDialogProps = {
  open: boolean;
  initialPlan: PlanCode;
  onClose: () => void;
};

type Step = 'form' | 'review';

type FormValues = {
  fullName: string;
  businessName: string;
  rubro: LeadRubro;
  contact: string;
  plan: PlanCode;
  understandsHandoff: boolean;
};

type FieldErrors = Partial<
  Record<'fullName' | 'businessName' | 'contact' | 'understandsHandoff', string>
>;

type CopyState = 'idle' | 'copied' | 'error';

const RUBRO_OPTIONS = LEAD_FORM.rubroOptions;

function createInitialValues(plan: PlanCode): FormValues {
  return {
    fullName: '',
    businessName: '',
    rubro: '',
    contact: '',
    plan,
    understandsHandoff: false,
  };
}

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.fullName.trim()) errors.fullName = LEAD_FORM.fields.fullName.error;
  if (!values.businessName.trim()) errors.businessName = LEAD_FORM.fields.businessName.error;
  if (!values.contact.trim()) errors.contact = LEAD_FORM.fields.contact.error;
  if (!values.understandsHandoff) errors.understandsHandoff = LEAD_FORM.consentError;
  return errors;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* sigue con el fallback clásico */
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '0';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

const fieldErrorClass = 'mt-1.5 text-[13px] font-medium leading-snug text-danger';

/**
 * Modal de alta asistida con <dialog> nativo.
 * - showModal() aporta foco atrapado y cierre con Escape; el backdrop también cierra.
 * - El foco vuelve al disparador al cerrar (lo gestiona el provider con onClose).
 * - Al enviar se llama a submitLeadRequest (desacoplado) y se muestra el resumen
 *   listo para copiar o abrir WhatsApp.
 */
export function LeadRequestDialog({ open, initialPlan, onClose }: LeadRequestDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fullNameRef = useRef<HTMLInputElement>(null);
  const businessNameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const reviewHeadingRef = useRef<HTMLHeadingElement>(null);
  const pointerDownOnBackdrop = useRef(false);
  const copyTimerRef = useRef<number | null>(null);

  const [values, setValues] = useState<FormValues>(() => createInitialValues(initialPlan));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [step, setStep] = useState<Step>('form');
  const [summary, setSummary] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [deliveredNotice, setDeliveredNotice] = useState(false);
  const [copyState, setCopyState] = useState<CopyState>('idle');

  // Cada apertura arranca limpia y con el plan del disparador preseleccionado.
  useEffect(() => {
    if (!open) return;
    setValues(createInitialValues(initialPlan));
    setErrors({});
    setStep('form');
    setSummary('');
    setIsSubmitting(false);
    setSubmitError(null);
    setDeliveredNotice(false);
    setCopyState('idle');
  }, [open, initialPlan]);

  // Abre/cierra el <dialog> nativo y enfoca el primer campo al abrir.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      const frame = window.requestAnimationFrame(() => {
        fullNameRef.current?.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Bloquea el scroll de la página mientras el modal está abierto.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [open]);

  // Al pasar al resumen, el foco se mueve al título para anunciar el cambio.
  useEffect(() => {
    if (!open || step !== 'review') return;
    reviewHeadingRef.current?.focus({ preventScroll: true });
  }, [open, step]);

  useEffect(
    () => () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    },
    [],
  );

  const updateValue = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (field in errors) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field as keyof FieldErrors];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.fullName) fullNameRef.current?.focus();
      else if (nextErrors.businessName) businessNameRef.current?.focus();
      else if (nextErrors.contact) contactRef.current?.focus();
      else if (nextErrors.understandsHandoff) consentRef.current?.focus();
      return;
    }

    const lead: LeadRequest = {
      fullName: values.fullName.trim(),
      businessName: values.businessName.trim(),
      rubro: values.rubro,
      contact: values.contact.trim(),
      plan: values.plan,
      understandsHandoff: values.understandsHandoff,
    };
    const nextSummary = buildLeadSummary(lead);

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const result = await submitLeadRequest(lead);
      if (!result.ok) {
        setSubmitError(result.error ?? LEAD_FORM.submitFallbackError);
        setDeliveredNotice(false);
      } else {
        setDeliveredNotice(result.delivered);
      }
      setSummary(nextSummary);
      setCopyState('idle');
      setStep('review');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!summary) return;
    const copied = await copyTextToClipboard(summary);
    setCopyState(copied ? 'copied' : 'error');
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      copyTimerRef.current = null;
    }, 2600);
  };

  const handleEdit = () => {
    setStep('form');
    setSubmitError(null);
    setDeliveredNotice(false);
    setCopyState('idle');
    window.requestAnimationFrame(() => {
      fullNameRef.current?.focus({ preventScroll: true });
    });
  };

  const handleDialogClose = () => {
    onClose();
  };

  // Cierra solo si el click nació y terminó sobre el backdrop (evita cierres por arrastre).
  const handlePointerDown = (event: ReactPointerEvent<HTMLDialogElement>) => {
    pointerDownOnBackdrop.current = event.target === event.currentTarget;
  };

  const handleBackdropClick = (event: ReactMouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget && pointerDownOnBackdrop.current) {
      onClose();
    }
    pointerDownOnBackdrop.current = false;
  };

  const whatsappHref = summary ? whatsappLink(summary) : '#';

  return (
    <dialog
      ref={dialogRef}
      className="lead-dialog"
      aria-labelledby="lead-dialog-title"
      aria-describedby="lead-dialog-desc"
      onClose={handleDialogClose}
      onPointerDown={handlePointerDown}
      onClick={handleBackdropClick}
    >
      <div className="lead-dialog__panel liquid-glass">
        <header className="relative z-[2] flex shrink-0 items-start justify-between gap-3 border-b border-line-strong px-5 py-4 sm:gap-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-text">
              {LEAD_FORM.kicker}
            </p>
            <h2
              id="lead-dialog-title"
              className="mt-1.5 font-display text-[1.35rem] font-semibold leading-[1.12] tracking-[-0.02em] text-ink sm:text-[1.6rem]"
            >
              {step === 'form' ? LEAD_FORM.title : LEAD_FORM.summaryTitle}
            </h2>
            <p
              id="lead-dialog-desc"
              className="mt-1.5 max-w-[54ch] text-[13.5px] leading-relaxed text-muted sm:text-sm"
            >
              {step === 'form' ? LEAD_FORM.description : LEAD_FORM.summaryDescription}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar solicitud"
            className="-mr-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors duration-150 hover:bg-surface-2"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="lead-dialog__body relative z-[2] px-5 pb-5 pt-4 sm:px-7 sm:pb-6 sm:pt-5">
          {step === 'form' ? (
            <form noValidate onSubmit={handleSubmit} className="grid gap-4 pb-1">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="lead-full-name"
                    className="mb-1.5 block text-[13px] font-semibold leading-snug text-ink"
                  >
                    {LEAD_FORM.fields.fullName.label}{' '}
                    <span aria-hidden="true" className="text-amber-text">
                      *
                    </span>
                  </label>
                  <input
                    ref={fullNameRef}
                    id="lead-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      updateValue('fullName', event.target.value)
                    }
                    placeholder={LEAD_FORM.fields.fullName.placeholder}
                    aria-invalid={errors.fullName ? 'true' : undefined}
                    aria-describedby={errors.fullName ? 'lead-full-name-error' : undefined}
                    className="lead-field"
                  />
                  {errors.fullName && (
                    <p id="lead-full-name-error" className={fieldErrorClass}>
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="lead-business-name"
                    className="mb-1.5 block text-[13px] font-semibold leading-snug text-ink"
                  >
                    {LEAD_FORM.fields.businessName.label}{' '}
                    <span aria-hidden="true" className="text-amber-text">
                      *
                    </span>
                  </label>
                  <input
                    ref={businessNameRef}
                    id="lead-business-name"
                    name="businessName"
                    type="text"
                    autoComplete="organization"
                    required
                    value={values.businessName}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      updateValue('businessName', event.target.value)
                    }
                    placeholder={LEAD_FORM.fields.businessName.placeholder}
                    aria-invalid={errors.businessName ? 'true' : undefined}
                    aria-describedby={
                      errors.businessName ? 'lead-business-name-error' : undefined
                    }
                    className="lead-field"
                  />
                  {errors.businessName && (
                    <p id="lead-business-name-error" className={fieldErrorClass}>
                      {errors.businessName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="lead-rubro"
                    className="mb-1.5 block text-[13px] font-semibold leading-snug text-ink"
                  >
                    {LEAD_FORM.fields.rubro.label}
                  </label>
                  <div className="relative">
                    <select
                      id="lead-rubro"
                      name="rubro"
                      value={values.rubro}
                      onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                        updateValue('rubro', event.target.value as LeadRubro)
                      }
                      className="lead-field lead-field--select"
                    >
                      <option value="">{LEAD_FORM.fields.rubro.placeholder}</option>
                      {RUBRO_OPTIONS.map((rubro) => (
                        <option key={rubro} value={rubro}>
                          {rubro}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="lead-plan"
                    className="mb-1.5 block text-[13px] font-semibold leading-snug text-ink"
                  >
                    {LEAD_FORM.fields.plan.label}{' '}
                    <span aria-hidden="true" className="text-amber-text">
                      *
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      id="lead-plan"
                      name="plan"
                      required
                      value={values.plan}
                      onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                        updateValue('plan', event.target.value as PlanCode)
                      }
                      className="lead-field lead-field--select"
                    >
                      {PLAN_OPTIONS.map((option) => (
                        <option key={option.code} value={option.code}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint"
                    />
                  </div>
                </div>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="lead-contact"
                  className="mb-1.5 block text-[13px] font-semibold leading-snug text-ink"
                >
                  {LEAD_FORM.fields.contact.label}{' '}
                  <span aria-hidden="true" className="text-amber-text">
                    *
                  </span>
                </label>
                <input
                  ref={contactRef}
                  id="lead-contact"
                  name="contact"
                  type="text"
                  autoComplete="email"
                  inputMode="email"
                  required
                  value={values.contact}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    updateValue('contact', event.target.value)
                  }
                  placeholder={LEAD_FORM.fields.contact.placeholder}
                  aria-invalid={errors.contact ? 'true' : undefined}
                  aria-describedby={errors.contact ? 'lead-contact-error' : undefined}
                  className="lead-field"
                />
                {errors.contact && (
                  <p id="lead-contact-error" className={fieldErrorClass}>
                    {errors.contact}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="lead-handoff-consent"
                  className={cx(
                    'flex cursor-pointer select-none items-start gap-3 rounded-2xl border bg-card p-3.5 text-sm leading-relaxed text-ink transition-colors duration-150',
                    errors.understandsHandoff ? 'border-danger' : 'border-line-strong',
                  )}
                >
                  <input
                    ref={consentRef}
                    id="lead-handoff-consent"
                    name="understandsHandoff"
                    type="checkbox"
                    required
                    checked={values.understandsHandoff}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      updateValue('understandsHandoff', event.target.checked)
                    }
                    aria-invalid={errors.understandsHandoff ? 'true' : undefined}
                    aria-describedby={
                      errors.understandsHandoff ? 'lead-handoff-consent-error' : undefined
                    }
                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-amber"
                  />
                  <span>{LEAD_FORM.handoffConsent}</span>
                </label>
                {errors.understandsHandoff && (
                  <p id="lead-handoff-consent-error" role="alert" className={fieldErrorClass}>
                    {errors.understandsHandoff}
                  </p>
                )}
              </div>

              <div className="mt-2.5 flex flex-col gap-3 sm:mt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-1.5 text-[12.5px] leading-snug text-faint">
                  <span aria-hidden="true">*</span> Campos obligatorios
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn--amber btn--md w-full sm:w-auto"
                >
                  {isSubmitting ? (
                    <LoaderCircle
                      className="h-[18px] w-[18px] animate-spin"
                      aria-hidden="true"
                      strokeWidth={2.2}
                    />
                  ) : (
                    <ArrowRight
                      className="h-[18px] w-[18px]"
                      aria-hidden="true"
                      strokeWidth={2.2}
                    />
                  )}
                  {isSubmitting ? LEAD_FORM.submittingLabel : LEAD_FORM.submitLabel}
                </button>
              </div>
            </form>
          ) : (
            <div className="grid gap-4">
              <section
                aria-labelledby="lead-summary-heading"
                className="min-w-0 rounded-2xl border border-line-strong bg-card p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    ref={reviewHeadingRef}
                    id="lead-summary-heading"
                    tabIndex={-1}
                    className="font-display text-base font-semibold text-ink focus:outline-none"
                  >
                    {LEAD_FORM.summaryHeading}
                  </h3>
                  <span className="inline-flex items-center rounded-full border border-line bg-inset px-2.5 py-0.5 font-display text-[11px] font-semibold tracking-[0.12em] text-muted">
                    {values.plan}
                  </span>
                </div>
                <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-ink">
                  {summary}
                </pre>
              </section>

              {submitError && (
                <p
                  role="alert"
                  className="rounded-xl border border-danger/50 bg-danger/10 px-3.5 py-2.5 text-sm leading-snug text-danger"
                >
                  {submitError}
                </p>
              )}

              {deliveredNotice && (
                <p
                  role="status"
                  className="flex items-start gap-2 rounded-xl border border-line bg-inset px-3.5 py-2.5 text-sm leading-snug text-muted"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-text"
                    aria-hidden="true"
                    strokeWidth={2.6}
                  />
                  {LEAD_FORM.deliveredNotice}
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--amber btn--md w-full sm:flex-1"
                >
                  <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={2} />
                  {LEAD_FORM.whatsappLabel}
                  <span className="sr-only"> (abre en una pestaña nueva)</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={cx(
                    'btn btn--outline btn--md w-full sm:w-auto',
                    copyState === 'copied' && 'border-amber-text text-amber-text',
                    copyState === 'error' && 'border-danger text-danger',
                  )}
                >
                  {copyState === 'copied' ? (
                    <Check className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={2.6} />
                  ) : (
                    <Copy className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={2} />
                  )}
                  {copyState === 'copied'
                    ? LEAD_FORM.copiedLabel
                    : copyState === 'error'
                      ? LEAD_FORM.copyErrorLabel
                      : LEAD_FORM.copyLabel}
                </button>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <button
                  type="button"
                  onClick={handleEdit}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-1 text-sm font-semibold text-muted underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-amber-text"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" strokeWidth={2.2} />
                  {LEAD_FORM.editLabel}
                </button>
                <p aria-live="polite" className="text-[13px] leading-snug text-faint">
                  {copyState === 'copied'
                    ? 'Resumen copiado al portapapeles.'
                    : copyState === 'error'
                      ? 'No se pudo acceder al portapapeles; seleccioná el texto y copialo.'
                      : ''}
                </p>
              </div>
            </div>
          )}
        </div>

        <footer className="relative z-[2] flex shrink-0 justify-center border-t border-line-strong bg-inset/60 px-5 py-3 sm:justify-end sm:px-7 sm:py-3.5">
          <a
            href={LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-[13px] leading-snug transition-colors duration-150"
          >
            <span className="font-medium text-muted">{LEAD_FORM.loginPrompt}</span>
            <span className="font-bold text-ink underline decoration-amber-text decoration-2 underline-offset-4 transition-colors duration-150 group-hover:text-amber-text">
              {LEAD_FORM.loginCta}
            </span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-ink transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-text"
              aria-hidden="true"
              strokeWidth={2.2}
            />
            <span className="sr-only"> (abre en una pestaña nueva)</span>
          </a>
        </footer>
      </div>
    </dialog>
  );
}
