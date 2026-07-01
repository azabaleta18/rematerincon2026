# Remate 2026 — Rincón de Francia

Micrositio web comercial y catálogo digital para el remate de toros de octubre 2026 de la cabaña Rincón de Francia (genética Hereford y Polled Hereford).

---

## Objetivo del proyecto

Construir un micrositio web orientado a compradores (mobile-first) que permita:
- Consultar la información del remate (fecha, lugar, modalidad).
- Navegar el catálogo digital de toros con tarjetas visuales.
- Ver fichas individuales por lote con datos técnicos, fotos y videos.
- Consultar directamente por WhatsApp mencionando el número de lote.
- Registrar interesados mediante un formulario de contacto.
- Compartir links y QR individuales por lote.

**No es** una web institucional completa ni una plataforma transaccional.

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router) |
| Estilos | Tailwind CSS v4 + inline styles |
| Tipografía | IBM Plex Sans / Serif / Mono (Google Fonts vía next/font) |
| Datos | TypeScript estático en `/data/lotes.ts` (sin base de datos en v1) |
| Formulario | HTML form nativo → Resend o EmailJS (pendiente integración real) |
| Imágenes | next/image con optimización automática |
| Videos | Embed de YouTube/Vimeo por lote (pendiente) |
| QR | `react-qr-code` generado client-side (pendiente) |
| Deploy | Vercel (tier gratuito suficiente para v1) |
| Dominio | Pendiente de definir |

---

## Estructura del proyecto (estado actual)

```
/
├── app/
│   ├── page.tsx          # SPA cliente — maneja toda la navegación por estado
│   ├── layout.tsx        # Root layout — fuentes IBM Plex, metadata
│   └── globals.css       # @theme tokens Tailwind v4, base styles
├── components/
│   ├── SiteHeader.tsx    # Topbar informativa + header sticky con nav
│   ├── HeroSection.tsx   # Hero principal con CTA
│   ├── InfoSection.tsx   # Grilla de datos del remate (fecha, lugar, etc.)
│   ├── DestacadosSection.tsx # Toros destacados
│   ├── CatalogoSection.tsx   # Grilla de lotes con filtros por tabs
│   ├── LoteCard.tsx      # Tarjeta individual de lote (en catálogo)
│   ├── LoteFicha.tsx     # Ficha completa del lote (vista detalle)
│   ├── ParticiparSection.tsx # Cómo participar + pasos + logística
│   ├── UbicacionSection.tsx  # Ubicación con placeholder de mapa
│   ├── ContactoSection.tsx   # Formulario de interesados
│   ├── HistoriaSection.tsx   # Texto de presentación de la cabaña
│   ├── SiteFooter.tsx    # Footer con datos y links
│   └── WhatsAppFloat.tsx # Botón flotante de WhatsApp
├── data/
│   └── lotes.ts          # 14 lotes de prueba con datos completos
├── public/
│   ├── fotos/            # Fotos por lote (organizadas por id) — pendiente
│   └── logos/            # Logo del remate y cabaña — pendiente
└── lib/
    ├── whatsapp.ts       # Helpers waLote(), waShare(), waGeneral, waCondiciones
    └── types.ts          # Tipos: Lote, EPD, View, Filter, etc.
```

---

## Arquitectura de navegación

La app es un **SPA de una sola página** (`app/page.tsx` como Client Component).  
La navegación entre vistas es por estado React, **no hay routing de Next.js** entre home y lotes.

```
view: 'home'  →  muestra todas las secciones apiladas verticalmente
view: 'lote'  →  muestra LoteFicha para el lote seleccionado (loteId)
```

Breakpoints manejados por JS (hook de resize en page.tsx):
- `isMobile`: `vw < 768` — layouts de columna única
- `isNarrow`: `vw < 980` — oculta nav links del header

---

## Sistema de diseño (tokens reales del diseño)

### Paleta de colores (valores definitivos del handoff)

```css
--rdf-green:        #21392A   /* Verde oscuro principal */
--rdf-green-hover:  #2C4A38   /* Hover de botones verdes */
--rdf-cream:        #EFE9DC   /* Fondo principal */
--rdf-cream-card:   #FBF9F3   /* Fondo de tarjetas */
--rdf-cream-sec:    #E8E1D1   /* Fondo secciones alternas */
--rdf-brown:        #6E4A2B   /* Marrón — labels y acentos */
--rdf-border:       #C3BBA8   /* Borde principal */
--rdf-border-light: #D8D1C1   /* Borde claro */
--rdf-border-xlight:#E2DAC9   /* Borde muy claro (rows) */
--rdf-text:         #23211B   /* Texto principal */
--rdf-body:         #4A463C   /* Texto párrafos */
--rdf-muted:        #6E695C   /* Texto secundario */
--rdf-label:        #9A9384   /* Labels apagados */
--rdf-wa:           #8FBF7F   /* Dot verde de WhatsApp */
```

### Tipografía

| Rol | Fuente | Pesos usados |
|---|---|---|
| Títulos, headings | IBM Plex Serif | 400, 600, 700 |
| Cuerpo, UI, labels | IBM Plex Sans | 400, 500, 600, 700 |
| EPDs, monospaced | IBM Plex Mono | 500, 600 |

Las fuentes se cargan vía `next/font/google` en `layout.tsx` y se exponen como variables CSS:
`--font-ibm-sans`, `--font-ibm-serif`, `--font-ibm-mono`

---

## WhatsApp — contacto

Número: `+598 98 352 367` → `59898352367`

| Helper | Uso |
|---|---|
| `waGeneral` | Botón general en header y footer |
| `waCondiciones` | Botón "Ver condiciones" en sección participar |
| `waLote(lote, rp)` | Botón por lote en tarjeta y ficha |
| `waShare(lote, raza, rp)` | Botón "Compartir" en ficha |

---

## Datos de ejemplo (14 lotes en `data/lotes.ts`)

Todos los lotes tienen: `id`, `lote`, `rp`, `raza`, `padre`, `madre`, `abuelo`, `nacido`,
`pn`/`pd`/`pa` (pesos), `pig` (pigmentación), `destacadoLabel?`, `highlights[]`,
`tags[]`, `epd[]`, `obs`, `rec`.

**Tags para filtros:** `destacados`, `vaquillonas`, `bajopeso`, `desarrollo`  
**Razas:** `Hereford`, `Polled Hereford`

---

## Funcionalidades implementadas (v1)

- [x] SPA con navegación por estado (home / ficha de lote)
- [x] Header sticky con topbar informativa
- [x] Hero con CTA al catálogo y WhatsApp
- [x] Grilla de datos del remate
- [x] Sección de toros destacados
- [x] Catálogo con filtros por tabs (7 filtros)
- [x] Tarjeta de lote con favoritos (localStorage)
- [x] Ficha individual con EPDs, genealogía, observaciones
- [x] Botón WhatsApp por lote con mensaje prearmado
- [x] Botón compartir por lote
- [x] QR placeholder (implementación pendiente)
- [x] Sección "Cómo participar" con pasos
- [x] Sección de ubicación con placeholder de mapa
- [x] Formulario de interesados (lógica de UI, envío pendiente)
- [x] Sección historia de la cabaña
- [x] Footer completo
- [x] Botón flotante de WhatsApp
- [x] Diseño responsive (mobile/desktop) vía JS

## Pendiente para completar v1

- [ ] Fotos reales de los toros en `/public/fotos/{id}/`
- [ ] Logo de la cabaña en `/public/logos/`
- [ ] Integración de envío del formulario (Resend o EmailJS)
- [ ] QR real por lote (`react-qr-code`)
- [ ] Embed de video por lote
- [ ] SEO: og:image por lote
- [ ] Dominio y deploy en Vercel

## Funcionalidades v2+

- Comparador de toros
- Panel admin para carga de datos
- Vercel Analytics por lote
- Descarga del catálogo en PDF
- Integración con n8n para automatización de consultas

---

## Fuera de alcance (v1)

- Web institucional completa de Rincón de Francia
- App móvil nativa
- Sistema de pagos o login
- Chatbot automático
- Gestión sanitaria o interna del campo
- Base de datos en servidor

---

## Comandos de desarrollo

```bash
npm run dev       # Servidor local en http://localhost:3000
npm run build     # Build de producción
npm run lint      # ESLint
```

---

## Datos reales pendientes de confirmar

- Hora definitiva del remate (hoy: a confirmar)
- Modalidad (presencial / online / ambas)
- Escritorio o rematador
- Lista real de lotes con datos técnicos
- Fotos y videos de los toros
- Logo oficial del remate o cabaña
- Dominio web definitivo

En la etapa de prototipo se usan **14 lotes ficticios** en `data/lotes.ts`.

---

## Convenciones de código

- Componentes en PascalCase, archivos en PascalCase.tsx
- Funciones utilitarias en camelCase, archivos en camelCase.ts
- No usar `any` en TypeScript — tipar siempre con los tipos de `lib/types.ts`
- Fotos de lotes en `/public/fotos/{lote.id}/`
- Sin comentarios obvios; comentar solo invariantes no evidentes
- No abstraer hasta que haya 3+ repeticiones reales
- Estilos via inline style objects (para fidelidad al diseño) + Tailwind utilities para clases auxiliares (`photo-placeholder`, etc.)
