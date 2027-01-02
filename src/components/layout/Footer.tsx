import { useState } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { LegalDialog } from '@/components/LegalDialog';
import { useLeadRequest } from '@/components/LeadRequestProvider';
import { Container } from '@/components/ui/Container';
import {
  APP_URL,
  CONTACT,
  type LegalKey,
  whatsappLink,
} from '@/content/site';

type FooterLink = { label: string; href: string; external?: boolean };

const PRODUCT_LINKS: readonly FooterLink[] = [
  { label: 'Mostrador', href: '#mostrador' },
  { label: 'Cobros con QR', href: '#cobros' },
  { label: 'Vista previa', href: '#vista-previa' },
  { label: 'Planes', href: '#planes' },
  { label: 'Ingresar', href: APP_URL, external: true },
];

const BUSINESS_LINKS: readonly FooterLink[] = [
  { label: 'Mi plan', href: `${APP_URL}/mi-plan`, external: true },
  { label: 'Cerrar caja', href: `${APP_URL}/cierres`, external: true },
  { label: 'Importar catálogo', href: `${APP_URL}/productos`, external: true },
];

const footerLinkClass =
  'inline-flex min-h-11 items-center text-[15px] text-on-dark-muted transition-colors duration-150 hover:text-on-dark';

export function Footer() {
  const [legal, setLegal] = useState<LegalKey | null>(null);
  const { openLeadRequest } = useLeadRequest();
  const whatsappHref = whatsappLink('Hola, quiero información sobre TinTínPOS.');

  return (
    <footer className="bg-footer text-on-dark">
      <Container className="py-14 md:py-16 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Marca */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="#inicio"
              aria-label="TinTínPOS — ir al inicio"
              className="inline-flex min-h-11 items-center rounded-full"
            >
              <BrandLogo onDark className="h-11 lg:h-12" />
            </a>
            <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-on-dark-muted">
              Punto de venta y gestión en la nube para kioscos, almacenes y bodegas. Vendé,
              controlá el stock y cerrá caja desde un solo lugar.
            </p>
          </div>

          {/* Producto */}
          <nav aria-labelledby="footer-producto" className="lg:col-span-2">
            <h2
              id="footer-producto"
              className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-on-dark-muted"
            >
              Producto
            </h2>
            <ul className="mt-3 flex flex-col items-start sm:mt-4">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={footerLinkClass}
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {link.label}
                    {link.external && <span className="sr-only"> (abre en una pestaña nueva)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Comercio */}
          <nav aria-labelledby="footer-comercio" className="lg:col-span-3">
            <h2
              id="footer-comercio"
              className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-on-dark-muted"
            >
              Comercio
            </h2>
            <ul className="mt-3 flex flex-col items-start sm:mt-4">
              <li>
                <button
                  type="button"
                  onClick={(event) =>
                    openLeadRequest('FREE', { returnFocus: event.currentTarget })
                  }
                  className={`${footerLinkClass} text-left`}
                >
                  Probar gratis
                </button>
              </li>
              {BUSINESS_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={footerLinkClass}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <span className="sr-only"> (abre en una pestaña nueva)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-on-dark-muted">
              Contacto
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl py-1 transition-colors duration-150"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-dark bg-white/[0.04] text-on-dark">
                    <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-on-dark-muted">WhatsApp</span>
                    <span className="block text-[15px] font-semibold text-on-dark transition-colors duration-150 group-hover:text-amber">
                      {CONTACT.whatsappDisplay}
                    </span>
                  </span>
                  <span className="sr-only"> (abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="group flex items-center gap-3 rounded-xl py-1 transition-colors duration-150"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-dark bg-white/[0.04] text-on-dark">
                    <Mail className="h-[18px] w-[18px]" aria-hidden="true" strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-on-dark-muted">Email</span>
                    <span className="block break-all text-[15px] font-semibold text-on-dark transition-colors duration-150 group-hover:text-amber">
                      {CONTACT.email}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Franja inferior */}
        <div className="mt-12 flex flex-col gap-4 border-t border-line-dark pt-6 text-sm text-on-dark-muted md:flex-row md:items-center md:justify-between">
          <p>© 2026 TinTínPOS. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <button
              type="button"
              onClick={() => setLegal('terms')}
              className="inline-flex min-h-11 items-center underline-offset-4 transition-colors duration-150 hover:text-on-dark hover:underline"
            >
              Términos y condiciones
            </button>
            <button
              type="button"
              onClick={() => setLegal('privacy')}
              className="inline-flex min-h-11 items-center underline-offset-4 transition-colors duration-150 hover:text-on-dark hover:underline"
            >
              Política de privacidad
            </button>
          </div>
        </div>
      </Container>

      <LegalDialog legal={legal} onClose={() => setLegal(null)} />
    </footer>
  );
}
