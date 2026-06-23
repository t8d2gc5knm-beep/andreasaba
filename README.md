# Andrea Saba Architetto — sito vetrina

Rebuild del sito (ex Joomla) dello studio di architettura residenziale **Andrea Saba**, Sassari.
Design system **industrial-chic editorial / warm**.

- **Stack:** Astro 5 (SSG) · Tailwind CSS v4 (`@tailwindcss/vite`) · TypeScript strict · GSAP/Lenis · pnpm
- **Hosting target:** Vercel
- **Brief:** vedi `_brief/` (brief tecnico + content extraction del sito legacy)

## Comandi

```bash
pnpm install      # richiede esbuild+sharp in allowBuilds (pnpm-workspace.yaml)
pnpm dev          # dev server (porta 4321; in launch.json di sessione: 4322)
pnpm build        # build statica in dist/ (immagini → WebP via sharp)
pnpm preview      # anteprima della build
```

## Struttura

```
src/
├── assets/images/   # foto migrate dal sito legac​y (covers, hero, team)
├── components/
│   ├── layout/      # BaseLayout, Header, Footer, GridOverlay, NoiseOverlay
│   ├── ui/          # StatusPulse, ButtonBlock, Eyebrow, Reveal
│   ├── home/        # SplitHero, Marquee, ProjectListInteractive, ServicesBand,
│   │                #   PhilosophicalParallax, TechnicalJournal
│   └── floating/    # WhatsAppFAB
├── data/            # site.ts (single source of truth), nav, projects, services, values, blog
├── layouts/         # BaseLayout.astro
├── pages/           # index.astro, 404.astro  (pagine interne: prossima iterazione)
└── styles/          # global.css (@theme tokens), fonts.css, motion.css
```

## Stato attuale (sessione 1 — landing-first)

✅ Scaffold completo, design tokens (palette warm + terra, tipografia Playfair/Inter/JetBrains Mono)
✅ Layout system: grid overlay 12-col, noise overlay 4%, sticky header, footer massive, WhatsApp FAB
✅ **Landing page completa e verificata**: split hero + glass status card, marquee città,
   project list con clip-path reveal, services band, sezione filosofica (parallax + valori),
   technical journal, footer
✅ 21 immagini reali migrate da architettosaba.it (covers 14 progetti + hero + team) → WebP
✅ SEO base: meta/OG/Twitter, JSON-LD ArchitectAndDesigner, sitemap, robots

## Prossima iterazione (pagine interne)

- `/progetti` (index + filtri) e `/progetti/[slug]` (14 schede, gallery PhotoSwipe)
- `/blog` (journal) e `/blog/[slug]` (9 articoli)
- `/studio`, `/profilo` (+ team), `/servizi` (process timeline), `/contatti` (form Formspree/Web3Forms)
- Content collections (`astro:content`) con Zod che impone `alt` obbligatorio
- Download gallery complete + hero dedicate per ogni progetto
- Favicon/OG definitivi, redirect 301 per URL legacy (es. CASA EHJ → /progetti)

## Decisioni adottate (default brief — DA CONFERMARE COL CLIENTE)

Centralizzate in `src/data/site.ts`:
- Indirizzo: **Viale Dante, 36b** (legacy alternava Viale Porto Torres, 4A)
- Email: **info@architettosaba.it** (legacy aveva mailto andrea@ disallineato)
- Tagline hero: **"PROGETTI / che diventano / CASE."**
- ATTICO AV: da splittare in schede separate · CASA EHJ: rimosso (301)
- Stat hero (4 attivi / 8 città / 3 consegnati 2025): hard-coded
