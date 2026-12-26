# TinTínPOS — Landing comercial

Landing independiente de **TinTínPOS**, punto de venta y gestión en la nube para kioscos,
almacenes y bodegas. Hecha con React 19, TypeScript, Vite 8, Tailwind CSS v4 y Framer Motion.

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
- `PLANS`: precios mensuales en ARS (FREE `0`, BASIC `14.900`, PRO `29.900`), límites por
  plan, features, CTAs y notas. El descuento anual (`ANNUAL_DISCOUNT = 0.2`) se calcula en
  `src/lib/format.ts`; el total facturado y el ahorro se muestran en la tarjeta.
- `HERO`, `PREVIEW_TABS`, `STEPS`, `LEGAL`: textos, capturas y documentos legales.

> Los planes pagos se activan con **pago manual coordinado por WhatsApp** y los usuarios de la
> app los crea la administración: por eso «Probar gratis» / «Empezar gratis» llevan al login y
> «Probar Basic» / «Probar Pro» abren WhatsApp con el mensaje del plan ya escrito. La landing
> no promete registro autoservicio.

## Estructura

```
public/
  favicon.svg              # marca en cuadrado índigo
  shots/                   # 4 capturas reales (punto-venta, productos, promo, panel)
  tintinpos-logo.svg       # generado por scripts/sync-logo.mjs (no editar a mano)
scripts/sync-logo.mjs      # copia src/assets/tintinpos-logo.svg → public/
src/
  assets/tintinpos-logo.svg  # fuente única del logo (se importa con ?raw)
  components/
    BrandLogo.tsx          # logo inline + campana aislada
    ThemeToggle.tsx, LegalDialog.tsx
    layout/Header.tsx, Footer.tsx
    sections/Hero.tsx, Features.tsx, Preview.tsx, Steps.tsx, Pricing.tsx
    ui/Container.tsx, Reveal.tsx
  content/site.ts          # todo el copy y los datos comerciales
  hooks/useTheme.ts, useReveal.ts
  lib/cx.ts, format.ts, motion.ts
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
  defecto; oscuro pizarra (`#121419`).
- Un script inline en `index.html` aplica `.dark` antes del primer paint (sin destello) según
  `localStorage['tintinpos-landing-theme']` o, si no hay preferencia guardada,
  `prefers-color-scheme`. `useTheme` mantiene clase, `color-scheme`, `theme-color` y escucha
  cambios del sistema mientras el usuario no elija manualmente.

### Movimiento y rendimiento

- Framer Motion con `LazyMotion` + `domMax` + `m.*` y `MotionConfig reducedMotion="user"`:
  solo se usa para el `layoutId` de las píldoras (pestañas y facturación), la entrada del hero,
  el menú móvil y el cambio de precio.
- El resto es CSS: reveals de scroll con `IntersectionObserver` (opacity + translateY, una
  sola vez) y hovers de 150–250 ms. No hay `backdrop-filter`, blur ni video; el fondo técnico
  del hero son gradientes estáticos con máscara.
- Todas las capturas declaran `width`/`height` y `aspect-ratio`. La del hero es eager con
  `fetchPriority="high"`; las demás usan `loading="lazy"`.
- `prefers-reduced-motion: reduce`: se desactivan animaciones/transiciones, la campana no
  tintinea y los reveals se muestran de inmediato.

### Accesibilidad

- Skip link, un solo `<h1>`, secciones con `aria-labelledby`, landmarks (`header`, `nav`,
  `main`, `footer`).
- Pestañas de la vista previa con patrón ARIA (`tablist`/`tab`/`tabpanel`, flechas, Home/End,
  `aria-selected`, `tabIndex` roving).
- Menú móvil con `aria-expanded`/`aria-controls`, cierre con Escape devolviendo el foco.
- Selector de facturación con `aria-pressed`; diálogos legales con `<dialog>` nativo (Escape y
  foco atrapado).
- Áreas táctiles de 44 px en header, menú, CTAs, pestañas, footer y enlaces legales.
- `:focus-visible` visible en ambos temas.

## Verificación realizada

Con `npm run build` + `npm run preview` y Playwright (Chromium) sobre `dist/`:

- Desktop 1440×900 y móvil 390×844 (2x), en tema claro y oscuro; sin errores de consola, de
  página ni pedidos fallidos.
- Logo: caja 163×40 en header (h-9 → h-10 en lg), wordmark dentro del `viewBox` (termina en
  x≈207 de 220), fuente Space Grotesk aplicada.
- Campana: `ttl-bell-ring`, 0.6 s, 1 iteración, origen `28px 22.6px`; activa al montar, se
  limpia sola y se re-dispara en hover; con `reducedMotion: 'reduce'` no se activa.
- Tema: toggle → `.dark` + `localStorage`; persiste tras recargar; `colorScheme: 'dark'` sin
  preferencia guardada respeta al sistema.
- Pestañas: clic y teclado (ArrowRight mueve selección y foco; `aria-labelledby` del panel
  actualizado). Precios: mensual `$ 0 / $ 14.900 / $ 29.900`; anual `$ 0 / $ 11.920 / $ 23.920`.
- Header compacta al scrollear (`data-scrolled="true"`, `scale(0.968)`), menú móvil abre/cierra
  con Escape, diálogo legal abre y cierra con Escape.
- Sin overflow horizontal en 320, 390, 768, 1024, 1280 y 1920 px.
- Auditoría DOM: todas las imágenes con alt, dimensiones y carga correcta; sin IDs duplicados;
  sin controles sin nombre accesible.

## Notas para publicar

- Es un sitio estático: `dist/` se puede publicar en Vercel, Netlify, Cloudflare Pages o
  cualquier hosting estático. El `og:image` usa una ruta relativa (`/shots/punto-venta.png`):
  si se agrega un dominio definitivo, conviene pasarlo a URL absoluta y sumar `canonical`.
- Las capturas son de un comercio de demostración; si se actualizan, reemplazar los archivos
  en `public/shots/` manteniendo los nombres (y ajustar dimensiones en `site.ts` si cambian).
- `npm run dev` usa el puerto 5174 y `npm run preview` el 4174.
