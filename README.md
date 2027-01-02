# TinTínPOS — Landing comercial

Landing independiente de **TinTínPOS**, punto de venta y gestión en la nube para kioscos,
almacenes y bodegas. Hecha con React 19, TypeScript, Vite 8, Tailwind CSS v4 y Motion
(`motion/react`).

## Comandos

```bash
npm install
npm run dev        # servidor de desarrollo en http://localhost:5174
npm run build      # typecheck (tsc -b) + build de producción en dist/
npm run preview    # sirve dist/ en http://localhost:4174
npm run typecheck  # solo TypeScript
npm run sync:logo  # copia el logo canónico a public/tintinpos-logo.svg
```

`predev` y `prebuild` ejecutan `sync:logo` automáticamente.

## Dónde editar el contenido

Casi todo lo que se ve en pantalla vive en **`src/content/site.ts`**:

- `APP_URL` / `LOGIN_URL`: URLs de la app (`https://tintinpos.vercel.app`).
- `CONTACT.whatsappDisplay`, `CONTACT.whatsappNumber` y `CONTACT.email`: **son marcadores de
  ejemplo**; reemplazarlos por los reales antes de publicar. Los links de `wa.me` y `mailto:`
  se arman solos a partir de esos valores (y del texto de `LEGAL.privacy`).
- `PLANS`: precios mensuales en ARS (FREE `0`, BASIC `29.999`, PRO `49.999`), límites por
  plan (usuarios y productos), features, exclusiones del plan FREE, CTAs y notas. El
  descuento anual (`ANNUAL_DISCOUNT = 0.2`) se calcula en `src/lib/format.ts`; el total
  facturado y el ahorro se muestran en la tarjeta.
- `HERO`, `PREVIEW_TABS`, `QR_ALIAS`, `STEPS`, `FINAL_CTA`, `LEAD_FORM`, `LEGAL`: textos,
  capturas, sección de cobros con QR y alias, documentos legales y copy del modal de alta
  asistida.
- `VITE_LEAD_WEBHOOK_URL` (opcional, entorno de Vite): si se define, `submitLeadRequest`
  hace `POST` del resumen al webhook de Make; si está vacío, el modal funciona sin backend
  y comparte el resumen por WhatsApp o portapapeles.

> Los planes pagos se activan con **pago manual coordinado por WhatsApp** y los usuarios de la
> app los crea la administración: por eso «Probar gratis» / «Empezar gratis» abren el modal de
> **alta asistida** y los botones de cada plan (FREE, BASIC, PRO) abren el mismo modal con ese
> plan preseleccionado. La landing no promete registro autoservicio.

## Estructura

```
public/
  favicon.svg              # marca en cuadrado índigo
  manifest.webmanifest     # manifest PWA con iconos 192 / 512 / maskable
  icons/                   # iconos cuadrados derivados de icono-escritorio.png
  shots/                   # 5 capturas reales (punto-venta, productos, promo, panel, cierres)
                           # + qr-mp.png y alias-mp.png para la sección de cobros
  tintinpos-logo.svg       # generado por scripts/sync-logo.mjs (no editar a mano)
  video-header.mp4         # video del punto de venta en el hero (poster: shots/punto-venta.png)
scripts/sync-logo.mjs      # copia src/assets/tintinpos-logo.svg → public/
src/
  assets/tintinpos-logo.svg  # fuente única del logo (se importa con ?raw)
  components/
    BrandLogo.tsx          # logo inline + campana aislada
    ThemeToggle.tsx, LegalDialog.tsx
    LeadRequestProvider.tsx # estado global + devolución de foco del modal
    LeadRequestDialog.tsx  # modal de alta asistida (<dialog> nativo)
    layout/Header.tsx, Footer.tsx, VerticalGuides.tsx
    sections/Hero.tsx, Features.tsx, QrAlias.tsx, Preview.tsx, Steps.tsx, Pricing.tsx, FinalCta.tsx
    ui/Container.tsx, Reveal.tsx, GrainFilter.tsx
  content/site.ts          # todo el copy y los datos comerciales
  hooks/useTheme.ts, useReveal.ts, usePrefersReducedMotion.ts
  lib/cx.ts, format.ts, motion.ts, lead.ts  # lead.ts: resumen y submitLeadRequest
  styles/index.css         # tokens, componentes y animaciones
```

## Decisiones clave

### Logo y campana

- El logo real (toldo + mostrador + campana + wordmark) está reconstruido como SVG vectorial
  sin fondo en `src/assets/tintinpos-logo.svg`; `BrandLogo` lo inyecta inline para poder
  animar solo la capa `.ttl-bell`.
- Única animación: `rotate: 0 → -10° → 8° → -4° → 0` en 600 ms con pivote en el anclaje
  superior de la campana (`28px 22.6px`). Se dispara **una vez al montar** y en hover/focus,
  nunca en loop. Toldo y wordmark quedan quietos.
- El wordmark usa Space Grotesk Variable (ya cargada en la página); si la fuente no está,
  cae a Trebuchet MS / Segoe UI.
- Colores por CSS variables: `--logo-ink` y `--logo-pos` (ámbar), con variante `onDark` para
  el footer.

### Tema claro / oscuro

- Tokens semánticos en `src/styles/index.css`: `--bg-surface`, `--bg-card`,
  `--text-primary`, `--accent-amber`, `--border-subtle`, etc. Claro marfil (`#f4f0e8`) por
  defecto; oscuro pizarra (`#15171c`).
- Un script inline en `index.html` aplica `.dark` antes del primer paint (sin destello) según
  `localStorage['tintinpos-landing-theme']` o, si no hay preferencia guardada,
  `prefers-color-scheme`. `useTheme` mantiene clase, `color-scheme`, `theme-color` y escucha
  cambios del sistema mientras el usuario no elija manualmente.

### Movimiento y acabado cinematográfico

- Motion (`motion/react`) con `LazyMotion` + `domMax` + `m.*` y `MotionConfig
  reducedMotion="user"`: entrada del hero, píldoras con `layoutId`, menú móvil, cambio de
  precio y coreografía de entrada/hover de pasos, planes y CTA final. La curva estándar es
  `cubic-bezier(0.22, 1, 0.36, 1)` (también `--default-transition-timing-function` de
  Tailwind para que todos los hovers la compartan).
- Dos líneas guía verticales fijas en desktop (`VerticalGuides`), de 1 px y color adaptativo
  (`--guide-line`), en los bordes del contenedor de 1200 px.
- Fondo liviano con GPU: orbes de aura en gradientes que solo animan `transform` y `opacity`
  (sin WebGL ni pedidos externos), grilla técnica y grano SVG con filtros de IDs únicos
  (`#ttl-hero-noise` y `#ttl-pricing-noise`). El único video es el del hero
  (`public/video-header.mp4`), en loop silenciado y con `poster` de la captura actual.
- Utilidad `.liquid-glass`: relleno translúcido, `backdrop-filter` moderado (`blur(12px)
  saturate(1.4)`) y borde degradado con `mask-composite: exclude`; se aplica a las tarjetas de
  beneficios, pasos y al bloque CTA final.
- Titular *shiny*: barrido ámbar (`#f59e0b` / `#fbbf24`) de 6 s sobre la frase destacada del
  H1, con tonos profundos de la marca (sin cian).
- Precios: watermark tipográfico `TINTÍNPOS` detrás de la grilla, planes FREE / BASIC
  (destacado al medio) / PRO y selector Mensual / Anual (-20%).
- El resto es CSS: reveals de scroll con `IntersectionObserver` (opacity + translateY, una
  sola vez) y hovers con la misma curva. `prefers-reduced-motion: reduce`: se desactivan
  animaciones/transiciones, la campana no tintinea, el shiny queda en color de texto legible,
  los orbes quedan quietos, los reveals se muestran de inmediato y el video del hero se
  reemplaza por la captura estática del punto de venta.
- El hero usa un marco de proporción fija (1447/851) para evitar CLS. El `<video>` ocupa
  `inset-0` con `object-cover`, `autoPlay`, `muted`, `loop`, `playsInline`,
  `preload="metadata"` y `poster="/shots/punto-venta.png"`. Con `prefers-reduced-motion:
  reduce` se muestra directamente la captura estática (`fetchPriority="high"`); las demás
  capturas usan `loading="lazy"`.

### Cobros con QR y Alias

- La sección `QrAlias` muestra las dos pestañas del mismo modal de cobro de Mercado Pago
  (`public/shots/qr-mp.png` y `public/shots/alias-mp.png`, ambos PNG reales verificados):
  QR automático y Alias/CVU manual para la misma venta.
- Si una captura falla al cargar, el componente muestra un fallback limpio con ícono y
  texto (sin logos inventados ni enlaces externos).
- Aclaración visible: el total bruto se mantiene para el arqueo y se informa comisión/neto
  cuando aplica.

### Iconos de app y manifest

- `icono-escritorio.png` (logo circular con fondo transparente) se usó como fuente para
  generar iconos cuadrados con padding y fondo índigo de marca en `public/icons/`:
  `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` y `apple-touch-icon.png`.
- `index.html` enlaza `manifest.webmanifest`, `apple-touch-icon` PNG (no SVG) y el icono
  PNG 192; `public/tintinpos-logo.svg` no se modificó.

### Alta asistida (modal)

- Un único `<dialog>` nativo montado en `LeadRequestProvider`; todos los CTA «Probar gratis» /
  «Empezar gratis» lo abren con plan FREE y cada tarjeta de plan preselecciona el suyo.
- `showModal()` aporta foco atrapado y cierre con Escape; click en el backdrop y botón de
  cierre también cierran, devolviendo el foco al disparador (en el menú móvil, al botón que
  abre el menú). El panel usa `.liquid-glass` moderado y entrada breve desactivada con
  `prefers-reduced-motion`.
- Campos: nombre y apellido, nombre del local, rubro opcional (Kiosco, Almacén, Autoservicio,
  Otro), email o teléfono, plan de interés y confirmación de que el alta la activa el equipo.
- Al enviar, `submitLeadRequest` (`src/lib/lead.ts`) devuelve el control sin backend y se
  muestra el resumen estructurado con «Copiar resumen» (feedback visual + `aria-live`) y
  «Enviar por WhatsApp» (`whatsappLink` de `site.ts` con `encodeURIComponent`). Para conectar
  Make alcanza con definir `VITE_LEAD_WEBHOOK_URL`; la UI no cambia.
- Enlace discreto «¿Ya tenés usuario? Ingresar» → `LOGIN_URL`; el «Ingresar» del header sigue
  apuntando a `APP_URL`.

### Accesibilidad

- Skip link, un solo `<h1>`, secciones con `aria-labelledby`, landmarks (`header`, `nav`,
  `main`, `footer`).
- Pestañas de la vista previa con patrón ARIA (`tablist`/`tab`/`tabpanel`, flechas, Home/End,
  `aria-selected`, `tabIndex` roving).
- Menú móvil con `aria-expanded`/`aria-controls`, cierre con Escape devolviendo el foco.
- Selector de facturación con `aria-pressed`; diálogos legales con `<dialog>` nativo (Escape y
  foco atrapado).
- Modal de alta asistida con `<dialog>` nativo, validación con `aria-invalid` /
  `aria-describedby`, foco inicial en el primer campo, foco al resumen tras enviar y
  devolución de foco al cerrar.
- Áreas táctiles de 44 px en header, menú, CTAs, pestañas, footer y enlaces legales.
- `:focus-visible` visible en ambos temas.

## Verificación realizada

`npm run build` + `npm run preview` y Playwright (Chromium) sobre `dist/`:

- Desktop 1440×900 y móvil 390×844, en tema claro y oscuro; sin errores de consola, de
  página, pedidos fallidos ni pedidos a hosts externos.
- Sin overflow horizontal en 320, 390, 768, 1024, 1280, 1440 y 1920 px (ambos temas).
- Líneas guía: 2 elementos `fixed` de 1 px, visibles desde `md` (en 1440 px caen en x=120 y
  x=1320) y ocultas en móvil.
- Filtros de grano: `#ttl-hero-noise` y `#ttl-pricing-noise` presentes una sola vez; sin IDs
  duplicados en el DOM; sin `<iframe>`; un único `<video>` en el hero.
- Hero video (verificado en Chrome headless a 1440×900 y 390×844): reproducción activa con
  `autoplay`, `muted`, `loop`, `playsInline` y `preload="metadata"`; marco 1447/851 estable,
  `object-cover`, sin overflow horizontal ni solapamiento con header, título o CTAs; con
  `prefers-reduced-motion: reduce` se renderiza la captura estática como poster.
- `.liquid-glass` en las 4 tarjetas de beneficios, los 3 pasos y el bloque CTA final:
  `backdrop-filter: blur(12px) saturate(1.4)` y borde con `mask-composite: exclude`.
- Shiny: animación `ttl-shiny-sweep`, 6 s, gradiente con `#f59e0b` / `#fbbf24`; con
  `reducedMotion: 'reduce'` queda `animation: none` y color de texto legible.
- Campana: `ttl-bell-ring`, 0.6 s, 1 iteración, origen `28px 22.6px`; se dispara una vez al
  montar y se limpia sola; con `reducedMotion: 'reduce'` no se activa.
- Precios: mensual `$ 0 / $ 29.999 / $ 49.999`; anual `$ 0 / $ 24.000 / $ 40.000`, con
  ahorro anual en la tarjeta; BASIC destacado al medio; hover con elevación y glow.
  FREE: 1 usuario (Dueño), 50 productos, POS con carrito y vuelto, cierre básico del día,
  sin importación Excel/CSV ni promociones. BASIC: 5 usuarios (Dueño y Cajero), 500
  productos, QR Mercado Pago con comisión/neto, cierre por turno, importación/exportación
  Excel/CSV, JSON para Make, promociones con alerta de margen, panel, ticket promedio y
  stock bajo. PRO: 20 usuarios (Dueño, Admin y Cajero), 5.000 productos, todo BASIC más
  historial de ventas con anulaciones y auditoría.
- Tema: toggle → `.dark`, `localStorage['tintinpos-landing-theme']` y `theme-color`
  (`#15171c` / `#f4f0e8`); persiste tras recargar.
- Enlaces: «Ingresar» → `https://tintinpos.vercel.app`; «¿Ya tenés usuario? Ingresar» (modal)
  → `https://tintinpos.vercel.app/login`; «Probar gratis» / «Empezar gratis» abren el modal
  de alta asistida; «Probar Basic» / «Probar Pro» abren el modal con BASIC / PRO
  preseleccionados.
- Modal de alta asistida (1440×900 y 390×844, tema claro y oscuro): sin overflow horizontal
  ni del panel; validación, resumen estructurado, «Copiar resumen» con feedback y
  portapapeles, «Enviar por WhatsApp» con `text` codificado, Escape/backdrop cierran y
  devuelven foco, y `prefers-reduced-motion` desactiva la animación de entrada.
- Auditoría DOM: todas las imágenes con alt, dimensiones y carga correcta; watermark
  `TINTÍNPOS` con `aria-hidden` detrás de la grilla; reveals visibles tras recorrer la página.

## Notas para publicar

- Es un sitio estático: `dist/` se puede publicar en Vercel, Netlify, Cloudflare Pages o
  cualquier hosting estático. El `og:image` usa una ruta relativa (`/shots/punto-venta.png`):
  si se agrega un dominio definitivo, conviene pasarlo a URL absoluta y sumar `canonical`.
- Las capturas y el video son de un comercio de ejemplo; si se actualizan, reemplazar los archivos
  en `public/shots/` y `public/video-header.mp4` manteniendo los nombres (y ajustar dimensiones en
  `site.ts` si cambian).
- `npm run dev` usa el puerto 5174 y `npm run preview` el 4174.
- Para activar el envío automático del alta asistida a Make, definir
  `VITE_LEAD_WEBHOOK_URL=https://hook.us1.make.com/...` al compilar (o en `.env.local`).
  Sin esa variable el modal no hace pedidos de red: el resumen se copia o se envía por
  WhatsApp.
