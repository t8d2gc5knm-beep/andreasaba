export interface BlogPost {
  slug: string;
  title: string;
  date: string; // "2026-05"
  dateLabel: string; // "05.2026"
  category: string; // "EDILIZIA · NORMATIVA"
  author: string; // sempre "Andrea Saba" (coerenza brand)
  excerpt: string;
}

/** 9 articoli legacy → URL ASCII kebab-case, autore normalizzato.
 *  Ordine cronologico inverso. I primi 3 sono i highlight (home journal). */
export const posts: BlogPost[] = [
  {
    slug: "edilizia-libera-cosa-si-puo-fare-senza-pratica-edilizia",
    title: "Edilizia libera e non: cosa si può fare davvero senza pratica edilizia?",
    date: "2026-05",
    dateLabel: "05.2026",
    category: "EDILIZIA · NORMATIVA",
    author: "Andrea Saba",
    excerpt:
      "CILA, SCIA, edilizia libera: quali lavori puoi davvero fare senza pratica e qual è l'errore più comune.",
  },
  {
    slug: "come-valorizzare-i-soffitti-alti",
    title: "Come valorizzare i soffitti alti",
    date: "2025-10",
    dateLabel: "10.2025",
    category: "INTERIOR · DESIGN",
    author: "Andrea Saba",
    excerpt:
      "Controsoffittature, velette in cartongesso e illuminazione strategica per spazi accoglienti ed efficienti.",
  },
  {
    slug: "prima-cosa-da-fare-per-acquistare-un-immobile",
    title: "La prima cosa da fare quando vuoi acquistare un immobile",
    date: "2025-10",
    dateLabel: "10.2025",
    category: "ACQUISTO · GUIDA",
    author: "Andrea Saba",
    excerpt:
      "Perché la conformità urbanistica conta più della documentazione catastale, e come verificarla.",
  },
  {
    slug: "cercare-casa-3-errori-da-evitare",
    title: "Stai cercando casa? Ecco 3 errori da evitare (più uno che non ti aspetti)",
    date: "2025-08",
    dateLabel: "08.2025",
    category: "ACQUISTO · GUIDA",
    author: "Andrea Saba",
    excerpt:
      "Aree condominiali, impianti, crepe e pendenze: gli errori che pesano davvero nella scelta di una casa.",
  },
  {
    slug: "3-motivi-per-scegliere-una-casa-ristrutturata",
    title: "3 validissimi motivi per scegliere una casa ristrutturata pari al nuovo",
    date: "2025-06",
    dateLabel: "06.2025",
    category: "ACQUISTO · GUIDA",
    author: "Andrea Saba",
    excerpt:
      "Risparmio del 30-40%, metrature più ampie e personalizzazione: il vero valore del ristrutturato.",
  },
  {
    slug: "7-punti-per-valutare-un-immobile-da-ristrutturare",
    title: "7 punti per valutare correttamente un immobile da ristrutturare",
    date: "2024-05",
    dateLabel: "05.2024",
    category: "ACQUISTO · GUIDA",
    author: "Andrea Saba",
    excerpt:
      "Dal valore di mercato alla conformità, dai costi al ROI: i 7 punti per non sbagliare investimento.",
  },
  {
    slug: "ristrutturare-il-bagno-finestra-nella-doccia",
    title: "Ristrutturare il bagno: finestra dentro la doccia, sì o no?",
    date: "2024-03",
    dateLabel: "03.2024",
    category: "INTERIOR · DESIGN",
    author: "Andrea Saba",
    excerpt:
      "Pro e contro di una finestra all'interno della doccia, fra luce naturale e gestione dell'umidità.",
  },
  {
    slug: "parquet-o-gres-porcellanato",
    title: "La scelta giusta per il tuo pavimento: parquet o gres porcellanato?",
    date: "2024-03",
    dateLabel: "03.2024",
    category: "INTERIOR · DESIGN",
    author: "Andrea Saba",
    excerpt:
      "Calore e carattere del parquet contro versatilità e resistenza del gres: come scegliere davvero.",
  },
  {
    slug: "10-consigli-per-ristrutturare-casa",
    title: "10 consigli utili per ristrutturare casa",
    date: "2024-01",
    dateLabel: "01.2024",
    category: "EDILIZIA · GUIDA",
    author: "Andrea Saba",
    excerpt:
      "I 10 step per affrontare una ristrutturazione: dalla consulenza preliminare al monitoraggio del cantiere.",
  },
];

export const highlightPosts = posts.slice(0, 3);
