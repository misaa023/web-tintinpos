import { useEffect, useRef, type MouseEvent } from 'react';
import { X } from 'lucide-react';
import { CONTACT, LEGAL, type LegalKey } from '@/content/site';

type LegalDialogProps = {
  legal: LegalKey | null;
  onClose: () => void;
};

/** Diálogo legal con <dialog> nativo: Escape cierra, foco atrapado, sin blur de fondo. */
export function LegalDialog({ legal, onClose }: LegalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (legal && !dialog.open) dialog.showModal();
    else if (!legal && dialog.open) dialog.close();
  }, [legal]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) onClose();
  };

  const doc = legal ? LEGAL[legal] : null;

  return (
    <dialog
      ref={dialogRef}
      className="legal-dialog"
      aria-labelledby="legal-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {doc && (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
            <h2 id="legal-title" className="text-xl font-semibold text-ink">
              {doc.title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="-mr-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors duration-150 hover:bg-surface-2"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="overflow-y-auto px-6 py-5 text-[15px] leading-relaxed text-muted">
            {doc.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="mt-4 first:mt-0">
                {paragraph}
              </p>
            ))}
            <p className="mt-5 rounded-xl border border-line bg-inset p-4 text-sm leading-relaxed text-muted">
              Última actualización: diciembre de 2026. Consultas:{' '}
              <a
                href={`mailto:${CONTACT.email}`}
                className="font-semibold text-amber-text underline underline-offset-4"
              >
                {CONTACT.email}
              </a>
              .
            </p>
          </div>
        </>
      )}
    </dialog>
  );
}
