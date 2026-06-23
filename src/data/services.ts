export interface Service {
  id: string;
  index: string;
  title: string;
  excerpt: string;
}

/** 4 servizi (home cards / pagina servizi). Testi dal sito legacy, asciugati. */
export const services: Service[] = [
  {
    id: "consulenze",
    index: "01",
    title: "Consulenze immobiliari",
    excerpt:
      "Partiamo da un sopralluogo gratuito per capire le tue esigenze e definire la strategia d'intervento.",
  },
  {
    id: "progettazione",
    index: "02",
    title: "Progettazione architettonica",
    excerpt:
      "Impostiamo il progetto sulle tue necessità, dal rilievo al capitolato, per scelte chiare e senza sorprese.",
  },
  {
    id: "consulenza-economica",
    index: "03",
    title: "Consulenza economica",
    excerpt:
      "Computo metrico e preventivo chiavi in mano, con il confronto fra imprese fidelizzate sul tuo budget.",
  },
  {
    id: "direzione-lavori",
    index: "04",
    title: "Direzione lavori",
    excerpt:
      "Seguiamo il cantiere passo dopo passo, dalla prima creazione mentale alla consegna delle chiavi.",
  },
];

/** Process timeline (pagina servizi). */
export const processSteps = [
  "Sopralluogo",
  "Progettazione",
  "Preventivo",
  "Cantiere",
  "Consegna",
] as const;
