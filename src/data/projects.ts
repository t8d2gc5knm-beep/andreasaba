import type { ImageMetadata } from "astro";

// Covers (optimized at build via astro:assets)
import showroom from "../assets/images/projects/showroom-sarda-infissi-cover.jpg";
import oristano from "../assets/images/projects/complesso-oristano-cover.jpg";
import casaKy from "../assets/images/projects/casa-ky-cover.jpg";
import verdone from "../assets/images/projects/bnb-il-verdone-cover.jpg";
import mc from "../assets/images/projects/appartamento-mc-cover.jpg";
import atticoAv from "../assets/images/projects/attico-av-cover.png";
import zp from "../assets/images/projects/appartamento-zp-cover.jpeg";
import casaEj from "../assets/images/projects/casa-ej-cover.jpg";
import casaPf from "../assets/images/projects/casa-pf-cover.png";
import casaAv from "../assets/images/projects/casa-av-cover.png";
import mv from "../assets/images/projects/appartamento-mv-cover.png";
import mgc from "../assets/images/projects/casa-mgc-cover.png";
import edc from "../assets/images/projects/casa-edc-cover.png";
import bs from "../assets/images/projects/appartamento-bs-cover.png";

export type ProjectType =
  | "Residenziale"
  | "Ricettivo"
  | "Commerciale"
  | "Nuova costruzione";

export interface Project {
  slug: string;
  title: string;
  city: string;
  year: string; // "2025" | "In corso"
  type: ProjectType;
  tag: string; // intervento sintetico
  summary: string;
  body: string[]; // paragrafi descrittivi (scheda progetto)
  cover: ImageMetadata;
  alt: string;
  highlight?: boolean;
}

/** 14 progetti (CASA EHJ legacy rimosso → 301; ATTICO AV verrà splittato in
 *  più schede in fase di content collection). Ordine: anno desc. */
export const projects: Project[] = [
  {
    slug: "showroom-sarda-infissi",
    title: "Showroom Sarda Infissi",
    city: "Sassari",
    year: "In corso",
    type: "Commerciale",
    tag: "Progetto showroom e interior design",
    summary:
      "Layout espositivo e percorsi interni per uno showroom dedicato a edilizia, ristrutturazioni e interior design.",
    body: [
      "Progettazione completa di uno showroom dedicato al mondo dell'edilizia, delle ristrutturazioni e dell'interior design. L'intervento ha previsto lo sviluppo del layout espositivo, dei percorsi interni e della valorizzazione dei diversi ambiti merceologici: pavimentazioni, rivestimenti, arredo bagno e infissi.",
      "Il progetto è stato studiato per creare uno spazio funzionale, riconoscibile e coerente con l'identità aziendale.",
    ],
    cover: showroom,
    alt: "Render dello showroom Sarda Infissi a Sassari",
    highlight: true,
  },
  {
    slug: "complesso-residenziale-oristano",
    title: "Complesso Residenziale Oristano",
    city: "Oristano",
    year: "In corso",
    type: "Nuova costruzione",
    tag: "Nuova costruzione residenziale",
    summary:
      "Dieci unità abitative indipendenti: composizione, architettura e interior in collaborazione con Studio Scanu e GS Costruzioni.",
    body: [
      "Progetto di un complesso residenziale composto da 10 unità abitative indipendenti, sviluppato in collaborazione con Studio Scanu Associati e GS Costruzioni.",
      "Lo studio ha curato lo sviluppo compositivo, architettonico e di interior design delle abitazioni, occupandosi della distribuzione degli spazi, delle scelte materiche e dello studio degli interni ed esterni. L'obiettivo è stato realizzare abitazioni moderne, funzionali ed efficienti, pensate per offrire comfort abitativo e qualità architettonica.",
    ],
    cover: oristano,
    alt: "Render del complesso residenziale a Oristano",
    highlight: true,
  },
  {
    slug: "casa-ky",
    title: "Casa KY",
    city: "Alghero",
    year: "2025",
    type: "Residenziale",
    tag: "Ristrutturazione e interior design",
    summary:
      "Ristrutturazione completa di 70 mq ad Alghero per una committenza internazionale, seguita interamente in lingua inglese.",
    body: [
      "Intervento di ristrutturazione completa di un appartamento di 70 mq ad Alghero, realizzato in tempi estremamente rapidi grazie a una pianificazione accurata e a un coordinamento preciso delle lavorazioni.",
      "Il progetto ha interessato la ridefinizione degli spazi interni, il rinnovo completo delle finiture e la progettazione dell'arredo su misura, con particolare attenzione alla cucina e alla funzionalità degli ambienti. L'intervento è stato sviluppato per una committenza internazionale, seguendo tutte le fasi progettuali e operative in lingua inglese.",
    ],
    cover: casaKy,
    alt: "Interni ristrutturati di Casa KY ad Alghero",
    highlight: true,
  },
  {
    slug: "bnb-il-verdone",
    title: "B&B Il Verdone",
    city: "Usini",
    year: "2025",
    type: "Ricettivo",
    tag: "Ristrutturazione e riqualificazione energetica",
    summary:
      "200 mq a uso ricettivo: cinque camere con bagno e un appartamento padronale, con fotovoltaico, solare termico e fitodepurazione.",
    body: [
      "Progetto di ristrutturazione e riqualificazione energetica di un edificio di circa 200 mq destinato a struttura ricettiva. L'intervento ha previsto la realizzazione di cinque camere con bagno privato e spazi comuni dedicati al B&B, oltre a un appartamento indipendente per i proprietari.",
      "Grande attenzione è stata dedicata alla sostenibilità ambientale, attraverso l'installazione di impianto fotovoltaico, solare termico e sistema di fitodepurazione delle acque reflue.",
    ],
    cover: verdone,
    alt: "Esterno del B&B Il Verdone a Usini",
    highlight: true,
  },
  {
    slug: "appartamento-mc",
    title: "Appartamento MC",
    city: "Sassari",
    year: "2025",
    type: "Residenziale",
    tag: "Accorpamento e ristrutturazione completa",
    summary:
      "Due unità accorpate in un'unica abitazione nel centro di Sassari, con nuova distribuzione, impianti e studio illuminotecnico.",
    body: [
      "Intervento di accorpamento di due unità immobiliari trasformate in un'unica abitazione ampia e funzionale nel centro di Sassari.",
      "La ristrutturazione ha previsto una completa ridefinizione distributiva degli ambienti, il rifacimento degli impianti, dei pavimenti, degli intonaci e dei bagni, oltre all'inserimento di nuovi infissi e a un attento studio illuminotecnico. Particolare attenzione è stata dedicata all'ottimizzazione degli spazi e alla qualità della luce naturale e artificiale.",
    ],
    cover: mc,
    alt: "Interni dell'Appartamento MC a Sassari",
    highlight: true,
  },
  {
    slug: "appartamento-zp",
    title: "Appartamento ZP",
    city: "Sassari",
    year: "2024",
    type: "Residenziale",
    tag: "Ristrutturazione completa e interior design",
    summary:
      "Ambienti chiusi e poco luminosi trasformati in spazi contemporanei, fluidi e accoglienti, con materiali e luce coordinati.",
    body: [
      "Intervento di ristrutturazione completa volto a trasformare ambienti chiusi e poco luminosi in spazi contemporanei, fluidi e accoglienti.",
      "La nuova distribuzione interna è stata studiata per migliorare la percezione dello spazio e della luce naturale, mentre materiali, arredi e illuminazione sono stati progettati in modo coordinato per creare un'atmosfera armoniosa e funzionale.",
    ],
    cover: zp,
    alt: "Soggiorno dell'Appartamento ZP a Sassari",
    highlight: true,
  },
  {
    slug: "attico-av",
    title: "Attico AV",
    city: "Alghero",
    year: "2024",
    type: "Residenziale",
    tag: "Ristrutturazione completa e interior design",
    summary:
      "Attico ad Alghero con nuova distribuzione del living: la vecchia veranda diventa un ampio ambiente panoramico vetrato.",
    body: [
      "Ristrutturazione completa di un attico ad Alghero, caratterizzato da una nuova distribuzione degli spazi e da un importante intervento sulla zona living.",
      "La vecchia veranda è stata trasformata in un ampio ambiente panoramico, valorizzato da grandi superfici vetrate e da un'attenta progettazione della luce naturale. Materiali, finiture e soluzioni tecniche sono stati selezionati per creare ambienti contemporanei, luminosi ed eleganti.",
    ],
    cover: atticoAv,
    alt: "Living panoramico dell'Attico AV ad Alghero",
  },
  {
    slug: "casa-ej",
    title: "Casa EJ",
    city: "Alghero",
    year: "2023",
    type: "Residenziale",
    tag: "Ristrutturazione completa e interior design",
    summary:
      "Residenza nella campagna di Alghero per una giovane coppia: nuova copertura, prospetti e aperture, con cementine effetto anticato.",
    body: [
      "Progetto di ristrutturazione di una residenza nella campagna di Alghero, sviluppato per una giovane coppia trasferitasi dall'estero. L'intervento ha coinvolto sia gli spazi interni che gli esterni, con una trasformazione completa dell'immobile: ricostruzione parziale della copertura, ridefinizione dei prospetti e inserimento di nuove aperture per valorizzare la luce naturale.",
      "Gli interni combinano elementi contemporanei e dettagli vintage, con pavimentazioni in cementine effetto anticato e una nuova organizzazione degli ambienti studiata per creare spazi luminosi e accoglienti.",
    ],
    cover: casaEj,
    alt: "Interni di Casa EJ nella campagna di Alghero",
  },
  {
    slug: "casa-pf",
    title: "Casa P&F",
    city: "Alghero",
    year: "2022",
    type: "Residenziale",
    tag: "Ristrutturazione completa",
    summary:
      "50 mq nel centro di Alghero con risanamento del solaio e recupero del pavimento storico in graniglia, levigato e lucidato.",
    body: [
      "Ristrutturazione completa di un appartamento di 50 mq nel centro di Alghero, con risanamento conservativo del solaio e mantenimento del pavimento originale in graniglia mediante accurata levigatura e lucidatura.",
      "Due camere da letto, ampliamento e ristrutturazione del bagno, controsoffitto in cartongesso come elemento di illuminazione e impianto di condizionamento canalizzato. Infissi esterni e interni rinnovati con porte bianco laccato e finestre in PVC ad alta prestazione termica.",
    ],
    cover: casaPf,
    alt: "Interni di Casa P&F nel centro di Alghero",
  },
  {
    slug: "casa-av",
    title: "Casa AV",
    city: "Sassari",
    year: "2022",
    type: "Residenziale",
    tag: "Restyling completo",
    summary:
      "Cucina e soggiorno uniti in un ampio open space, gres porcellanato Marazzi e controsoffitto in cartongesso con strip led.",
    body: [
      "Grazie a un restyling completo in chiave moderna e luminosa l'appartamento viene completamente rinnovato. Cucina e soggiorno vengono uniti per realizzare un ampio open space, con pavimento in gres porcellanato Marazzi.",
      "L'ampliamento e la ridistribuzione degli spazi proseguono con il rifacimento del bagno in chiave moderna con gres effetto marmo. La controsoffittatura in cartongesso con faretti a incasso e strip led conferisce un'illuminazione di gran classe.",
    ],
    cover: casaAv,
    alt: "Open space di Casa AV a Sassari",
  },
  {
    slug: "appartamento-mv",
    title: "Appartamento MV",
    city: "Sassari",
    year: "2022",
    type: "Residenziale",
    tag: "Ristrutturazione completa e interior design",
    summary:
      "Nuova organizzazione degli spazi in chiave moderna: open space soggiorno-cucina, nuove pavimentazioni e bagno rifatto.",
    body: [
      "Progetto di restyling completo di un appartamento a Sassari, sviluppato attraverso una nuova organizzazione degli spazi in chiave moderna e luminosa.",
      "L'intervento ha previsto la creazione di un ampio open space soggiorno-cucina, il rifacimento delle pavimentazioni e la ristrutturazione completa del bagno. L'illuminazione integrata nei controsoffitti in cartongesso contribuisce a definire un'atmosfera contemporanea ed elegante.",
    ],
    cover: mv,
    alt: "Interni dell'Appartamento MV a Sassari",
  },
  {
    slug: "casa-mgc",
    title: "Casa MGC",
    city: "Sassari",
    year: "2021",
    type: "Residenziale",
    tag: "Ristrutturazione completa",
    summary:
      "Da trilocale angusto a grande open space con cucina Scavolini su misura, doccia walk-in e ceramiche Rondine effetto 3D.",
    body: [
      "L'appartamento era un trilocale con un angolo cottura angusto e poco fruibile. Attraverso demolizioni e ricostruzioni la cucina è stata unita al soggiorno, eliminando una camera per realizzare un grande open space. Il pavimento in gres porcellanato effetto cemento dona una finitura di alta qualità, in dialogo con la nuova cucina Scavolini progettata ad hoc.",
      "Il bagno è stato ristrutturato e ampliato, eliminando la vasca in favore di un piatto doccia walk-in, con ceramiche Rondine effetto 3D. La controsoffittatura con faretti e veletta a strip led completa l'illuminazione contemporanea.",
    ],
    cover: mgc,
    alt: "Open space di Casa MGC a Sassari",
  },
  {
    slug: "casa-edc",
    title: "Casa EDC-ET",
    city: "Sassari",
    year: "2021",
    type: "Residenziale",
    tag: "Ristrutturazione e interior design",
    summary:
      "Soggiorno ampliato e collegato alla cucina Scavolini, secondo bagno, parquet prefinito e finiture Porcelanosa.",
    body: [
      "Pochi elementi per rinnovare totalmente una casa dal grande potenziale ma poco valorizzata. Il progetto amplia il soggiorno eliminando parte del corridoio e collegandolo alla cucina Scavolini.",
      "Elementi chiave: completa ristrutturazione del bagno, realizzazione di un secondo bagno, posa di parquet prefinito e rasatura delle pareti. Finiture, mobili bagno, sanitari e rubinetteria firmati Porcelanosa, con nuove porte bianco opaco in chiave moderna.",
    ],
    cover: edc,
    alt: "Interni di Casa EDC-ET a Sassari",
  },
  {
    slug: "appartamento-bs",
    title: "Appartamento BS",
    city: "Sassari",
    year: "2018",
    type: "Residenziale",
    tag: "Interior design e ampliamento",
    summary:
      "Ampliamento del 30% della volumetria e nuovo concept illuminotecnico: 'cascate di luce' e parquet rovere naturale.",
    body: [
      "Design degli interni con nuovo concept di illuminazione e riprogettazione degli ambienti in seguito a un ampliamento del 30% della volumetria, per gestire meglio gli spazi di un appartamento all'origine angusto e poco illuminato.",
      "L'ampliamento permette di ingrandire il salotto e trasferire la cucina in quella che era una terrazza poco utilizzata. Il progetto illuminotecnico crea 'cascate di luce' dalle pareti verticali e orizzontali, in dialogo con il calore del parquet in rovere naturale.",
    ],
    cover: bs,
    alt: "Interni dell'Appartamento BS a Sassari",
  },
];

export const highlightProjects = projects.filter((p) => p.highlight).slice(0, 4);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
