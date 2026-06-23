/** Primary nav — compresso da 7 voci legacy a 4 (brief §5.1).
 *  Profilo/Studio/Servizi confluiscono; "Blog" → "Journal". */
export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: "Chi siamo", href: "/profilo" },
  { label: "Studio", href: "/studio" },
  { label: "Progetti", href: "/progetti" },
  { label: "Journal", href: "/blog" },
  // "Contatti" scrolla al footer (contatti rapidi) della pagina corrente.
  { label: "Contatti", href: "#contatti" },
];

/** Footer link groups (brief §5.7B). */
export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Studio",
    items: [
      { label: "Profilo", href: "/profilo" },
      { label: "Lo studio", href: "/studio" },
      { label: "Servizi", href: "/servizi" },
      { label: "Team", href: "/profilo#team" },
    ],
  },
  {
    heading: "Progetti",
    items: [
      { label: "Tutti i progetti", href: "/progetti" },
      { label: "In corso", href: "/progetti?stato=in-corso" },
      { label: "Ricettivo", href: "/progetti?tipo=ricettivo" },
      { label: "Residenziale", href: "/progetti?tipo=residenziale" },
    ],
  },
  {
    heading: "Journal",
    items: [
      { label: "Tutti gli articoli", href: "/blog" },
      { label: "Edilizia", href: "/blog?cat=edilizia" },
      { label: "Acquisto", href: "/blog?cat=acquisto" },
      { label: "Interior", href: "/blog?cat=interior" },
    ],
  },
];
