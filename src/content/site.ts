/**
 * Contenido y datos de contacto de la landing.
 * Todo lo que se muestra en pantalla sale de acá: si cambian precios, WhatsApp o
 * email, se edita este archivo y nada más.
 */

export const APP_URL = 'https://tintinpos.vercel.app';
export const LOGIN_URL = `${APP_URL}/login`;

export const CONTACT = {
  /** Marcador de ejemplo: reemplazar por el número real antes de publicar. */
  whatsappDisplay: '+54 9 11 5555-0199',
  whatsappNumber: '5491155550199',
  /** Marcador de ejemplo: reemplazar por el correo real antes de publicar. */
  email: 'hola@tintinpos.app',
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Mostrador', href: '#mostrador' },
  { label: 'Cobros', href: '#cobros' },
  { label: 'Vista previa', href: '#vista-previa' },
  { label: 'Planes', href: '#planes' },
] as const;

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

export const HERO = {
  kicker: 'PUNTO DE VENTA Y GESTIÓN · EN LA NUBE',
  titleBefore: 'Cobrá, controlá el stock y cerrá el turno ',
  titleHighlight: 'sin planillas sueltas.',
  lead:
    'TinTínPOS es el punto de venta y la gestión en la nube para kioscos, almacenes y bodegas. Vendé desde el navegador, ordená tu catálogo y sabé cómo cerró cada turno.',
  bullets: ['Plan FREE: 1 usuario (Dueño) y 50 productos', 'Sin instalación: corre en el navegador'],
  shot: {
    src: '/shots/punto-venta.png',
    width: 1447,
    height: 851,
    alt: 'Pantalla de Punto de Venta de TinTínPOS con catálogo de productos, carrito, medios de pago y cálculo de vuelto.',
    caption: 'Punto de venta en modo DEMO: catálogo, carrito y cobro en una sola pantalla.',
  },
} as const;

/* -------------------------------------------------------------------------- */
/*  Sección "Pensado para el ritmo real del mostrador"                        */
/* -------------------------------------------------------------------------- */

export const PREVIEW_TABS = [
  {
    id: 'pos',
    label: 'Punto de Venta',
    title: 'Cobrá en pocos toques, sin perder el hilo',
    description:
      'Buscá por nombre, SKU o código de barras, filtrá por categoría y armá el carrito. El total y el vuelto se recalculan al instante y, si hay una promoción vigente, el precio se aplica solo según el medio de pago.',
    bullets: [
      'Búsqueda por nombre, SKU o código de barras',
      'Precios promocionales aplicados dentro del carrito',
      'Efectivo con cálculo de vuelto, tarjeta o Mercado Pago (DEMO)',
    ],
    image: '/shots/punto-venta.png',
    width: 1447,
    height: 851,
    alt: 'Pantalla de Punto de Venta de TinTínPOS: catálogo con ofertas, carrito vacío y selección de medio de pago.',
  },
  {
    id: 'stock',
    label: 'Stock y catálogo',
    title: 'Catálogo ordenado e importación clara',
    description:
      'Importá o exportá productos desde Excel o CSV, controlá el stock mínimo de cada artículo y mantené el listado al día con alertas de reposición.',
    bullets: [
      'Importación Excel/CSV con vista previa y validación por fila',
      'Listado con stock bajo y alertas de reposición',
      'Límite de productos según tu plan: 50, 500 o 5.000',
    ],
    image: '/shots/productos.png',
    width: 1428,
    height: 843,
    alt: 'Pantalla de Productos de TinTínPOS con importación y exportación Excel/CSV, alta de producto y listado con stock.',
  },
  {
    id: 'cierres',
    label: 'Cierres de caja',
    title: 'Cada turno cierra con su historial y diferencias a la vista',
    description:
      'Al cerrar caja se comparan el efectivo y Mercado Pago esperados contra el conteo físico. El historial guarda cada cierre con sus diferencias, motivos y notas.',
    bullets: [
      'Cierre por turno con conteo físico y motivo si hay diferencias',
      'Historial de cierres con filtros por fecha y por cajero',
      'Resumen del turno listo para copiar y compartir por WhatsApp',
    ],
    image: '/shots/cierres.png',
    width: 1664,
    height: 693,
    alt: 'Pantalla de Cierres de caja de TinTínPOS con el historial por turno, montos esperados, contados y diferencias.',
  },
  {
    id: 'promos',
    label: 'Promociones',
    title: 'Descuentos con reglas claras y margen a la vista',
    description:
      'Creá promociones por porcentaje o monto fijo, por categoría o producto puntual, y definí si aplican solo en efectivo o a todos los medios de pago. Antes de guardar, TinTínPOS avisa si el margen queda ajustado.',
    bullets: [
      'Vigencia con fecha de inicio y de fin',
      'Solo efectivo o todos los medios de pago',
      'Alerta de margen (OK, bajo o negativo) antes de guardar',
    ],
    image: '/shots/promo.png',
    width: 1901,
    height: 775,
    alt: 'Pantalla de Promociones de TinTínPOS con una promoción del 20% en bebidas aplicable solo en efectivo y margen OK.',
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    title: 'El pulso del comercio, apenas entrás',
    description:
      'Ventas del día y del mes, ticket promedio, productos más vendidos y stock bajo en una sola vista. Si tenés varias cajas o turnos, la foto completa aparece sin abrir una planilla.',
    bullets: [
      'Ventas de hoy, del mes y ticket promedio',
      'Ranking de productos más vendidos con unidades',
      'Stock bajo con el mínimo configurado por producto',
    ],
    image: '/shots/panel.png',
    width: 1431,
    height: 660,
    alt: 'Panel de TinTínPOS con ventas del día, ventas del mes, ticket promedio, productos más vendidos y stock bajo.',
  },
] as const;

export type PreviewTab = (typeof PREVIEW_TABS)[number];

/* -------------------------------------------------------------------------- */
/*  Cobros con QR y Alias                                                     */
/* -------------------------------------------------------------------------- */

export const QR_ALIAS = {
  kicker: 'Cobros con QR y Alias',
  title: 'QR automático y alias manual en la misma pantalla de cobro',
  description:
    'Al cobrar con Mercado Pago, el POS abre el mismo modal con dos pestañas: QR interoperable para acreditación automática o Alias/CVU con confirmación manual. El cajero elige sin salir de la venta.',
  shots: [
    {
      id: 'qr',
      label: 'QR (Automático)',
      description:
        'El cliente escanea desde Mercado Pago, Naranja X, MODO, Ualá u otra billetera compatible. La pantalla espera la acreditación y se actualiza sola cada 2-3 segundos.',
      image: '/shots/qr-mp.png',
      width: 674,
      height: 1038,
      alt: 'Modal de cobro con Mercado Pago de TinTínPOS en la pestaña QR automático, mostrando el código QR de la venta #23 y la espera de pago.',
      fallbackLabel: 'QR de Mercado Pago',
      icon: 'qr',
    },
    {
      id: 'alias',
      label: 'Alias / CVU (Manual)',
      description:
        'Si el QR no está disponible o el cliente prefiere transferir, la misma venta muestra alias, titular y monto exacto. El cajero confirma el pago recibido.',
      image: '/shots/alias-mp.png',
      width: 725,
      height: 893,
      alt: 'Modal de cobro con Mercado Pago de TinTínPOS en la pestaña Alias/CVU manual, mostrando alias, titular y monto exacto de la venta #23.',
      fallbackLabel: 'Alias / CVU de Mercado Pago',
      icon: 'alias',
    },
  ],
  bullets: [
    'QR automático y Alias/CVU conviven en la misma venta y modal',
    'El cobro con QR se acredita solo; el alias se confirma manualmente',
    'Se usa lo que el comercio tenga configurado en Mercado Pago',
  ],
  clarification:
    'El total bruto se mantiene para el arqueo y se informa comisión/neto cuando aplica.',
} as const;

export type QrAliasShot = (typeof QR_ALIAS.shots)[number];

/* -------------------------------------------------------------------------- */
/*  Pasos para empezar                                                        */
/* -------------------------------------------------------------------------- */

export const STEPS = [
  {
    number: '01',
    title: 'Entrá a tu comercio',
    text: 'Ingresá a tintinpos.vercel.app con el usuario que te comparte la administración de TinTínPOS o de tu comercio. El plan FREE no tiene costo.',
  },
  {
    number: '02',
    title: 'Armá tu catálogo',
    text: 'Cargá productos uno por uno o importá tu planilla de Excel/CSV si tu plan lo incluye. Definí categorías, precios, stock mínimo y sumá a tu equipo según el plan.',
  },
  {
    number: '03',
    title: 'Abrí la caja y vendé',
    text: 'Probá ventas en modo DEMO, configurá promociones si tu plan las incluye y cerrá el turno con el resumen por medio de pago listo para compartir.',
  },
] as const;

/* -------------------------------------------------------------------------- */
/*  Planes                                                                    */
/* -------------------------------------------------------------------------- */

export const BILLING_OPTIONS = [
  { id: 'monthly', label: 'Mensual' },
  { id: 'annual', label: 'Anual' },
] as const;

export type Billing = (typeof BILLING_OPTIONS)[number]['id'];

export const ANNUAL_DISCOUNT = 0.2;

export type PlanCode = 'FREE' | 'BASIC' | 'PRO';

export type Plan = {
  code: PlanCode;
  name: string;
  tagline: string;
  monthly: number;
  featured?: boolean;
  badge?: string;
  limits: readonly string[];
  features: readonly string[];
  excluded?: readonly string[];
  cta: { label: string };
  note: string;
};

export const PLANS: readonly Plan[] = [
  {
    code: 'FREE',
    name: 'Gratuito',
    tagline: 'Para ordenar lo básico y empezar a vender.',
    monthly: 0,
    limits: ['1 usuario (Dueño)', 'Hasta 50 productos'],
    features: [
      'POS con carrito y vuelto',
      'Cierre básico del día',
    ],
    excluded: ['Sin importación Excel/CSV ni promociones.'],
    cta: { label: 'Empezar gratis' },
    note: 'Gratis para siempre, sin vencimiento.',
  },
  {
    code: 'BASIC',
    name: 'Básico',
    tagline: 'Para comercios que ya venden todos los días.',
    monthly: 29999,
    featured: true,
    badge: 'Recomendado',
    limits: ['Hasta 5 usuarios (Dueño y Cajero)', 'Hasta 500 productos'],
    features: [
      'QR Mercado Pago con desglose de comisión/neto',
      'Cierre por turno',
      'Importación/exportación Excel/CSV',
      'JSON para Make',
      'Promociones (% o monto fijo + alerta de margen)',
      'Panel, ticket promedio y stock bajo',
    ],
    cta: { label: 'Probar Basic' },
    note: 'Pago manual coordinado por WhatsApp.',
  },
  {
    code: 'PRO',
    name: 'Profesional',
    tagline: 'Para surtido amplio y equipos de trabajo.',
    monthly: 49999,
    limits: ['Hasta 20 usuarios (Dueño, Admin y Cajero)', 'Hasta 5.000 productos'],
    features: [
      'Todo lo de BASIC',
      'Historial de ventas con anulaciones y auditoría',
    ],
    cta: { label: 'Probar Pro' },
    note: 'Pago manual coordinado por WhatsApp.',
  },
] as const;

/* -------------------------------------------------------------------------- */
/*  CTA final                                                                  */
/* -------------------------------------------------------------------------- */

export const FINAL_CTA = {
  kicker: 'Empezá por el mostrador',
  titleBefore: 'Abrí tu caja en TinTínPOS y ',
  titleHighlight: 'cerrá el día con números claros.',
  text: 'El plan FREE es gratis y no vence: probá el punto de venta con carrito y vuelto y el cierre básico del día. Si tu comercio necesita más usuarios, productos, QR con comisión/neto, importación o promociones, pasás a BASIC o PRO con pago manual por WhatsApp.',
  bullets: [
    'Plan FREE sin vencimiento',
    'Sin instalación: funciona en el navegador',
    'Tus datos, separados por comercio',
  ],
  primary: { label: 'Empezar gratis' },
  secondary: {
    label: 'Consultar por WhatsApp',
    href: whatsappLink('Hola, quiero información para empezar con TinTínPOS.'),
  },
  login: { label: 'Ya tengo cuenta: ingresar', href: APP_URL },
} as const;

/* -------------------------------------------------------------------------- */
/*  Alta asistida (modal de solicitud)                                        */
/* -------------------------------------------------------------------------- */

export const LEAD_FORM = {
  kicker: 'Alta asistida',
  title: 'Coordinemos el alta de tu comercio',
  description:
    'Contanos los datos de tu comercio. El equipo de TinTínPOS crea tu usuario, activa el plan y te comparte las credenciales.',
  summaryTitle: 'Revisá tu solicitud',
  summaryDescription:
    'Copiá el resumen o enviálo por WhatsApp para que el equipo de TinTínPOS coordine el alta.',
  summaryHeading: 'Resumen de la solicitud',
  rubroOptions: ['Kiosco', 'Almacén', 'Autoservicio', 'Otro'],
  fields: {
    fullName: {
      label: 'Nombre y apellido',
      placeholder: 'Ej.: Misael Pérez',
      error: 'Ingresá tu nombre y apellido.',
    },
    businessName: {
      label: 'Nombre del local',
      placeholder: 'Ej.: Kiosco La Esquina',
      error: 'Ingresá el nombre de tu local.',
    },
    rubro: {
      label: 'Rubro / tipo de comercio (opcional)',
      placeholder: 'Elegí una opción',
    },
    contact: {
      label: 'Email o teléfono de contacto',
      placeholder: 'nombre@correo.com o 11 5555-0199',
      error: 'Ingresá un email o teléfono de contacto.',
    },
    plan: {
      label: 'Plan de interés',
    },
  },
  handoffConsent:
    'Entiendo que el alta inicial y las credenciales las activa el equipo de TinTínPOS.',
  consentError: 'Marcá la confirmación para continuar.',
  submitLabel: 'Generar resumen',
  submittingLabel: 'Generando resumen…',
  copyLabel: 'Copiar resumen',
  copiedLabel: '¡Resumen copiado!',
  copyErrorLabel: 'No se pudo copiar',
  whatsappLabel: 'Enviar por WhatsApp',
  editLabel: 'Editar datos',
  loginPrompt: '¿Ya tenés usuario?',
  loginCta: 'Ingresar',
  deliveredNotice: 'Solicitud registrada. También podés enviarla por WhatsApp o copiarla.',
  submitFallbackError:
    'No pudimos registrar la solicitud automáticamente. Igual podés enviarla por WhatsApp o copiarla.',
} as const;

/* -------------------------------------------------------------------------- */
/*  Legal                                                                     */
/* -------------------------------------------------------------------------- */

export const LEGAL = {
  terms: {
    title: 'Términos y condiciones',
    paragraphs: [
      'TinTínPOS es un servicio de punto de venta y gestión en la nube. El plan FREE es gratuito y no tiene vencimiento; los planes BASIC y PRO se activan con un pago manual coordinado con el equipo de TinTínPOS.',
      'Cada comercio es responsable de los datos que carga (productos, precios, ventas, usuarios) y del uso que le da a la información obtenida desde el sistema. Los límites de usuarios y productos dependen del plan contratado.',
      'Las capturas de esta página corresponden a un comercio de demostración y pueden variar respecto de la configuración de tu comercio.',
    ],
  },
  privacy: {
    title: 'Política de privacidad',
    paragraphs: [
      'Usamos los datos de tu comercio y de sus usuarios únicamente para operar el servicio: autenticación, ventas, stock, cierres de caja, promociones y suscripción.',
      'La información de cada comercio está aislada por negocio: no se comparte ni se mezcla con la de otros comercios. No vendemos datos a terceros.',
      'Para consultar, corregir o solicitar la baja de tus datos, escribinos a hola@tintinpos.app o por WhatsApp.',
    ],
  },
} as const;

export type LegalKey = keyof typeof LEGAL;
