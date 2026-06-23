export interface Value {
  index: string;
  title: string;
  quote: string;
  author: string;
  body: string;
}

/** 4 valori dello studio (sezione filosofica home + pagina studio).
 *  Body asciugato a ~80 parole dall'originale. */
export const values: Value[] = [
  {
    index: "01",
    title: "Partecipazione",
    quote:
      "Mettersi insieme è un inizio, rimanere insieme è un progresso, lavorare insieme un successo.",
    author: "Henry Ford",
    body: "Il committente non è un semplice cliente: diventa parte integrante del processo. Un dialogo attento fra progettista e committente è la chiave per ottenere il risultato migliore, in ogni fase del progetto.",
  },
  {
    index: "02",
    title: "Integrità",
    quote:
      "L'integrità distingue le persone capaci di prestazioni eccellenti in ogni tipo di lavoro.",
    author: "Daniel Goleman",
    body: "Correttezza verso tutte le figure in gioco — committente, impresa, amministrazione, fornitori. Ogni aspetto del cantiere viene affrontato in modo serio e profondo, senza superficialità né compromessi.",
  },
  {
    index: "03",
    title: "Trasparenza",
    quote:
      "L'ingrediente più importante nella ricetta del successo è la chiarezza: la trasparenza crea fiducia.",
    author: "Denise Morrison",
    body: "Comunicazione chiara e tempestiva. Ogni variante in progettazione o direzione lavori viene valutata subito con le parti, per trovare la soluzione migliore a ogni problema.",
  },
  {
    index: "04",
    title: "Entusiasmo",
    quote:
      "Un entusiasmo sfolgorante, corroborato da perseveranza, spiana la strada verso il successo.",
    author: "Dale Carnegie",
    body: "Affrontiamo progetto e committenti con atteggiamento positivo. Ogni difficoltà è un'opportunità di crescita: sono proprio gli ostacoli a permetterci di raggiungere livelli sempre più alti.",
  },
];

/** Manifesto centrale (sezione filosofica). */
export const manifesto =
  "Crediamo che le case migliori nascano da relazioni autentiche.";

/** Quote strategica unica (pagina studio). */
export const studioQuote = {
  text: "Tutte le cose vengono create due volte: una prima creazione mentale e una seconda creazione fisica. Inizia con in mente la fine.",
  author: "Stephen Covey",
};
