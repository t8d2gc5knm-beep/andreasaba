# BRIEF TECNICO CLAUDE CODE v2 — architettosaba.it

**Variante:** Industrial-Chic Editorial / Warm Tones
**Cliente:** Andrea Saba Architetto — Sassari
**Agenzia:** BD Media (bdtr Srl)
**Data brief:** 23 giugno 2026
**Stack target:** Astro 5 + Tailwind 4 + TypeScript + GSAP + Lenis
**Hosting:** Vercel
**Deliverable:** sito statico SSG, design system industrial-chic, focus landing page

---

## INDICE

1. Direzione visiva
2. Stack tecnologico
3. Struttura file/cartelle
4. Design tokens (industrial-chic warm)
5. Landing page — sezioni dettagliate
6. Altre pagine — sintesi
7. Componenti speciali (warm industrial)
8. Mapping contenuti
9. Miglioramenti rispetto all'originale
10. Decisioni da confermare

---

## 1. DIREZIONE VISIVA

### Concept

**Industrial-Chic Editorial** con palette warm neutral. Estetica progettata per posizionare lo studio Saba al livello degli studi di architettura editorial-led internazionali (Vincent Van Duysen, John Pawson, David Chipperfield) mantenendo identità mediterranea attraverso tonalità terra calda invece di accent freddi.

Tre tensioni che definiscono il design system:

1. **Precisione tecnica** (griglia 12 colonne sempre visibile, label monospaced uppercase, status indicators "live") **vs eleganza editoriale** (Playfair italic, hero massicci, stroke text)
2. **Spazi rigorosi** (border sharp 1px, no border-radius eccetto CTA) **vs tattilità** (noise overlay 4% costante, immagini grayscale con accent terra)
3. **Statico denso** (testo grande, blocchi pieni) **vs interazione fluida** (clip-path reveals, cubic-bezier high-inertia, marquee continui)

### Cosa NON è

- Non è minimalismo bianco anonimo
- Non è warm cottage cozy
- Non è template generico Helix-style (sito attuale)
- Non è blu elettrico digital-first (prompt originale industrial chic)

### Cosa È

Studio di architettura **sardo contemporaneo editoriale**: caldo come la pietra mediterranea, preciso come un disegno tecnico, magnetico come una rivista di settore.

---

## 2. STACK TECNOLOGICO

```yaml
framework: Astro 5
language: TypeScript (strict mode)
styling: Tailwind CSS v4
package_manager: pnpm
node_version: ">=20.11.0"
hosting: Vercel

# Librerie operative
content:
  - astro:content
  - @astrojs/sitemap

motion:
  - gsap@^3.12 (clip-path reveals, parallax)
  - lenis@^1.1 (smooth scroll high-inertia)
  - @gsap/scrolltrigger

ui:
  - photoswipe@^5 (gallery)
  - astro-icon (icone SVG inline)
  - astro-seo

fonts:
  - "@fontsource-variable/inter"
  - "@fontsource/playfair-display/400-italic.css"

forms:
  - Formspree o Web3Forms
  - zod

images:
  - astro:assets (Sharp, WebP + AVIF)

analytics:
  - Vercel Web Analytics
```

---

## 3. STRUTTURA FILE / CARTELLE

```
architetto-saba/
├── public/
│   ├── favicon.svg
│   ├── noise.svg                    # fractal noise overlay
│   └── robots.txt
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── projects/[14 slug]/
│   │   │   ├── blog/
│   │   │   ├── team/
│   │   │   ├── andrea-saba.jpg
│   │   │   └── og/
│   │   └── icons/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro                # sticky 80px backdrop-blur
│   │   │   ├── Footer.astro                # massive dark + marquee bg
│   │   │   ├── GridOverlay.astro           # 12-col background lines
│   │   │   ├── NoiseOverlay.astro          # fractal SVG 4% opacity
│   │   │   ├── MobileMenu.astro
│   │   │   └── BaseLayout.astro
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.astro                # rounded-full primary
│   │   │   ├── ButtonBlock.astro           # rectangular block large
│   │   │   ├── Label.astro                 # 10px uppercase tracking
│   │   │   ├── StrokeText.astro            # outline text effect
│   │   │   ├── StatusPulse.astro           # live indicator
│   │   │   ├── Eyebrow.astro
│   │   │   ├── Container.astro
│   │   │   ├── Section.astro
│   │   │   └── Reveal.astro                # scroll reveal wrapper
│   │   │
│   │   ├── home/
│   │   │   ├── SplitHero.astro             # 7+5 cols split
│   │   │   ├── HeroStatusCard.astro        # glassmorphism overlay
│   │   │   ├── Marquee.astro               # full-width ticker
│   │   │   ├── ProjectListInteractive.astro # clip-path reveal rows
│   │   │   ├── PhilosophicalParallax.astro # valori studio
│   │   │   ├── TechnicalJournal.astro      # blog snippet
│   │   │   └── FooterMassive.astro
│   │   │
│   │   ├── project/
│   │   │   ├── ProjectCard.astro
│   │   │   ├── ProjectHero.astro
│   │   │   ├── ProjectGallery.astro
│   │   │   ├── ProjectMeta.astro
│   │   │   └── ProjectNav.astro
│   │   │
│   │   ├── blog/
│   │   │   ├── BlogCard.astro
│   │   │   ├── BlogHero.astro
│   │   │   ├── JournalRow.astro            # row stile technical journal
│   │   │   └── RelatedPosts.astro
│   │   │
│   │   ├── forms/
│   │   │   ├── ContactForm.astro
│   │   │   ├── FormField.astro
│   │   │   └── GdprConsent.astro
│   │   │
│   │   ├── floating/
│   │   │   ├── WhatsAppFAB.astro
│   │   │   └── CursorView.astro            # 'View' circle che segue cursore
│   │   │
│   │   └── seo/
│   │       ├── SEO.astro
│   │       └── JsonLd*.astro
│   │
│   ├── content/ [14 progetti + 9 blog + 5 team]
│   ├── data/ [site.ts, nav.ts, services.ts, values.ts, areas.ts]
│   ├── lib/ [utils.ts, seo.ts, motion.ts]
│   ├── pages/
│   │   ├── index.astro
│   │   ├── profilo.astro
│   │   ├── studio.astro
│   │   ├── servizi.astro
│   │   ├── contatti.astro
│   │   ├── progetti/{index,[slug]}.astro
│   │   ├── blog/{index,[slug]}.astro
│   │   └── 404.astro
│   │
│   └── styles/
│       ├── global.css        # @import tailwindcss + @theme
│       ├── fonts.css
│       └── motion.css        # easing custom, keyframes
│
├── astro.config.mjs
├── tsconfig.json
├── package.json
└── vercel.json
```

---

## 4. DESIGN TOKENS — Industrial-Chic Warm

### 4.1 Palette colori

```css
/* src/styles/global.css */
@import "tailwindcss";

@theme {
  /* ── PALETTE WARM (sostituisce il warm gray industriale del prompt) ── */
  
  /* Base — warm neutrals */
  --color-bg: #F7F5F0;              /* warm off-white principale */
  --color-bg-alt: #EFEBE2;          /* warm cream — sezioni alternate, marquee bg */
  --color-bg-dark: #18160F;         /* warm black — footer */
  --color-bg-darker: #0F0E0C;       /* warmer black profondo */
  
  /* Foreground */
  --color-fg: #1A1814;              /* warm near-black — corrisponde a #18181B del prompt */
  --color-fg-muted: #6B6760;        /* warm grey — corrisponde a Zinc-500 */
  --color-fg-subtle: #A8A39A;       /* warm light grey */
  --color-fg-inverse: #F7F5F0;
  
  /* Accent — terra di Siena scura (sostituisce #0066FF electric blue) */
  --color-accent: #9E7C5C;          /* terra scura — accent primary */
  --color-accent-hover: #876649;
  --color-accent-soft: #E8DDD0;     /* terra chiarissima — hint backgrounds */
  --color-accent-deep: #6A4F38;
  
  /* Borders — sostituisce Zinc-300 */
  --color-border: #D8D2C5;          /* warm border 1px standard */
  --color-border-strong: #A8A39A;
  --color-border-faint: rgb(26 24 20 / 0.1);  /* per grid overlay lines */
  
  /* Status */
  --color-success: #4A7C59;         /* mantengo verde per status pulse */
  --color-success-pulse: rgb(74 124 89 / 0.4);
  --color-error: #B14545;
  
  /* Glassmorphism (hero status card) */
  --color-glass-bg: rgb(247 245 240 / 0.7);
  --color-glass-border: rgb(26 24 20 / 0.08);
}
```

**Mapping prompt originale → palette Saba:**

| Prompt originale | Sostituzione Saba | Uso |
|---|---|---|
| `#EBEBE8` (warm gray bg) | `#F7F5F0` (warm off-white) | background principale |
| `#18181B` (zinc-900) | `#1A1814` (warm near-black) | foreground, footer bg |
| `#0066FF` (electric blue) | `#9E7C5C` (terra di Siena) | accent CTA, star icons marquee, mix-blend project images |
| `#D4D4D8` (zinc-300) | `#D8D2C5` (warm border) | 1px borders |
| `#F4F4F5` (zinc-100) | `#EFEBE2` (warm cream) | marquee bg, sezioni alternate |
| `#22C55E` (green-500) | `#4A7C59` (warm green) | status pulse |

### 4.2 Tipografia

```css
@theme {
  /* ── FONT FAMILIES ─────────────────────────────────── */
  --font-display: "Playfair Display", Georgia, serif;
  --font-body: "Inter Variable", "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Courier New", monospace;
  
  /* ── WEIGHTS ───────────────────────────────────────── */
  --font-weight-regular: 400;
  --font-weight-bold: 700;
  --font-weight-black: 900;
  
  /* ── SCALA TIPOGRAFICA INDUSTRIAL-CHIC ─────────────── */
  /* Heading massicci 8xl-10xl per hero */
  
  --text-2xs: 0.625rem;             /* 10px — labels uppercase */
  --text-xs: 0.75rem;               /* 12px — meta */
  --text-sm: 0.875rem;              /* 14px */
  --text-base: 1rem;                /* 16px — body */
  --text-lg: 1.125rem;              /* 18px — lead */
  --text-xl: 1.25rem;               /* 20px */
  --text-2xl: 1.5rem;               /* 24px */
  --text-3xl: 1.875rem;             /* 30px */
  --text-4xl: 2.25rem;              /* 36px — large CTA, journal links */
  --text-5xl: 3rem;                 /* 48px */
  --text-6xl: 3.75rem;              /* 60px */
  --text-7xl: 4.5rem;               /* 72px — marquee scrolling */
  --text-8xl: 6rem;                 /* 96px */
  --text-9xl: 8rem;                 /* 128px — hero massicci */
  --text-10xl: 10rem;               /* 160px — hero massimi */
  
  /* Fluid hero (mobile-first) */
  --text-hero-mobile: clamp(3.5rem, 12vw, 6rem);    /* 56→96px */
  --text-hero-desktop: clamp(5rem, 10vw, 10rem);    /* 80→160px */
  
  /* ── LINE HEIGHTS ──────────────────────────────────── */
  --leading-none: 1;                /* hero massicci */
  --leading-tight: 1.05;
  --leading-snug: 1.2;
  --leading-normal: 1.5;
  --leading-relaxed: 1.65;
  
  /* ── LETTER SPACING (CRITICO per industrial-chic) ──── */
  --tracking-display: -0.05em;      /* hero massicci, tighter */
  --tracking-tight: -0.02em;
  --tracking-normal: 0;
  --tracking-wide: 0.04em;
  --tracking-wider: 0.2em;          /* labels uppercase */
  --tracking-widest: 0.3em;         /* labels piccole, nav, CTA */
}
```

**Font loading (self-hosted):**

```css
/* src/styles/fonts.css */
@import "@fontsource-variable/inter";
@import "@fontsource/playfair-display/400-italic.css";
@import "@fontsource/jetbrains-mono/400.css";
```

**Uso tipografico per ruolo (riadeguato industrial-chic):**

| Ruolo | Font | Weight | Size | Tracking | Note |
|---|---|---|---|---|---|
| Hero H1 (3 righe) | Inter | 900 + Playfair Italic 400 | hero-desktop | display (-0.05em) | Mix stroke-text + serif italic |
| Section H2 massive | Inter | 900 | 7xl-8xl | tighter | A volte stroke-text |
| Card H3 progetti | Inter | 700 | 4xl-5xl | tight | |
| Marquee text | Inter Black + Playfair Italic | 900/400 | 7xl | tight | Alternato stroke/solid/italic |
| Journal blog link | Inter | 400 → italic on hover | 4xl | tight | Hover: shift to Playfair italic |
| Label / Eyebrow | Inter | 700 uppercase | 2xs (10px) | widest (0.3em) | OVUNQUE per UI tecniche |
| Nav links | Inter | 700 uppercase | 2xs (10px) | wider (0.2em) | |
| Body | Inter | 400 | base | normal | |
| Body large lead | Inter | 400 | lg-xl | normal | |
| Mono readout | JetBrains Mono | 400 | 2xs (10px) | wider | "REF: 2025-08-A" stile tecnico |
| Quote / pull-quote | Playfair Display Italic | 400 | 3xl-5xl | tight | Sezione filosofica |
| Button rounded CTA | Inter | 700 uppercase | 2xs (10px) | widest | Pill shape |
| Button block large | Inter | 900 | xl-2xl | tight | Hero "START" |
| Footer contact link | Inter | 700 | 4xl | normal | Bottom-border on hover |
| Footer background marquee | Inter | 900 | 20vw | display | 0.1 opacity, gigante |

### 4.3 Spacing & layout

```css
@theme {
  /* Spacing scale (4px base) */
  --spacing-0: 0;
  --spacing-1: 0.25rem;    --spacing-2: 0.5rem;
  --spacing-3: 0.75rem;    --spacing-4: 1rem;
  --spacing-5: 1.25rem;    --spacing-6: 1.5rem;
  --spacing-8: 2rem;       --spacing-10: 2.5rem;
  --spacing-12: 3rem;      --spacing-16: 4rem;
  --spacing-20: 5rem;      --spacing-24: 6rem;
  --spacing-32: 8rem;      --spacing-40: 10rem;
  --spacing-48: 12rem;     --spacing-64: 16rem;
  
  /* Container — strict 1600px max come da spec industrial */
  --container-max: 1600px;          /* CRITICO: grid 12-col allineato */
  --container-content: 1280px;       /* contenuti standard */
  --container-prose: 65ch;           /* blog reading */
  
  /* Section heights */
  --section-py-sm: 5rem;             /* 80px */
  --section-py-md: 8rem;             /* 128px */
  --section-py-lg: 12rem;            /* 192px */
  
  /* Component heights specifici */
  --header-h: 80px;                  /* sticky header */
  --marquee-h: 120px;                /* ticker ribbon */
  --project-row-h: 300px;            /* project list row */
  --footer-padding: 8rem;
}
```

**Breakpoints (Tailwind 4 defaults):**

```ts
sm: '640px'    // mobile large
md: '768px'    // tablet
lg: '1024px'   // desktop small
xl: '1280px'   // desktop
'2xl': '1440px' // desktop large
```

### 4.4 Grid system (CRITICO)

12-colonne rigida visibile come overlay di sfondo:

```astro
---
// src/components/layout/GridOverlay.astro
---
<div 
  class="pointer-events-none fixed inset-0 z-0 mx-auto"
  style="max-width: 1600px;"
  aria-hidden="true"
>
  <div class="relative h-full w-full">
    {Array.from({ length: 13 }).map(() => (
      <div 
        class="absolute top-0 h-full w-px" 
        style="background: rgb(26 24 20 / 0.06);"
      />
    ))}
  </div>
</div>

<style>
  /* 12 vertical lines evenly distributed */
  div > div > div:nth-child(1)  { left: 0%; }
  div > div > div:nth-child(2)  { left: 8.333%; }
  div > div > div:nth-child(3)  { left: 16.667%; }
  /* ... */
  div > div > div:nth-child(13) { left: 100%; }
</style>
```

**Specifiche:**
- Linee 1px verticali in `rgb(26 24 20 / 0.06)` (warm black 6% opacity — più sottile del 10% originale, dato sfondo cream warm)
- Position fixed, z-index 0, pointer-events none
- Max-width 1600px centered
- Persistono dietro tutti i contenuti
- Disabilitate su mobile (sotto md breakpoint) per non disturbare

### 4.5 Noise overlay (CRITICO)

```astro
---
// src/components/layout/NoiseOverlay.astro
---
<div 
  class="pointer-events-none fixed inset-0 z-[1] mix-blend-multiply"
  style="opacity: 0.04;"
  aria-hidden="true"
>
  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <filter id="noise">
      <feTurbulence 
        type="fractalNoise" 
        baseFrequency="0.85" 
        numOctaves="3" 
        seed="5"
        stitchTiles="stitch"
      />
      <feColorMatrix type="matrix" values="
        0 0 0 0 0.10
        0 0 0 0 0.09
        0 0 0 0 0.08
        0 0 0 0.5 0"
      />
    </filter>
    <rect width="100%" height="100%" filter="url(#noise)" />
  </svg>
</div>
```

**Specifiche:**
- Fractal noise SVG @ 4% opacity
- Mix-blend-multiply per integrarsi con palette warm
- Fixed position, z-index 1 (sopra grid, sotto contenuti)
- ColorMatrix tarato su warm tones (#1A1814 base)
- Tactile/analog feel su digitale

### 4.6 Border radius

```css
@theme {
  --radius-none: 0;          /* DEFAULT — tutto rettangolare */
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-full: 9999px;     /* solo CTA pill + status badge */
}
```

**Regola:** zero border-radius eccetto:
- `Button rounded-full` (nav CTA "Contattaci")
- Status pulse circle 6px
- Avatar team membri

### 4.7 Motion

```css
@theme {
  /* Easing — CRITICO industrial-chic high-inertia */
  --ease-industrial: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-quart: cubic-bezier(0.165, 0.84, 0.44, 1);
  --ease-in-out-quart: cubic-bezier(0.77, 0, 0.175, 1);
  
  /* Durations */
  --duration-fast: 200ms;
  --duration-base: 400ms;
  --duration-slow: 600ms;     /* clip-path reveal */
  --duration-slower: 900ms;   /* parallax scroll */
  --duration-marquee: 30s;    /* marquee ticker */
}
```

**Tutte le transizioni** usano `--ease-industrial` di default. È la firma motion del design system.

### 4.8 Shadows (minime)

```css
@theme {
  --shadow-sm: 0 1px 2px 0 rgb(26 24 20 / 0.04);
  --shadow-md: 0 4px 12px -2px rgb(26 24 20 / 0.06);
  --shadow-lg: 0 12px 32px -8px rgb(26 24 20 / 0.10);
  --shadow-glass: 0 8px 32px rgb(26 24 20 / 0.08);
}
```

**Uso:** parsimonioso. L'industrial-chic preferisce border 1px a shadow. Shadow solo su:
- Hero status card (glass effect)
- WhatsApp FAB
- Cursor "View" floating

---

## 5. LANDING PAGE — sezioni dettagliate

> Layout omepage = full implementation industrial-chic. Le altre pagine ereditano il design system ma con varianti più "calme".

### 5.1 Sticky Header

**Specifiche:**
- Height: **80px** fisso
- Background: `rgb(247 245 240 / 0.8)` + `backdrop-filter: blur(10px)`
- Border-bottom: `1px solid var(--color-border)`
- Z-index: 50
- Layout grid 3 colonne:
  - **Left** (sticky): nav links uppercase 10px tracking-widest
  - **Center** (absolute centered): logo testuale `Andrea` (Playfair Italic 400) + `SABA` (Inter Black 900) — gap 4px
  - **Right** (sticky): CTA `rounded-full` border 1px, 10px caps "PARLIAMONE →"

**Nav links:**
```
STUDIO  |  PROGETTI  |  JOURNAL  |  CONTATTI
```

(Comprimo da 7 voci a 4 per pulizia. Profilo/Servizi/Studio confluiscono nella sezione `/studio`, "Blog" diventa "Journal" come da spec industrial.)

**Componente:** `Header.astro`

```astro
<header class="sticky top-0 z-50 h-20 backdrop-blur-md border-b border-[--color-border] bg-[rgb(247_245_240_/_0.8)]">
  <div class="container-max h-full grid grid-cols-3 items-center px-6">
    <!-- Left nav -->
    <nav class="flex items-center gap-8 text-2xs uppercase tracking-widest font-bold">
      <a href="/studio">Studio</a>
      <a href="/progetti">Progetti</a>
      <a href="/blog">Journal</a>
    </nav>
    
    <!-- Center logo -->
    <a href="/" class="justify-self-center flex items-baseline gap-1">
      <span class="font-display italic text-2xl">Andrea</span>
      <span class="font-body font-black text-2xl tracking-tight">SABA</span>
    </a>
    
    <!-- Right CTA -->
    <a href="/contatti" class="justify-self-end inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[--color-fg] text-2xs uppercase tracking-widest font-bold hover:bg-[--color-fg] hover:text-[--color-fg-inverse] transition-colors duration-[--duration-base] ease-[--ease-industrial]">
      Parliamone <span class="text-base">→</span>
    </a>
  </div>
</header>
```

### 5.2 Split Hero (CRITICO)

**Specifiche layout:**
- Grid 12 colonne strict, gap allineato a `--container-max`
- Altezza: `calc(100vh - 80px)` (full viewport meno header)
- Padding interno container

**Colonna sinistra (7 colonne):**

Vertical stack composto da:

1. **Status indicator** (top): pulse verde 6px + label `[Inter Black 10px caps tracking-widest]`
   ```
   ●  DISPONIBILE PER NUOVI PROGETTI · 2026
   ```

2. **Heading massiccio 3 righe** (mix stroke + solid + italic):
   ```
   PROGETTI                    ← Inter Black 900, solid #1A1814
   che diventano               ← Playfair Display Italic 400, color terra #9E7C5C
   CASE.                       ← Inter Black 900, stroke-text (outline)
   ```
   - Size: `var(--text-hero-desktop)` (clamp 80→160px)
   - Tracking: -0.05em
   - Line-height: 1 (none)

3. **Readout label mono**:
   ```
   [STUDIO DI ARCHITETTURA]    [SASSARI · IT]    [EST. 2012]
   ```
   - JetBrains Mono, 10px uppercase tracking-wider
   - Allineato in riga separata da pipe `·`

4. **Lead description**:
   ```
   Servizio chiavi in mano per chi vuole progettare,
   costruire o ristrutturare casa nel Nord Sardegna.
   Dal sopralluogo gratuito alla consegna delle chiavi.
   ```
   - Inter 400, text-lg, leading-relaxed
   - Max-width 55ch

5. **Block CTA large rectangular** (firma industrial-chic):
   ```
   ┌──────────────────────────────────┐
   │  INIZIA UN PROGETTO         ↗   │
   └──────────────────────────────────┘
   ```
   - 1px border `--color-fg`, NO border-radius
   - Padding: 28px 36px
   - Inter Black 900, 20px uppercase tracking-wide
   - Freccia SVG icon che `rotate(45deg)` on hover
   - Hover: bg fill `--color-fg`, text inverse, freccia rotate

**Colonna destra (5 colonne):**

1. **Image full-height grayscale** dell'immobile (un progetto in evidenza — es. Casa KY o B&B Il Verdone)
   - Filter: `grayscale(1)`
   - 20px internal frame (margine bianco interno alla cornice)
   - Possibile mix-blend-multiply con `rgb(158 124 92 / 0.1)` per warm tint

2. **Glassmorphism UI card overlay** (positioned absolute bottom-left dell'immagine):
   - Background: `rgb(247 245 240 / 0.7)` + `backdrop-blur(20px)`
   - Border: 1px solid `rgb(26 24 20 / 0.08)`
   - Padding: 24px
   - Contenuto:
     ```
     ▌ SYSTEM STATUS
     
     PROGETTI ATTIVI       ████████░░  04
     CITTÀ COPERTE         ██████████  08
     CONSEGNATI 2025       ████████░░  03
     
     REF: SARDA-2026-Q2
     ```
   - Tutte le label in JetBrains Mono 10px tracking-wider
   - Bar fill colore terra `--color-accent`

**Background hero:**
- `--color-bg` (warm off-white)
- Grid overlay 12-col visibile sotto

### 5.3 Marquee Ticker

**Specifiche:**
- Width: full-bleed (100vw, esce dal container)
- Height: **120px** fisso
- Background: `--color-bg-alt` (#EFEBE2 warm cream)
- Border-top + border-bottom: 1px `--color-border`

**Content** (loop infinito):

```
SASSARI ★ ALGHERO ★ CASTELSARDO ★ SORSO ★ PORTO TORRES ★ STINTINO ★ OLBIA ★ TEMPIO PAUSANIA ★ NORD SARDEGNA ★
```

- Font: alternato:
  - Città nomi: **Inter Black 900** text-7xl
  - Le città intermedie: **stroke-text** (outline) text-7xl
  - Star icons: SVG 24px color `--color-accent` (terra #9E7C5C, sostituisce electric blue)
  - Variante random: una città su tre in **Playfair Display Italic 400** text-7xl (es. *Alghero* in italic)
- Tracking: -0.02em
- Animazione: scroll orizzontale continuo, 30s loop, `linear`

**Componente** `Marquee.astro`:

```astro
<div class="w-screen h-[120px] bg-[--color-bg-alt] border-y border-[--color-border] overflow-hidden relative">
  <div class="absolute inset-0 flex items-center whitespace-nowrap will-change-transform" style="animation: marquee 30s linear infinite;">
    <!-- Repeat 2x per loop seamless -->
    {Array.from({ length: 2 }).map(() => (
      <div class="flex items-center gap-12 px-6">
        <span class="text-7xl font-black tracking-tight">SASSARI</span>
        <Star />
        <span class="text-7xl font-black stroke-text">ALGHERO</span>
        <Star />
        <span class="text-7xl font-display italic">Castelsardo</span>
        <Star />
        <!-- ... -->
      </div>
    ))}
  </div>
</div>

<style>
  @keyframes marquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  
  .stroke-text {
    -webkit-text-stroke: 1px var(--color-fg);
    color: transparent;
  }
</style>
```

### 5.4 Interactive Project List (CRITICO)

**Specifiche:**

Lista verticale di **6 progetti highlight** (selezionati tra i 14, ordinati per anno desc).

Ogni row:
- Height: **300px** fisso
- Border-bottom: 1px `--color-border`
- Display: flex, align-center
- Padding: 0 48px
- Cursor: pointer

**Contenuto row (default state):**

Layout split:
- **Left** (60%):
  - **Numero indice** in mono: `01 — 04 — etc.` (text-sm tracking-widest)
  - **H3 titolo progetto** Inter Bold 700 text-5xl tracking-tight
  - **Sotto-meta**: `SASSARI · 2025 · RISTRUTTURAZIONE` (Inter Black 10px uppercase tracking-widest)
- **Right** (40%):
  - Spazio riservato per image reveal (default vuoto)

**Hover state:**

1. **Testo titolo**: shift da Inter Bold a **Playfair Display Italic** (con transizione font-family + font-style)
2. **Image reveal da destra**:
   - Image inizialmente nascosta con `clip-path: inset(0 0 0 100%)`
   - On hover: `clip-path: inset(0 0 0 0)` con transition 600ms ease-industrial
   - Image grayscale + overlay accent terra a `mix-blend-multiply` 20% opacity
3. **"View" circle floating**:
   - 80×80px circle bg `--color-accent`, text `--color-fg-inverse`
   - Position: segue cursore con leggera inerzia (oppure appare top-right fisso)
   - Contenuto: arrow SVG ↗
   - Z-index alto, pointer-events none

**Implementazione clip-path:**

```astro
---
// src/components/home/ProjectListInteractive.astro
import projects from "../../data/projects-highlight";
---

<section class="border-t border-[--color-border]">
  {projects.map((project, i) => (
    <article 
      class="group relative h-[300px] flex items-center px-12 border-b border-[--color-border] cursor-pointer overflow-hidden"
    >
      <!-- Left content -->
      <div class="relative z-10 flex-1">
        <span class="font-mono text-sm tracking-widest text-[--color-fg-muted]">
          {String(i + 1).padStart(2, '0')} —
        </span>
        <h3 class="text-5xl mt-2 font-bold tracking-tight transition-all duration-[--duration-base] ease-[--ease-industrial] group-hover:font-display group-hover:italic group-hover:font-normal">
          {project.title}
        </h3>
        <p class="mt-3 text-2xs uppercase tracking-widest font-bold text-[--color-fg-muted]">
          {project.city} · {project.year} · {project.type}
        </p>
      </div>
      
      <!-- Right image reveal -->
      <div 
        class="absolute right-0 top-0 h-full w-[40%] bg-cover bg-center"
        style={`
          background-image: url(${project.cover});
          filter: grayscale(1);
          clip-path: inset(0 0 0 100%);
          transition: clip-path 600ms cubic-bezier(0.16, 1, 0.3, 1);
        `}
        data-image-reveal
      />
      
      <!-- Accent overlay on image -->
      <div 
        class="absolute right-0 top-0 h-full w-[40%] pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-[--duration-base]"
        style="background: var(--color-accent); mix-blend-mode: multiply;"
      />
    </article>
  ))}
</section>

<style>
  .group:hover [data-image-reveal] {
    clip-path: inset(0 0 0 0);
  }
</style>
```

**CTA finale sotto la lista:**
```
ESPLORA TUTTI I PROGETTI →    [14 PROGETTI · 2018-2025]
```
- Block CTA full-width altezza 100px

### 5.5 Philosophical Parallax — Valori

Sezione full-bleed che sostituisce il "Philosophical Parallax" del prompt. Mappato sui 4 valori dello studio.

**Specifiche:**
- Background: `--color-bg-dark` (#18160F warm black)
- Color: `--color-fg-inverse`
- Height: `min-h-screen`
- Padding vertical: 192px
- Parallax: testo background gigantesco scrolla lento, contenuto foreground scrolla normale

**Layout:**

1. **Eyebrow centered**:
   ```
   ──── LA NOSTRA FILOSOFIA · 04 PRINCIPI ────
   ```
   - 10px uppercase tracking-widest

2. **Background massive text** (parallax slow, 0.2 opacity):
   ```
   ENTUSIASMO    INTEGRITÀ
   PARTECIPAZIONE   TRASPARENZA
   ```
   - Inter Black 900, text-10xl (160px)
   - Color: `--color-fg-inverse`
   - Opacity: 0.08
   - Position absolute, parallax via GSAP ScrollTrigger
   - Direzione: muove +30% del scroll

3. **Foreground content** (scrolla normale):

   Manifesto centrato max-width 90ch:
   ```
   Crediamo che le case migliori
   nascano da relazioni autentiche.
   ```
   - Playfair Display Italic 400
   - Text-6xl-7xl
   - Tracking: tight
   - Color: `--color-fg-inverse`

   Sotto, grid 2x2 (desktop) / 1 col (mobile) con i 4 valori:

   ```
   ┌────────────────────┬────────────────────┐
   │ 01                 │ 02                 │
   │ PARTECIPAZIONE     │ INTEGRITÀ          │
   │ Body text...       │ Body text...       │
   ├────────────────────┼────────────────────┤
   │ 03                 │ 04                 │
   │ TRASPARENZA        │ ENTUSIASMO         │
   │ Body text...       │ Body text...       │
   └────────────────────┴────────────────────┘
   ```
   - 1px border in `rgb(247 245 240 / 0.15)` (warm white at low opacity)
   - Numero grande in stroke-text (outline warm white)
   - Titolo Inter Black uppercase 2xl tracking-wide
   - Body 100 parole max per ognuno (asciugare drasticamente da originale)

### 5.6 Technical Journal — Blog snippet

**Specifiche:**
- Background: `--color-bg` (warm off-white, torna chiaro)
- Padding: section-py-lg

**Header sezione:**
```
TECHNICAL JOURNAL                     [09 ARTICOLI]
Una raccolta di approfondimenti tecnici
su acquisto, ristrutturazione e progettazione.
```
- Label 10px tracking-widest left + counter right
- Heading Inter 700 text-5xl
- Body Inter 400 text-lg

**Layout articoli:**

Lista verticale stile journal (non grid card classico). 3 articoli highlight:

```
01 / 09     [05.2026]                          EDILIZIA · NORMATIVA
            ─────────────────────────────────────────────────────
            Edilizia libera e non:                              →
            cosa si può fare davvero senza pratica edilizia?
            ─────────────────────────────────────────────────────

02 / 09     [10.2025]                       INTERIOR · DESIGN
            ─────────────────────────────────────────────────────
            Come valorizzare i soffitti alti                    →
            ─────────────────────────────────────────────────────

03 / 09     [10.2025]                          ACQUISTO · GUIDA
            ─────────────────────────────────────────────────────
            La prima cosa da fare                                →
            quando vuoi acquistare un immobile
            ─────────────────────────────────────────────────────
```

Ogni row:
- 1px border-bottom `--color-border`
- Padding: 32px 0
- Grid: numero indice mono / data mono / titolo h3 / categoria label / arrow icon
- Hover: titolo shift a Playfair italic + arrow translate-x

**CTA finale:**
```
LEGGI TUTTI GLI ARTICOLI →
```

### 5.7 Massive Footer

**Specifiche:**
- Background: `--color-bg-dark` (#18160F)
- Color: `--color-fg-inverse`
- Padding: 128px 0 32px

**Layout 4 sezioni verticali:**

#### A. Contact mega link (top)
```
PARLIAMO DEL TUO PROGETTO →
```
- Inter Bold 700 text-4xl (oppure text-5xl)
- Color warm white
- Underline animato bottom-border 1px (`scaleX(0)` → `scaleX(1)` su hover)
- Link a `/contatti`

#### B. Grid info (middle)

4 colonne (desktop) / 2 col (tablet) / 1 col (mobile):

```
STUDIO                  CONTATTI               PROGETTI                JOURNAL
──────                  ────────               ────────                ───────
Profilo                 +39 349 390 1873       Tutti i progetti        Tutti gli articoli
Lo studio               info@architettosaba.it In corso                Edilizia
Servizi                 WhatsApp               Ricettivo               Acquisto
Team                    Viale Dante 36b        Commerciale             Interior
                        Sassari · SS · IT
```

- Heading colonna: 10px uppercase tracking-widest font-bold
- Link list: text-base, hover sottile color terra accent

#### C. Background marquee gigante (decorativo)

```
ANDREASABA·STUDIO·SASSARI·ANDREASABA·STUDIO·SASSARI·
```

- Position: absolute, full-width
- Font: Inter Black 900
- Size: **20vw** (gigante)
- Color: warm white
- Opacity: **0.06** (più sottile del 10% del prompt per non dominare)
- Pointer-events none
- Z-index 0 (sotto contenuto)

#### D. Bottom row (final)

Single row con justify-between:

```
[●  SYSTEM OPERATIONAL]    [© 2026 ANDREA SABA · P.I. 02543070904]    [PRIVACY · COOKIES]
```

- Status pulse 6px (`--color-success` warm green) con outer scale animation
- Right: legal links 10px tracking-widest
- Center: copyright 10px tracking-widest

**Logo footer** (rimosso, gestito dal logo testuale nav header sopra)

### 5.8 WhatsApp FAB (persistente su tutte pagine)

```astro
<a 
  href="https://wa.me/3493901873"
  target="_blank"
  rel="noopener"
  class="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[--color-accent] hover:bg-[--color-accent-hover] shadow-lg flex items-center justify-center text-[--color-fg-inverse] transition-colors duration-[--duration-base] ease-[--ease-industrial]"
  aria-label="Scrivici su WhatsApp"
>
  <Icon name="whatsapp" class="w-6 h-6" />
</a>
```

**NB:** unico elemento con border-radius `full` oltre nav CTA + status pulse.

---

## 6. ALTRE PAGINE — sintesi

Le altre pagine ereditano sticky header + grid overlay + noise + footer massive, ma hanno hero ridimensionati (`min-h-[60vh]` invece di full viewport) e niente split layout.

### 6.1 `/profilo`

- Hero pagina: H1 grande `text-8xl` "Andrea Saba" + eyebrow "IL FONDATORE"
- Foto Andrea editoriale grayscale 50%
- Bio long-form, max-width prose
- Team grid 4 colonne con stesso pattern hover (italic shift)

### 6.2 `/studio`

- Hero: H1 "Lo Studio" massive
- Mission/Vision in 2 colonne (no tabs)
- 4 valori in card editoriali (numerati 01-04 stroke-text)
- Quote Stephen Covey unica (rimosse le altre quote dell'originale)

### 6.3 `/servizi`

- Process timeline orizzontale (Sopralluogo → Progettazione → Preventivo → Cantiere → Consegna)
- 4 sezioni servizio alternate L/R con image grayscale + body
- CTA finale "Richiedi consulenza gratuita"

### 6.4 `/progetti` (index)

- Hero pagina: H1 "Progetti" + counter "14 PROGETTI · 2018—2025"
- Filtri client-side (città / tipologia / anno) — stile chip uppercase 10px
- Grid 3 colonne con stesso pattern hover italic shift
- Card editoriali con cover dedicata + meta

### 6.5 `/progetti/[slug]`

- Project hero fullscreen con cover dedicata (NO placeholder reused)
- Meta strip mono readout style
- Body editorial
- Gallery PhotoSwipe
- Prev/Next nav
- Related projects 3

### 6.6 `/blog` (Journal)

- Layout journal verticale (come technical journal in home)
- Featured article top (più recente)
- Lista articoli sotto con stesso pattern row + arrow hover

### 6.7 `/blog/[slug]`

- Hero articolo con eyebrow categoria
- Body long-form max-width prose
- Drop cap primo paragrafo (Playfair Italic)
- Share buttons
- Related 3

### 6.8 `/contatti`

- Hero: H1 "Parliamone" massive
- Layout 2 colonne:
  - **Left**: dati contatto + mappa lazy-loaded
  - **Right**: form completo con stile industrial (border 1px, label uppercase 10px, no radius)
- FAQ accordion sotto

### 6.9 `/404`

- Centered, "404" massive stroke-text
- Lead "La pagina che cerchi non esiste"
- Quick links

---

## 7. COMPONENTI SPECIALI

### 7.1 Stroke Text

```css
.stroke-text {
  -webkit-text-stroke: 1px var(--color-fg);
  color: transparent;
}

.stroke-text-inverse {
  -webkit-text-stroke: 1px var(--color-fg-inverse);
  color: transparent;
}

.stroke-text-accent {
  -webkit-text-stroke: 1px var(--color-accent);
  color: transparent;
}
```

**Uso:**
- Hero homepage parola 3 ("CASE.")
- Marquee alternato
- Numeri valori (01, 02, 03, 04)
- 404 page

### 7.2 Clip-Path Project Reveal

Già documentato in 5.4. Riassumendo:
- Default: `clip-path: inset(0 0 0 100%)` (nascosto a destra)
- Hover row: `clip-path: inset(0 0 0 0)` (rivelato)
- Transition: 600ms ease-industrial
- Image: `filter: grayscale(1)` + overlay `--color-accent` con `mix-blend-multiply` 20%

### 7.3 Status Pulse

```astro
---
// src/components/ui/StatusPulse.astro
interface Props {
  label?: string;
  variant?: 'success' | 'warning' | 'error';
}
const { label = "ATTIVO", variant = "success" } = Astro.props;
---

<span class="inline-flex items-center gap-2">
  <span class="relative flex h-1.5 w-1.5">
    <span class="absolute inline-flex h-full w-full rounded-full bg-[--color-success] opacity-75 animate-ping"></span>
    <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-[--color-success]"></span>
  </span>
  <span class="text-2xs uppercase tracking-widest font-bold">{label}</span>
</span>

<style>
  @keyframes ping {
    75%, 100% {
      transform: scale(2);
      opacity: 0;
    }
  }
  .animate-ping {
    animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
  }
</style>
```

**Uso:**
- Hero: "DISPONIBILE PER NUOVI PROGETTI · 2026"
- Footer: "SYSTEM OPERATIONAL"

### 7.4 Glassmorphism Status Card (hero overlay)

```astro
---
// src/components/home/HeroStatusCard.astro
---
<div class="absolute bottom-6 left-6 max-w-sm p-6 backdrop-blur-xl bg-[rgb(247_245_240_/_0.7)] border border-[rgb(26_24_20_/_0.08)] shadow-glass">
  <div class="text-2xs uppercase tracking-widest font-bold mb-4 flex items-center gap-2">
    <span class="inline-block w-1 h-3 bg-[--color-accent]"></span>
    SYSTEM STATUS
  </div>
  
  <ul class="space-y-3 font-mono text-2xs uppercase tracking-wider">
    <li class="flex items-center justify-between gap-4">
      <span>PROGETTI ATTIVI</span>
      <span class="flex items-center gap-2">
        <span class="flex gap-px">
          {Array.from({ length: 10 }).map((_, i) => (
            <span class={`w-1 h-3 ${i < 4 ? 'bg-[--color-accent]' : 'bg-[--color-border]'}`}></span>
          ))}
        </span>
        <span>04</span>
      </span>
    </li>
    <!-- altre row simili -->
  </ul>
  
  <div class="mt-4 pt-4 border-t border-[rgb(26_24_20_/_0.08)] font-mono text-2xs uppercase tracking-wider text-[--color-fg-muted]">
    REF: SARDA-2026-Q2
  </div>
</div>
```

### 7.5 Block CTA Large

```astro
---
// src/components/ui/ButtonBlock.astro
interface Props {
  href: string;
  label: string;
  variant?: 'default' | 'inverse';
}
const { href, label, variant = 'default' } = Astro.props;
---

<a 
  href={href}
  class:list={[
    "group inline-flex items-center justify-between gap-8 px-9 py-7 border text-xl font-black uppercase tracking-wide transition-all duration-[--duration-base] ease-[--ease-industrial]",
    variant === 'default' 
      ? "border-[--color-fg] text-[--color-fg] hover:bg-[--color-fg] hover:text-[--color-fg-inverse]"
      : "border-[--color-fg-inverse] text-[--color-fg-inverse] hover:bg-[--color-fg-inverse] hover:text-[--color-fg]"
  ]}
>
  <span>{label}</span>
  <span class="inline-block transition-transform duration-[--duration-base] ease-[--ease-industrial] group-hover:rotate-45">
    →
  </span>
</a>
```

### 7.6 Cursor View Floating

```astro
---
// src/components/floating/CursorView.astro
// (Implementazione JavaScript per follow cursor)
---
<div 
  id="cursor-view"
  class="pointer-events-none fixed top-0 left-0 z-40 w-20 h-20 rounded-full bg-[--color-accent] text-[--color-fg-inverse] flex items-center justify-center opacity-0 transition-opacity duration-300 ease-[--ease-industrial] mix-blend-multiply"
  aria-hidden="true"
>
  <span class="text-2xs uppercase tracking-widest font-bold">View ↗</span>
</div>

<script>
  const cursor = document.getElementById('cursor-view');
  const reveals = document.querySelectorAll('[data-cursor-reveal]');
  
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  // Inertia animation loop
  function animate() {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    if (cursor) {
      cursor.style.transform = `translate(${cursorX - 40}px, ${cursorY - 40}px)`;
    }
    requestAnimationFrame(animate);
  }
  animate();
  
  reveals.forEach(el => {
    el.addEventListener('mouseenter', () => cursor?.style.setProperty('opacity', '1'));
    el.addEventListener('mouseleave', () => cursor?.style.setProperty('opacity', '0'));
  });
</script>
```

---

## 8. MAPPING CONTENUTI

> Riferimento: file `architettosaba-content-extraction.md` (step 2).

### 8.1 Testi — adattamento per industrial-chic

| Sezione home | Fonte | Trasformazione |
|---|---|---|
| Hero 3 righe | Tagline attuale "progettazione \| costruzione ristrutturazione" | **Riscrivere** in 3 righe massicce mixed stroke/solid/italic: "PROGETTI / che diventano / CASE." |
| Hero status | (nuovo) | "DISPONIBILE PER NUOVI PROGETTI · 2026" |
| Hero readout | (nuovo) | "[STUDIO DI ARCHITETTURA] [SASSARI · IT] [EST. 2012]" |
| Hero lead | Body homepage attuale | Asciugare a 50 parole max |
| Marquee | Aree geografiche footer | "SASSARI ★ ALGHERO ★ CASTELSARDO ★..." |
| Philosophical | `/lo-studio.html` valori | Manifesto centrale Playfair italic + 4 valori con body asciugato 100 parole each |
| Journal | `/blog.html` 3 articoli più recenti | Conservare titoli + categorie ricavate (EDILIZIA, INTERIOR, ACQUISTO) |

### 8.2 Immagini

| Asset | Fonte | Trattamento industrial-chic |
|---|---|---|
| Hero right column | Da scegliere tra Casa KY, B&B Il Verdone, Casa EJ | **Grayscale 1** + 20px frame + glassmorphism card overlay |
| Project list covers (6) | Cover progetti highlight | **Grayscale + accent terra mix-blend-multiply 20% on hover** |
| Project hero (14 schede) | Cover dedicata per ognuna (CRITICO, non placeholder reused) | Full-bleed fullscreen |
| Gallery progetti | Asset esistenti + nuovi crop | WebP + lazy load |
| Team photos | Asset esistenti | **Tutti grayscale uniformi** per coerenza |
| Blog hero | Nuove hero dedicate per ogni articolo | Considerare AI-generated via Higgsfield |
| Logo | Da ridisegnare SVG | Logo testuale "Andrea SABA" sempre, no logomark separato per ora |

### 8.3 Config dati

```ts
// src/data/site.ts
export const site = {
  name: "Andrea Saba",
  brandSuffix: "Architetto",
  brandLogoFormatted: {
    italic: "Andrea",     // Playfair Italic
    bold: "SABA"          // Inter Black
  },
  legalName: "Andrea Saba",
  vat: "02543070904",
  
  email: "info@architettosaba.it",        // CONFERMARE
  phone: "+39 349 390 1873",
  phoneRaw: "+393493901873",
  whatsapp: "https://wa.me/3493901873",
  
  address: {
    street: "Viale Dante, 36b",            // CONFERMARE
    city: "Sassari",
    province: "SS",
    postalCode: "07100",
    country: "IT",
    region: "Sardegna",
  },
  
  social: {
    facebook: "https://www.facebook.com/andreasabaarchitetto",
    linkedin: "https://www.linkedin.com/in/andrea-saba-architetto/",
    instagram: "https://www.instagram.com/andreasabaarchitetto/",
  },
  
  status: {
    available: true,
    availableLabel: "DISPONIBILE PER NUOVI PROGETTI · 2026"
  },
  
  stats: {                                  // dinamici se vogliamo
    activeProjects: 4,
    citiesCovered: 8,
    delivered2025: 3,
  },
  
  areas: [
    "SASSARI", "ALGHERO", "CASTELSARDO", "SORSO",
    "PORTO TORRES", "STINTINO", "OLBIA", "TEMPIO PAUSANIA"
  ],
  
  founder: {
    name: "Andrea Saba",
    title: "Architetto",
    sinceYear: 2012,
  },
} as const;
```

---

## 9. MIGLIORAMENTI RISPETTO ALL'ORIGINALE

### 9.1 UX/UI (con accenti industrial-chic)

| # | Problema attuale | Soluzione rebuild |
|---|---|---|
| 1 | Nessun form contatto | Form industrial-chic su `/contatti` (border 1px, label 10px caps, no radius) |
| 2 | Card servizi non cliccabili nonostante "Continua a leggere" | Card linkano a `/servizi#anchor` |
| 3 | Hero progetti tutte uguali (placeholder reused) | Hero unique grayscale per ogni progetto |
| 4 | "ATTICO AV" pagina contiene 4 progetti | Splittare in 4 schede |
| 5 | Filtri progetti assenti | Chip filter uppercase 10px tracking-widest |
| 6 | Sign In esposto | Rimosso |
| 7 | Social icons rotte | Icon SVG inline via astro-icon |
| 8 | Tabs Mission/Vision nascoste | Layout side-by-side esplicito |
| 9 | WhatsApp non visibile da tutte pagine | FAB persistente accent terra |
| 10 | Nessun feedback after form submit | Inline success state stile mono "REQUEST SUBMITTED · WE'LL REPLY IN 24H" |
| 11 | **Nuovo**: nessun visual differentiation | Grid overlay + noise overlay + clip-path reveals + status pulses = identità tecnica |

### 9.2 SEO

| # | Problema | Fix |
|---|---|---|
| 1 | Schede progetto H6 come titolo | H1 corretto |
| 2 | URL blog non-ASCII | URL ASCII kebab-case |
| 3 | Alt text vuoti | Zod schema in content collection enforce alt obbligatorio |
| 4 | Mailto disallineato | Single source of truth in `site.ts` |
| 5 | Indirizzo incoerente | Idem |
| 6 | No JSON-LD | LocalBusiness + Person + BlogPosting + ImageObject + BreadcrumbList |
| 7 | Sitemap.xml | @astrojs/sitemap auto |
| 8 | OG/Twitter incomplete | astro-seo per ogni pagina |
| 9 | Mix http/https | Sempre https |
| 10 | No breadcrumb | Component + JSON-LD |
| 11 | CASA EHJ 404 | Rimosso + 301 redirect |

### 9.3 Performance

| Target Lighthouse | Min |
|---|---|
| Performance | 95+ |
| Accessibility | 95+ |
| Best Practices | 100 |
| SEO | 100 |

**Ottimizzazioni industrial-chic specifiche:**
- Noise overlay SVG inline (no HTTP request)
- Grid overlay CSS-only (no JS)
- Marquee CSS animation (no JS)
- GSAP load on-demand solo dove serve (project list, parallax)
- Lenis smooth scroll lazy
- Variable fonts Inter (single file 200KB)
- Playfair Display Italic 1 weight only

### 9.4 Accessibilità

Aggiunte specifiche industrial-chic:

| # | Implementazione |
|---|---|
| 1 | **Stroke text** ha `color: transparent` MA `-webkit-text-stroke` non è universalmente supportato → fallback con `color: var(--color-fg)` per browser legacy |
| 2 | **Noise overlay** + **grid overlay** hanno `aria-hidden="true"` |
| 3 | **Status pulse** ha `aria-label` ("Sistema attivo") |
| 4 | **Marquee** rispetta `prefers-reduced-motion: reduce` → ferma animazione |
| 5 | **Project list clip-path reveal** ha fallback static su `prefers-reduced-motion` |
| 6 | **Cursor view floating** disabilitato su touch (no hover) |
| 7 | **Glassmorphism**: contrasto testo verificato su background blur |
| 8 | Contrasto WCAG AA: warm white #F7F5F0 vs warm black #1A1814 = ratio ~14.2:1 ✓ |
| 9 | Accent terra #9E7C5C su bg warm: ratio 3.8:1 (sufficiente per large text 18pt+ AA) — uso solo su CTA grandi e label, non body |

### 9.5 Brand identity

| # | Miglioramento |
|---|---|
| 1 | Logo SVG vettoriale testuale `Andrea SABA` (Playfair Italic + Inter Black) |
| 2 | Palette warm proprietaria (no template default) |
| 3 | Tipografia editoriale Playfair + Inter (no Open Sans default) |
| 4 | Identità tecnica industrial-chic (grid + noise + readouts mono) |
| 5 | Motion sobrio editorial (clip-path + ease-industrial + parallax) |
| 6 | Card progetti editoriali con clip-path reveal (no thumbnail compressi) |
| 7 | Abuso citazioni rimosso (da 5+ quote a 1 strategica nel philosophical) |
| 8 | Coerenza autore blog: sempre "Andrea Saba" |
| 9 | Houzz badge: spostato in sezione "Riconoscimenti" dedicata |
| 10 | **Nuovo**: status indicators "live" pulse → senso di studio attivo/operativo |

---

## 10. DECISIONI DA CONFERMARE

### Prima del kickoff Claude Code

1. **Indirizzo studio**: Viale Dante 36b o Viale Porto Torres 4A?
2. **Email principale**: `info@` o `andrea@`?
3. **Orari studio**: confermare
4. **Logo**: stretto al testuale "Andrea SABA" (Playfair + Inter Black) o serve logomark?
5. **Direzione palette** warm neutral + accent terra #9E7C5C: validare con cliente
6. **Hero image right column**: quale progetto vetrina? Suggerisco Casa KY (committenza internazionale, mercato Alghero) o Complesso Residenziale Oristano (in corso, comunica attività)
7. **Caso ATTICO AV** (4 sub-progetti): splittare?
8. **CASA EHJ**: recuperare o rimuovere?
9. **Status / numeri dinamici** in hero card (4 progetti attivi, 8 città, 3 consegnati 2025): hard-coded da config o feed live?
10. **Categorie blog** (Edilizia / Interior / Acquisto / Normativa): introdurre?
11. **Cursor view floating su project list**: si mantiene o sostituiamo con freccia statica top-right?
12. **Tagline hero "PROGETTI / che diventano / CASE."**: validare o proporre alternative?
13. **Marquee città**: ok città o preferenza servizi ("PROGETTAZIONE ★ COSTRUZIONE ★ RISTRUTTURAZIONE")?
14. **Provider form**: Formspree o Web3Forms o backend custom?

### Tempi stimati

**10–15 giorni lavorativi** (standard BD Media maggiorato per design system industrial-chic custom + interazioni clip-path + grid overlay):

- Setup + design tokens + componenti base: 3 giorni
- Landing page completa con interazioni: 3-4 giorni
- Pagine interne (profilo/studio/servizi/contatti): 2-3 giorni
- Content collections progetti + blog: 2 giorni
- Form + integrazioni + SEO + JSON-LD: 1 giorno
- QA + a11y + performance + cross-browser: 1-2 giorni
- Cut-over DNS: 0.5 giorno

---

**Fine brief v2.**

Pronto per Claude Code una volta validati i 14 punti aperti.
