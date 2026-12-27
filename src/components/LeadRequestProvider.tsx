import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { LeadRequestDialog } from '@/components/LeadRequestDialog';
import type { PlanCode } from '@/content/site';

type OpenLeadOptions = {
  /** Elemento que recupera el foco al cerrar (por defecto, el foco actual). */
  returnFocus?: HTMLElement | null;
};

type LeadRequestContextValue = {
  openLeadRequest: (plan?: PlanCode, options?: OpenLeadOptions) => void;
};

const LeadRequestContext = createContext<LeadRequestContextValue | null>(null);

/**
 * Estado global del modal de alta asistida: un único <dialog> montado en la raíz
 * y un hook para abrirlo desde cualquier CTA con el plan preseleccionado.
 */
export function LeadRequestProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState<PlanCode>('FREE');
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openLeadRequest = useCallback((nextPlan: PlanCode = 'FREE', options?: OpenLeadOptions) => {
    const active =
      typeof document !== 'undefined' && document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    returnFocusRef.current = options?.returnFocus ?? active;
    setPlan(nextPlan);
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    if (!target) return;
    // Espera a que el <dialog> termine de cerrar y libere el foco antes de devolverlo.
    window.requestAnimationFrame(() => {
      if (target.isConnected) target.focus({ preventScroll: true });
    });
  }, []);

  const value = useMemo(() => ({ openLeadRequest }), [openLeadRequest]);

  return (
    <LeadRequestContext.Provider value={value}>
      {children}
      <LeadRequestDialog open={open} initialPlan={plan} onClose={handleClose} />
    </LeadRequestContext.Provider>
  );
}

export function useLeadRequest(): LeadRequestContextValue {
  const context = useContext(LeadRequestContext);
  if (!context) {
    throw new Error('useLeadRequest debe usarse dentro de LeadRequestProvider');
  }
  return context;
}
