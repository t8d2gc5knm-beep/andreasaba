# CONTENT EXTRACTION — architettosaba.it

**Cliente:** Andrea Saba Architetto — Sassari
**Pagine analizzate:** 30 (1 link rotto, 1 404)
**Data audit:** 23/06/2026
**Auditor:** BD Media

---

## PAGINE INACCESSIBILI / DINAMICHE

| URL | Status | Note |
|---|---|---|
| `/progetti-architetto-sassari/casa-ehj.html` | **404** | Linkata dalla pagina "Cosa posso fare per te" ma non esiste. Link rotto. |
| `/component/users/login.html?Itemid=101` | Login form Joomla | Componente dinamico, area utente. Non rilevante per audit vetrina. |
| Form WhatsApp `/wa.me/3493901873` | Esterno | Reindirizza a WhatsApp Web/App. |

**Note:** nessuna pagina richiede autenticazione. Tutte le pagine pubbliche sono state recuperate via static fetch (Joomla server-rendered).

---

## STRUTTURA GLOBALE COSTANTE (presente su TUTTE le pagine)

### Header (top, su tutte le pagine)
- **Logo:** `/images/architetto-saba-sassari.png` (alt: "architettosaba.it") — link a home
- **Menu principale (7 voci):**
  1. HOME → `/`
  2. PROFILO → `/chi-sono.html`
  3. STUDIO → `/lo-studio.html`
  4. COSA POSSO FARE PER TE → `/ristrutturazioni-progettazioni-sassari.html`
  5. PROGETTI → `/progetti-architetto-sassari.html`
  6. BLOG → `/blog.html`
  7. CONTATTI → `/contatti.html`
- **Social bar:** Facebook, LinkedIn, Instagram (URL diretti, NON icone — vedi flag in anomalie)
- **Search:** label "Cerca"
- **Sign In:** link a `/component/users/login.html?Itemid=101` ← Joomla user component

### Footer (bottom, su tutte le pagine)
- **Logo bianco:** `/images/architetto-saba-sassari-bianco.png` (alt: "architetto saba sassari bianco")

**Colonna INFO (testo esatto):**
> Studio di Architettura **Andrea Saba Architetto**: Progettazione, ristrutturazione, e costruzione di immobili residenziali.
> Servizio chiavi in mano con imprese edili strutturate.
> Operiamo in tutto il Nord Sardegna: Sassari, Alghero, Castelsardo, Sorso, Porto Torres, Stintino, Olbia, Tempio

**Colonna CONTATTI (testo esatto):**
> T. +393493901873
> email info@architettosaba.it (mailto: `andrea@architettosaba.it` ← anomalia, vedi sotto)
> Viale Dante, 36b
> Sassari

**Social footer:** Facebook, LinkedIn, Instagram (testo `fab fa-facebook` non risolto)

**Badge:** `/images/architetto-saba-vincitore-houzz.png` (alt: vuoto, manca!)

**Legal:**
- Privacy Policy → `https://app.legalblink.it/api/documents/65fb06d5efb232001aa9b26d/privacy-policy-per-siti-web-o-e-commerce-it`
- Cookie Policy → URL MALFORMATO: `https://www.architettosaba.it/app.legalblink.it/...` (broken — vedi flag)

**Copyright:** `© 2026 Andrea Saba Architetto | Sassari | P.I. 02543070904`

### Mobile bar (presente in fondo HTML, pre-rendered duplicato)
Replica menu + telefono + email + social

---

# 1. HOMEPAGE — `/`

**Meta title:** "Architetto Andrea Saba - Progettazioni e Ristrutturazioni | Sassari"

### Struttura sezioni (top → bottom)

1. Header globale
2. Hero (titolo + sottotitolo, no immagine hero visibile nello scrape — probabile slider o video CSS-bg)
3. Foto Andrea Saba + intro personale + CTA "QUALCOSA DI ME"
4. Sezione servizi (4 card)
5. Sezione progetti (14 cover)
6. Footer globale

### TESTI

**H1 (titolo hero):**
> progettazione | costruzione ristrutturazione

**Sottotitolo hero:**
> LA TUA CASA CHIAVI IN MANO

*(NB: il titolo è ripetuto due volte con varianti minime — `progettazione | costruzione ristrutturazione` e `progettazione | costruzione | ristrutturazione`. Probabile bug di duplicazione contenuto o template con due slide identiche.)*

**H2 sezione profilo:** "ANDREA SABA Architetto"

**Body intro (testo esatto):**
> Mi chiamo **Andrea** e sono un Architetto.
> Benvenut* nel mio sito web, uno spazio in cui ti racconto chi sono, come lavoro e come posso aiutarti a progettare la soluzione abitativa che desideri.

**Body sezione "COSA POSSO FARE PER TE":**
> Seguiamo **passo dopo passo ogni progetto** dal sopralluogo, con una **consulenza gratuita** iniziale, passando per la **scelta dell'impresa** attraverso l'**analisi economica** dei preventivi in base al budget del committente, la conseguente **progettazione preliminare**, la presentazione delle **pratiche necessarie** in comune, fino alla **direzione lavori** seguendo in maniera costante l'impresa in tutte le fasi di realizzazione fino alla realizzazione finale.
> Sono supportato da diverse imprese fidelizzate, con oltre 20 anni di esperienza diretta sul campo edile.

**H4 card servizi (4):**
- CONSULENZE IMMOBILIARI — "Partiamo con un sopralluogo gratuito per capire le tue richieste e stabilire una strategia per la ristrutturazione"
- PROGETTAZIONE ARCHITETTONICA — "Possiamo darti consigli su come impostare il tuo progetto in base alle tue esigenze e ciò che desideri"
- CONSULENZA ECONOMICA — "Eseguiamo una stima dei lavori tramite redazione di un computo metrico e di un preventivo chiavi in mano"
- DIREZIONE LAVORI — "Realizziamo un progetto su misura per te che seguiamo passo dopo passo fino alla sua realizzazione finale"

**H3 sezione progetti:** "PROGETTI"

**CTA in homepage:**
- "QUALCOSA DI ME" → `http://architettosaba.it/chi-sono.html`

### MEDIA

| URL | Alt | Tipo | Note |
|---|---|---|---|
| `/images/architetto-saba-sassari.png` | architettosaba.it | logo | Header |
| `/images/2023/11/25/architetto-andrea-saba.jpg` | (vuoto) | foto profilo | Sezione "ANDREA SABA" |
| `/images/2023/12/02/consulenze-immibiliari-sassari.png` | CONSULENZE IMMOBILIARI | icon | typo nel filename: "immibiliari" |
| `/images/2023/12/05/progettazione-preliminare-casa1.png` | PROGETTAZIONE ARCHITETTONICA | icon | |
| `/images/2023/12/02/investimenti-immobiliari.png` | CONSULENZA ECONOMICA | icon | |
| `/images/2023/12/02/direzione-lavori-edili.png` | DIREZIONE LAVORI | icon | |
| `/images/showroom-sarda-infissi/showroom-si-1.jpg` | SHOWROOM SARDA INFISSI | cover progetto | |
| `/images/complesso-residenziale-oristano/enscape_oristano-7.jpg` | COMPLESSO RESIDENZIALE ORISTANO | cover progetto | |
| `/images/casa-ky/casa-ky-1.jpg` | CASA KY | cover progetto | |
| `/images/bnb-il-verdone/b-b-il-verdone-1.jpg` | B&B IL VERDONE | cover progetto | |
| `/images/appartamento-mc/appartamento-mc-1.jpg` | APPARTAMENTO MC | cover progetto | |
| `/images/2024/01/02/progetto--angves.png` | ATTICO AV | cover progetto | doppio trattino in URL |
| `/images/casa-zp/casa-zp-10.jpeg` | APPARTAMENTO ZP | cover progetto | |
| `/images/casa-ej/casa-ej-2.jpg` | CASA EJ | cover progetto | |
| `/images/2023/12/01/progetto-architetto-saba-sassari-pef.png` | CASA P&F | cover progetto | |
| `/images/2023/12/01/progetto-architetto-saba-sassari-av.png` | CASA AV | cover progetto | |
| `/images/2023/12/01/progetto-architetto-saba-sassari-mv.png` | APPARTAMENTO MV | cover progetto | |
| `/images/2023/12/01/progetto-architetto-saba-sassari-mgc.png` | CASA MGC | cover progetto | |
| `/images/2023/12/01/progetto-architetto-saba-sassari-dc.png` | CASA EDC-ET | cover progetto | |
| `/images/2023/12/01/progetto-architetto-saba-sassari-bs.png` | APPARTAMENTO BS | cover progetto | |

> **NB:** Le dimensioni in pixel delle immagini non sono ricavabili dal fetch HTML statico — il template non specifica width/height nei tag `<img>`. Sarebbe necessario un pass automatico con HEAD requests o `<head>` parsing per recuperarle.

### Micro-copy
- Label menu mobile: "Menu"
- Search: "Cerca"
- Sign In: "Sign In"

---

# 2. PROFILO — `/chi-sono.html`

**Meta title:** "PROFILO"

### Struttura sezioni (top → bottom)
1. Header globale
2. Quote heading
3. Foto Andrea + bio
4. CTA "SCRIVIMI"
5. Sezione TEAM (quote + intro)
6. 4 card team
7. Footer globale

### TESTI

**H2 (quote hero, citazione iniziale):**
> "L'essere umano può creare tutto ciò che riesce ad immaginare"
> — Napoleon Hill

**H1:** "ANDREA SABA Architetto - fondatore"

**Body bio (testo esatto):**
> Sono Andrea Saba, sono un architetto, mi trovo a Sassari ma opero in tutto il nord Sardegna. Ho conseguito la **Laurea magistrale in Architettura nel 2012** presso la Facoltà Di Architettura di Alghero, dopo un anno di esperienza all'estero a **Madrid nel 2009** e a **Lisbona nel 2011**. Ho iniziato il mio percorso professionale a fianco di *Sebastiano Gaias* dello Studio Gaias a Macomer e Cagliari. Dopo un paio d'anni di tirocinio e una grande crescita professionale presso il suo studio, ho aperto a Sassari lo studio **Andrea Saba Architetto.**

> **Aiutare le persone a realizzare la casa dei propri sogni** è la mia missione.
> La grande passione per l'architettura, l'interior design e le relazioni umane mi hanno portato a scegliere di dedicarmi totalmente nella **realizzazione di progetti di costruzione e ristrutturazione chiavi in mano** di immobili residenziali per poter aiutare le persone a trovare le soluzioni migliori alle loro esigenze abitative.

> **Da più di 10 anni** mi occupo di aiutare le persone a progettare le loro case, o aiutarle a rimetterle a nuovo secondo i propri gusti e necessità, attraverso la strategia migliore sia a livello estetico che economico, **con l'aiuto di imprese di fiducia strutturate e collaudate**.
> Attraverso una forte partnership che ci collega con imprese, fornitori di materiali e prodotti riusciamo infatti ad offrire un **servizio chiavi in mano** che si occupa di ogni aspetto della realizzazione del progetto.

**CTA principale:** "SCRIVIMI" → `https://wa.me/3493901873`

**Sezione TEAM — citazione:**
> "Il lavoro di squadra è la capacità di lavorare insieme verso una visione comune. La capacità di dirigere la realizzazione individuale verso degli obiettivi organizzati. È il carburante che permette a persone comuni di raggiungere risultati non comuni."
> — Andrew Carnegie

**Body sezione TEAM:**
> Crediamo fortemente nel valore del potere del lavoro di squadra. Per questo collaboriamo con diversi professionisti selezionati con cui abbiamo un rapporto di fiducia ed una collaborazione consolidata ormai da anni.
> Le più grandi storie di successo, i più grandi artisti, atleti, e ovviamente le più grandi imprese ci trasmettono sempre che qualsiasi grande risultato deriva da un lavoro congiunto di una grande squadra, di uno straordinario team di persone che insieme lottano e lavorano assieme per una visione comune.
> La forza di ogni grande team è data dall'**unione di differenti talenti** in un'unica entità, che benché diversa al suo interno porta avanti dei valori comuni.
> La condivisione e l'integrità generata dal fatto che ognuno dà all'altro quello che porta dentro di se sebbene ognuno con una sua particolare caratteristica.
> Proprio come in un'orchestra con differenti strumenti crea una sinfonia unica che crea **ARMONIA** e **ASSONANZA**. Niente può battere il lavoro di una grande squadra!

**Card team (4):**
- **ALBERTO GANAU** — Ingegnere strutturista
- **DANIELA SOTGIU** — Geometra efficientamento energetico
- **PACIFICA ANDRISANI** — Architetto – grafica
- **CARLO CARIA** — Architetto – grafico renderista

### MEDIA

| URL | Alt | Tipo |
|---|---|---|
| `/images/2023/12/09/architetto-andrea-saba.jpeg` | (vuoto) | foto profilo grande |
| `/images/2023/12/22/alberto-ganau-ingegnere.jpg` | (vuoto) | team |
| `/images/2023/12/22/daniela-sotgiu-geometra.jpg` | (vuoto) | team |
| `/images/2023/12/22/pacifica-andrisani-architetto.jpg` | (vuoto) | team |
| `/images/carlo-caria-architetto-grafico-renderista.jpg` | (vuoto) | team |

---

# 3. STUDIO — `/lo-studio.html`

**Meta title:** "STUDIO"

### Struttura sezioni
1. Header globale
2. Quote heading
3. Intro studio
4. Tabs "Mission" / "Vision" (Helix Ultimate sppb tabs)
5. H2 "I VALORI DELLO STUDIO"
6. 4 card valori
7. CTA
8. Quote finale Stephen Covey
9. Footer globale

### TESTI

**H2 quote heading:**
> "L'immaginazione porta a crederci, il progetto a lavorarci per renderlo realtà."

**Body intro:**
> Lo **Studio Andrea Saba Architetto** è orientato principalmente nella progettazione, costruzione, ristrutturazione, ampliamento e riqualificazione di immobili. In particolare siamo specializzati nella realizzazione di **ristrutturazioni chiavi in mano su misura** per ogni tipologia di esigenze dei nostri clienti.

**Tab Mission (testo):**
> Aiutare le persone a realizzare la casa che hanno sempre desiderato.
> Ricerchiamo l'eccellenza nella progettazione e nella realizzazione stessa del progetto per far vivere le persone in salute non solo dal punto di vista fisico ma specialmente da quello emotivo e mentale. Avere una vita migliore passa spesso dal luogo più intimo per antonomasia, ossia la propria casa, luogo dove ci sentiamo bene con noi stessi, al sicuro, protetti e felici.

**Tab Vision (testo):**
> In una vita sempre più caratterizzata dalla frenesia e dalla dedizione al lavoro, spesso la casa non è il luogo che viviamo di più. Crediamo invece che sia sicuramente lo spazio più importante per l'essere umano e che quel poco tempo di qualità che riusciamo a dedicare ai nostri cari lo dobbiamo vivere in uno spazio di altrettanta qualità. In un ambiente quanto più gradevole perché progettato seguendo le esigenze e i desideri di chi lo abita.
> Crediamo che insieme possiamo valorizzare e riqualificare il patrimonio urbanistico proprio in questa maniera: ristrutturando l'esistente e progettando il nuovo, per migliorare lo status quo e contribuire a costruire un futuro migliore.

**Sotto-tab body:**
> Il nostro obiettivo è quello di **offrire un servizio d'eccellenza** per quanto riguarda sia la parte tecnica, ma anche quella emotiva e soprattutto etica.
> Crediamo in un approccio al progetto che considera inanzitutto i **bisogni del committente**, in quanto si affida a noi per realizzare il **sogno di una casa** come ha sempre desiderato e sentiamo in questo una grande responsabilità nel rispondere alle **esigenze dell'abitare delle persone**.

**H2:** "I VALORI DELLO STUDIO"

**H4 card valori (4):**

1. **PARTECIPAZIONE** — *"Mettersi insieme è un inizio, rimanere insieme è un progresso, lavorare insieme un successo." (Henry Ford)*
   > Crediamo nel progetto come strumento di trasformazione dell'abitare e siamo convinti che un dialogo attento fra progettista e committente sia la chiave giusta per ottenere il risultato ottimale. Nel nostro studio il committente non è considerato esclusivamente in quanto tale, ma diventa parte integrante del processo di progettazione e realizzazione dello spazio abitativo, partecipando ad ogni fase del progetto.

2. **INTEGRITÀ** — *"L'integrità – ossia l'agire in modo aperto, onesto e coerente – distingue le persone capaci di prestazioni eccellenti in ogni tipo di lavoro." (Daniel Goleman)*
   > Crediamo fortemente nella correttezza verso tutte le figure in gioco nel processo di realizzazione del progetto, dal committente all'impresa, dall'amministrazione comunale ai fornitori, dalle normative del regolamento edilizio alle procedure di costruzione. Ci teniamo nel far si che ogni aspetto del cantiere venga affrontato in maniera seria e profonda eliminando ogni superficialità e compromesso poco onorevole.

3. **TRASPARENZA** — *"L'ingrediente più importante nella ricetta del successo è la chiarezza, perché la trasparenza crea fiducia." (Denise Morrison)*
   > Crediamo nella comunicazione efficace e nella possibilità di trasferire ogni informazione in maniera chiara e tempestiva ai nostri committenti. Qualsiasi variante o modifica ci troviamo ad affrontare durante la fase di progettazione e direzione lavori viene immediatamente valutata a tavolino con le parti in gioco al fine di poter trovare un'eventuale versione di maggior successo per il progetto ed una soluzione ad ogni problematica.

4. **ENTUSIASMO** — *"Un entusiasmo sfolgorante, corroborato da uno spirito di cavalleria e perseveranza, è la qualità che spiana la strada verso il successo." (Dale Carnegie)*
   > Crediamo che l'entusiasmo sia la chiave di ogni successo.
   > Siamo convinti che sia fondamentale approcciarci al progetto e soprattutto ai nostri committenti con un atteggiamento mentale fortemente positivo. L'attitudine vincente per noi è quella di trovare una soluzione ad ogni problema.
   > Ogni difficoltà rappresenta un'opportunità di crescita se vista con la giusta prospettiva.
   > Sono proprio gli ostacoli che ci permettono di raggiungere livelli sempre più alti e siamo grati anche alle situazioni più complesse proprio perché le interpretiamo come sfide per poter dimostrare di che pasta siamo fatti.

> **NB anomalia card 4:** filename `etica-2.png` ma label "ENTUSIASMO" — incongruenza naming asset.

**Micro-copy CTA tab:** "Continua a leggere" (presente sotto ogni card, ma le card valori espandono inline, non linkano)

**CTA principale:** "RICHIEDI LA CONSULENZA GRATUITA" → `http://architettosaba.it/contatti.html`

**Quote finale (testo esatto):**
> "Tutte le cose vengono create due volte. C'è una prima creazione mentale, ed una seconda creazione fisica in tutte le cose. Devi essere certo che il progetto, la prima creazione, sia davvero ciò che desideri, e di aver pensato ad ogni cosa. Poi metti il tutto in mattoni e malta. Ogni giorno vai al cantiere e tiri fuori il progetto per stilare il piano di lavoro della giornata. Inizi con in mente la fine."
> — Stephen Covey, *Le 7 regole per avere successo*.

### MEDIA

| URL | Alt | Tipo |
|---|---|---|
| `/images/2024/03/26/partecipazione-2.png` | PARTECIPAZIONE | icon valore |
| `/images/2024/03/26/integrita-2.png` | INTEGRITÀ | icon valore |
| `/images/2024/03/26/trasparenza-2.png` | TRASPARENZA | icon valore |
| `/images/2024/03/26/etica-2.png` | ENTUSIASMO | icon valore (filename ≠ label) |

---

# 4. COSA POSSO FARE PER TE — `/ristrutturazioni-progettazioni-sassari.html`

**Meta title:** "COSA POSSO FARE PER TE"

### Struttura sezioni
1. Header globale
2. H2 titolo pagina
3. Body intro (uguale a homepage)
4. 4 card servizi espandibili con body lungo
5. CTA
6. Quote Stephen Covey
7. H3 PROGETTI (15 cover incl. CASA EHJ rotta)
8. Footer globale

### TESTI

**H2:** "COSA POSSO FARE PER TE"

**Body intro:** identico alla homepage (ripetuto verbatim)

**Card 1 — CONSULENZE IMMOBILIARI (espansa):**
> Tramite un primo sopralluogo con una consulenza gratuita, abbiamo la possibilità di darti delle prime indicazioni su ciò che vorresti realizzare in base alle tue esigenze. Ci faremo una chiacchierata informale per capire quali sono le tue richieste e quali possono essere le soluzioni migliori e la strada da percorrere. Mi interesso anche di consigliare alle persone operazioni immobiliari che permettono di valutare l'acquisto e la ristrutturazione di un appartamento per poter capire se sia un buon affare o comunque carpirne il potenziale inespresso.
> Se stai acquistando casa, sarà necessario raccogliere tutta la documentazione dell'immobile tramite un accesso agli atti presso il Comune di appartenenza, in modo da poter verificare la regolarità della casa ed evitare sorprese come ad esempio lìinsorgenza di abusi o difformità di sorta dell'immobile sucessivamente all'acquisto. Spesso infatti le agenzie immobiliari si basano solo sulla documentazione catastale, mentre invece la stessa deve essere conforme anche a quella urbanistica, ossia la documentazione in possesso del Comune.

> ⚠️ **Typo:** "lìinsorgenza" (apostrofo errato), "sucessivamente" (manca s).

**Card 2 — PROGETTAZIONE ARCHITETTONICA (espansa):**
> All'affidamento dell'incarico si può procedere con primo rilievo di massima in base all'idea di progetto su una planimetria con la quale prendere le prime misurazione per un capitolato di massima che definisce le lavorazioni necessarie alla realizzazione della ristrutturazione. Elemento fondamentale per poter avere dei preventivi sui costi delle opere quanto più precisi ed evitare quindi sorprese in corso d'opera. Spesso infatti succede che le imprese stilino preventivi sui costi dei lavori senza un computo, ossia senza un'idea chiara di quali siano le lavorazioni stimando gli oneri "a corpo" o a mq (per non dire a occhio, o a naso), e questo poi porta a trovarsi con inaspettati lavori extra che non erano previsti e quindi non calcolati nella spesa iniziale, portando il committente inevitabilmente fuori budget. Si capisce dunque l'importanza di un approccio preliminare tramite una consulenza tecnica ed un calcolo quanto più preciso delle lavorazioni in essere a misura. Ci occuperemo noi di questo proprio per poter iniziare col piede giusto!

**Card 3 — CONSULENZA ECONOMICA (espansa):**
> Lo studio collabora da più di 10 anni con imprese edili strutturate. In questo periodo infatti abbiamo potuto constatarne l'affidabilità, la serietà, e soprattutto la competenza nell'eseguire i lavori a regola d'arte e a dare assistenza nel post lavori. Una volta stilato il computo di massima con le lavorazioni necessarie calcolate quanto più a misura, provvederemo ad eseguire dei sopralluoghi con più imprese, in modo che, computo metrico alla mano, possano dopo aver visionato l'immobile ed accertato i lavori da eseguire, stilare dei preventivi che ci consentiranno di scegliere l'impresa più adatta per noi sia in base all'aspetto economico in relazione al budget disponibile, che anche all'impressione personale che ti avrà fatto l'impresa stessa.
> In questa maniera non dovrà occuparsi di ricercare imprese senza conoscerne l'effettiva efficienza, delegando a noi il compito di contattarle e fissare gli appuntamenti.
> [continua con paragrafo molto lungo sui vantaggi del singolo interlocutore — vedi fetch originale, ~400 parole]

**Card 4 — DIREZIONE LAVORI (espansa):**
> Il progetto. Il punto di partenza fondamentale spesso sottovalutato perché si pensa di poter fare da se, specialmente se si devono fare solo piccole modifiche, magari abbattere qualche tramezzo o rifare solamente i bagni e i pavimenti. La verità è che avere al proprio fianco un professionista che vi aiuta nelle scelte progettuali o a cui addirittura affidarsi totalmente per la progettazione degli ambienti abitativi è di fondamentale importanza per la corretta riuscita della ristrutturazione...
> [continua, ~350 parole]

**CTA:** "RICHIEDI LA CONSULENZA GRATUITA" → `http://architettosaba.it/contatti.html`

**Quote Stephen Covey:** identico a quella della pagina STUDIO.

### MEDIA
Stesso pattern delle 4 icone servizi della homepage + tutti i 15 thumbnail progetti (incluso CASA EHJ con URL rotto).

---

# 5. PROGETTI — `/progetti-architetto-sassari.html`

**Meta title:** "PROGETTI"

### Struttura sezioni
1. Header globale
2. H2 "PROGETTI"
3. Griglia 14 cover (CASA EHJ ASSENTE da questo indice)
4. Footer globale

### TESTI
**H2:** "PROGETTI"

### MEDIA
14 thumbnail cover (uguali alla homepage ma ordine diverso: APPARTAMENTO ZP è primo qui).

> 🚨 **ANOMALIA CRITICA:** la pagina indice ufficiale "Progetti" mostra **14 progetti**. La pagina "Cosa posso fare per te" mostra **15 progetti** (include CASA EHJ). Ma `/progetti-architetto-sassari/casa-ehj.html` restituisce **404**. Cioè: link a un progetto fantasma da una pagina, e il progetto dell'altra pagina non compare nell'indice ufficiale. Inconsistenza di catalogo.

---

# 6. BLOG — `/blog.html`

**Meta title:** "BLOG"

### Struttura sezioni
1. Header globale
2. H2 "BLOG"
3. Lista 9 articoli (titolo + autore + excerpt + "Leggi tutto"/"Continua a leggere")
4. Footer globale

### TESTI
**H2:** "BLOG"

**Lista articoli (9 in ordine cronologico inverso):**

1. **Edilizia libera e non: cosa si può fare davvero senza pratica edilizia?** — Andrea Saba — `/blog/edilizia-libera-e-non-cosa-si-può-fare-davvero-senza-pratica-edilizia.html`
2. **Come valorizzare i soffitti alti: soluzioni pratiche e idee...** — Andrea Saba — `/blog/come-valorizzare-i-soffitti-alti-soluzioni-pratiche-e-idee-per-rendere-gli-spazi-accoglienti-ed-efficienti.html`
3. **La prima cosa da fare quando vuoi acquistare un immobile** — Andrea Saba
4. **Stai cercando casa? Ecco 3 errori da evitare (più uno che non ti aspetti)** — Andrea Saba
5. **3 Validissimi motivi per scegliere una casa ristrutturata pari al nuovo** — Andrea Saba
6. **7 punti per valutare correttamente un immobile da ristrutturare** — Arch. Andrea Saba
7. **Ristrutturare il bagno: Finestra dentro la doccia si o no?** — Arch. Andrea Saba
8. **La scelta giusta per il tuo pavimento: Parquet o gres porcellanato?** — Arch. Andrea Saba
9. **10 consigli utili per ristrutturare casa** — Arch. Andrea Saba

> **NB:** firma autore incoerente — alterna "Andrea Saba" e "Arch. Andrea Saba" tra articoli più recenti e più vecchi. URL con caratteri non-ASCII (`è`, `ù`, `?`) — SEO-unfriendly e fragili.

**Micro-copy:**
- "Leggi tutto …" (articoli recenti)
- "Continua a leggere" (articoli legacy)

---

# 7. CONTATTI — `/contatti.html`

**Meta title:** "CONTATTI"

### Struttura sezioni
1. Header globale
2. H2 "PARLIAMONE"
3. 3 metodi di contatto con CTA
4. Footer globale

### TESTI

**H2:** "PARLIAMONE"

**H6 + link metodi contatto (3):**
1. **Chiamami** — `+393493901873` (link tel)
2. **Mandami una email** — `info@architettosaba.it` (mailto: `andrea@architettosaba.it` ← anomalia)
3. **Scrivimi su WhatsApp** — `https://wa.me/3493901873`

**CTA principale:** "INVIA UN MESSAGGIO" → `https://wa.me/3493901873`

### MEDIA
Nessuna immagine specifica oltre header/footer.

> 🚨 **Anomalia critica pagina CONTATTI:** non c'è form di contatto. Solo 3 link. Per uno studio professionale, l'assenza di form (con lead capture, GDPR consent, eventuale automazione) è una falla strategica enorme. Tutti i lead passano da WhatsApp o telefono → impossibile tracciare conversioni, attribuzione, ROI campagne.

---

# 8. SCHEDE PROGETTO (14 accessibili + 1 404)

**Pattern strutturale uniforme:**
1. Header globale
2. Hero image (decorativa, riusata `/images/2023/12/02/consulenze-immibiliari-sassari.png` su TUTTE le schede)
3. H6 titolo progetto
4. Immagine principale
5. Body descrittivo (bold tag tipo "**Ristrutturazione completa e interior design**" + paragrafi)
6. Caption città | anno
7. Gallery thumbnail (4-13 immagini)
8. Footer globale

> 🚨 **Anomalia template progetto:** L'hero image è la STESSA su tutte e 14 le schede (`consulenze-immibiliari-sassari.png`) — risparmio template che indebolisce visivamente ogni scheda progetto.

### 8.1 APPARTAMENTO ZP
- **H6:** APPARTAMENTO ZP
- **Tag:** Ristrutturazione completa e interior design
- **Body:** Intervento di ristrutturazione completa volto a trasformare ambienti chiusi e poco luminosi in spazi contemporanei, fluidi e accoglienti. La nuova distribuzione interna è stata studiata per migliorare la percezione dello spazio e della luce naturale, mentre materiali, arredi e illuminazione sono stati progettati in modo coordinato per creare un'atmosfera armoniosa e funzionale.
- **Caption:** SASSARI - 2024
- **Gallery:** 13 immagini (casa-zp-1.jpg → casa-zp-14.jpeg) — mix .jpg/.jpeg

### 8.2 SHOWROOM SARDA INFISSI
- **H6:** SHOWROOM SARDA INFISSI
- **Tag:** Progetto showroom e interior design
- **Body:** Progettazione completa di uno showroom dedicato al mondo dell'edilizia, delle ristrutturazioni e dell'interior design. L'intervento ha previsto lo sviluppo del layout espositivo, dei percorsi interni e della valorizzazione dei diversi ambiti merceologici: pavimentazioni, rivestimenti, arredo bagno e infissi. Il progetto è stato studiato per creare uno spazio funzionale, riconoscibile e coerente con l'identità aziendale.
- **Caption:** SASSARI | In corso
- **Gallery:** 7 immagini

### 8.3 COMPLESSO RESIDENZIALE ORISTANO
- **H6:** COMPLESSO RESIDENZIALE ORISTANO
- **Tag:** Nuova costruzione residenziale
- **Body:** Progetto di un complesso residenziale composto da 10 unità abitative indipendenti, sviluppato in collaborazione con Studio Scanu Associati e GS Costruzioni. Lo studio ha curato lo sviluppo compositivo, architettonico e di interior design delle abitazioni, occupandosi della distribuzione degli spazi, delle scelte materiche e dello studio degli interni ed esterni. L'obiettivo progettuale è stato quello di realizzare abitazioni moderne, funzionali ed efficienti, pensate per offrire comfort abitativo e qualità architettonica.
- **Caption:** ORISTANO | In corso
- **Gallery:** 7 immagini (`enscape_oristano-1.jpg` → `-7.jpg`) — render Enscape, citato collaborazione

### 8.4 CASA KY
- **H6:** CASA KY
- **Tag:** Progetto di ristrutturazione e interior design
- **Body:** Intervento di ristrutturazione completa di un appartamento di 70 mq ad Alghero, realizzato in tempi estremamente rapidi grazie a una pianificazione accurata e a un coordinamento preciso delle lavorazioni. Il progetto ha interessato la ridefinizione degli spazi interni, il rinnovo completo delle finiture e la progettazione dell'arredo su misura, con particolare attenzione alla cucina e alla funzionalità degli ambienti. L'intervento è stato sviluppato per una committenza internazionale, seguendo tutte le fasi progettuali e operative in lingua inglese.
- **Caption:** ALGHERO | 2025
- **Gallery:** 7 immagini

### 8.5 B&B IL VERDONE
- **H6:** B&B IL VERDONE
- **Tag:** Ristrutturazione e riqualificazione energetica
- **Body:** Progetto di ristrutturazione e riqualificazione energetica di un edificio di circa 200 mq destinato a struttura ricettiva. L'intervento ha previsto la realizzazione di cinque camere con bagno privato e spazi comuni dedicati al B&B, oltre a un appartamento indipendente per i proprietari. Grande attenzione è stata dedicata alla sostenibilità ambientale, attraverso l'installazione di impianto fotovoltaico, solare termico e sistema di fitodepurazione delle acque reflue.
- **Caption:** USINI | 2025
- **Gallery:** 8 immagini

### 8.6 APPARTAMENTO MC
- **H6:** APPARTAMENTO MC
- **Tag:** Accorpamento, ristrutturazione completa e interior design
- **Body:** Intervento di accorpamento di due unità immobiliari trasformate in un'unica abitazione ampia e funzionale nel centro di Sassari. La ristrutturazione ha previsto una completa ridefinizione distributiva degli ambienti, il rifacimento degli impianti, dei pavimenti, degli intonaci e dei bagni, oltre all'inserimento di nuovi infissi e a un attento studio illuminotecnico. Particolare attenzione è stata dedicata all'ottimizzazione degli spazi e alla qualità della luce naturale e artificiale.
- **Caption:** SASSARI | 2025
- **Gallery:** 7 immagini

### 8.7 ATTICO AV (`casa-angeves.html`)
- **H6:** ATTICO AV
- **Tag:** Ristrutturazione completa e interior design
- **Body:** Ristrutturazione completa di un attico ad Alghero, caratterizzato da una nuova distribuzione degli spazi e da un importante intervento sulla zona living. La vecchia veranda è stata trasformata in un ampio ambiente panoramico, valorizzato da grandi superfici vetrate e da un'attenta progettazione della luce naturale. Materiali, finiture e soluzioni tecniche sono stati selezionati per creare ambienti contemporanei, luminosi ed eleganti.
- **Caption:** ALGHERO | 2024
- **Sotto-progetti inclusi (in stessa pagina!):**
  - **BILOCALE AV** — Tag: Frazionamento, ristrutturazione completa e interior design — ALGHERO | 2024
  - **BILOCALE A** (gallery only)
  - **BILOCALE B** (gallery only)
  - **TRILOCALE AV** (gallery only)
- **Gallery:** ~23 immagini distribuite tra i sotto-progetti

> 🚨 **Anomalia:** la pagina "ATTICO AV" contiene di fatto 4 progetti distinti (attico + bilocale + 2 bilocali + trilocale) compressi in una sola scheda. Confonde la fruizione e la SEO.

### 8.8 CASA EJ
- **H6:** CASA EJ
- **Tag:** Ristrutturazione completa e interior design
- **Body:** Progetto di ristrutturazione di una residenza nella campagna di Alghero, sviluppato per una giovane coppia trasferitasi dall'estero. L'intervento ha coinvolto sia gli spazi interni che gli esterni, con una trasformazione completa dell'immobile: ricostruzione parziale della copertura, ridefinizione dei prospetti e inserimento di nuove aperture per valorizzare la luce naturale. Gli interni combinano elementi contemporanei e dettagli vintage, con pavimentazioni in cementine effetto anticato e una nuova organizzazione degli ambienti studiata per creare spazi luminosi e accoglienti.
- **Caption:** ALGHERO | 2023
- **Gallery:** 4 immagini RENDER (cartella `casa-ehj`!) + 9 immagini REALIZZAZIONE

> 🚨 **Anomalia:** "CASA EJ" carica immagini render dalla cartella `casa-ehj/...` — possibile collegamento col progetto fantasma 404. Suggerisce che CASA EHJ è in realtà CASA EJ (forse rinominato), o che esistono due progetti collegati confusi.

### 8.9 CASA P&F
- **H6:** CASA P&F
- **Tag:** (nessun tag bold)
- **Body:** Progetto di ristrutturazione di un appartamento ad Alghero. Il progetto riguarda la ristrutturazione completa di un appartamento di 50 mq nel centro di Alghero, con risanamento conservativo del solaio e mantenimento del pavimento originale esistente in graniglia mediante accurata levigatura e lucidatura. Gli ambienti acquistano nuova luce tramite il rinnovamento completo degli spazi, la realizzazione di due camere da letto, l'ampliamento e la ristrutturazione del bagno, la realizzazione di un controsoffitto in cartongesso come elemento di illuminazione e realizzazione di un impianto di condizionamento canalizzato che serve tutto l'appartamento tramite le bocchette di areazione del controsoffitto. Infissi esterni ed interni anch'essi rinnovati con porte moderne bianco laccato e finestre in pvc bianco ad alta prestazione termica.
- **Caption:** ALGHERO | 2022
- **Gallery:** 4 immagini

### 8.10 CASA AV (`appartamento-av.html`)
- **H6 in pagina:** CASA AV (ma meta title: APPARTAMENTO AV)
- **Tag:** restyling completo (in body, no bold tag)
- **Body:** Grazie ad un **restyling completo** in chiave moderna e luminosa l'appartamento viene completamente rinnovato. Cucina e soggiorno vengono uniti per realizzare un ampio **open space**. Il rifacimento del pavimento in gres porcellanato Marazzi dona una finitura di alta qualità. L'ampliamento e ridistribuzione degli spazi continuano con il rifacimento completo del bagno in chiave moderna con gres effetto marmo. **La controsoffitatura in cartongesso** con illuminazione tramite **faretti ad incasso e strip led** conferisce inoltre ai nuovi ambienti un'illuminazione di gran classe in chiave contemporanea.
- **Caption:** SASSARI | 2022
- **Gallery:** 6 immagini

> 🚨 **Anomalia naming:** URL = `appartamento-av.html`, meta-title = "APPARTAMENTO AV", H6 visibile = "CASA AV". Tre denominazioni diverse per lo stesso progetto.

### 8.11 APPARTAMENTO MV
- **H6:** APPARTAMENTO MV
- **Tag:** Ristrutturazione completa e interior design
- **Body:** Progetto di restyling completo di un appartamento a Sassari, sviluppato attraverso una nuova organizzazione degli spazi in chiave moderna e luminosa. L'intervento ha previsto la creazione di un ampio open space soggiorno-cucina, il rifacimento delle pavimentazioni e la ristrutturazione completa del bagno. L'illuminazione integrata nei controsoffitti in cartongesso contribuisce a definire un'atmosfera contemporanea ed elegante.
- **Caption:** SASSARI | 2022
- **Gallery:** 8 immagini

### 8.12 CASA MGC
- **H6:** CASA MGC
- **Body:** Progetto di ristrutturazione di un appartamento a Sassari. L'appartamento era un trilocale, con un angolo cottura angusto e poco fruibile. La committenza aveva bisogno di spazi molto più ampi e luminosi. Attraverso opere di demolizioni e ricostruzioni abbiamo unito la cucina al soggiorno ed eliminato una camera da letto per realizzare un grande open space. Il rifacimento del pavimento in gres porcellanato effetto cemento dona una finitura di alta qualità con un colore tenue che ben si sposa con l'arredamento e la nuova cucina moderna progettata ad hoc da Scavolini. Anche il bagno è stato ristrutturato completamente compresi gli impianti, ed ampliato per renderlo più fruibile eliminando la vasca in favore di un piatto doccia walk-in ed un placcaggio con ceramiche Rondine di colore beige liscio e con effetto 3D nella doccia e davanti alle mensole per il lavabo. La controsoffitatura in cartongesso con illuminazione tramite faretti e la veletta con strip led conferisce inoltre ai nuovi ambienti un'illuminazione di gran classe in chiave contemporanea.
- **Caption:** SASSARI | 2021
- **Brand citati:** Scavolini, Rondine
- **Gallery:** 7 immagini

### 8.13 CASA EDC-ET (`casa-edc.html`)
- **H6 in pagina:** CASA EDC (etichetta indice: "CASA EDC-ET")
- **Body:** Progetto di ristrutturazione di un appartamento a Sassari. Pochi elementi per rinnovare totalmente una casa con un grande potenziale, ma poco valorizzata. Il progetto delinea così i nuovi spazi, attraverso l'ampliamento del soggiorno eliminando parte del corridoio e collegandolo alla cucina Scavolini. Elementi chiavi del progetto sono la completa ristrutturazione del bagno, la realizzazione di un secondo bagno, posa di parquet prefinito e rasatura delle pareti con conseguente pittura. Le finiture di alta qualità fornite da Porcelanosa sono state molto apprezzate dai committenti, così come i mobili bagno, i sanitari e la rubinetteria, anch'essi firmati Porcelanosa. Sono inoltre state sostituite tutte le porte con nuove porte bianco opaco in chiave moderna.
- **Caption:** SASSARI | 2021
- **Brand citati:** Scavolini, Porcelanosa
- **Gallery:** 6 immagini

### 8.14 APPARTAMENTO BS
- **H6:** APPARTAMENTO BS
- **Body:** Design degli interni con nuovo concept di illuminazione e riprogettazione degli ambienti in seguito ad un ampliamento del 30% della volumetria. Tutto il progetto parte dall'obiettivo di ampliare e gestire meglio gli spazi di un appartamento all'origine angusto e poco illuminato. Con la soluzione proposta e realizzata l'immobile viene rinnovato nella sua totalità con un intervento di ampliamento che permette di ingrandire il salotto e trasferire la cucina in quella che allora era un terrazzo poco utilizzato. Il progetto illuminotecnico permette di incrementare la luce con delle "cascate di luce" dalle pareti verticali ed orizzontali che delineano la spazialità interna. Interessante il dialogo fra il calore del legno scuro del pavimento in parquet rovere naturale e i tagli chiari di luce a soffitto e a parete.
- **Caption:** SASSARI | 2018
- **Gallery:** 5 immagini

### 8.15 CASA EHJ — ❌ 404
Linkato da pagina servizi con URL `/progetti-architetto-sassari/casa-ehj.html`. Pagina non esiste. Le immagini render dalla cartella `casa-ehj/...` però sono usate dentro CASA EJ.

**Mappa progetti per città e anno:**
| Progetto | Città | Anno |
|---|---|---|
| Showroom Sarda Infissi | Sassari | In corso |
| Complesso Residenziale Oristano | Oristano | In corso |
| Casa KY | Alghero | 2025 |
| B&B Il Verdone | Usini | 2025 |
| Appartamento MC | Sassari | 2025 |
| Appartamento ZP | Sassari | 2024 |
| Attico AV (+ bilocali + trilocale) | Alghero | 2024 |
| Casa EJ | Alghero | 2023 |
| Casa P&F | Alghero | 2022 |
| Casa AV | Sassari | 2022 |
| Appartamento MV | Sassari | 2022 |
| Casa MGC | Sassari | 2021 |
| Casa EDC | Sassari | 2021 |
| Appartamento BS | Sassari | 2018 |

---

# 9. ARTICOLI BLOG (9)

**Pattern strutturale uniforme:**
1. Header globale
2. H2 "BLOG"
3. Hero image articolo
4. H1 titolo articolo
5. Autore
6. Social share (FB / X / LinkedIn)
7. Body articolo (H2/H3 + paragrafi, bold + bullet)
8. Nav prec/succ
9. Related Articles (3 fissi: Valutazione immobile / Ristrutturare bagno / Pavimento parquet vs gres)
10. Footer globale

### 9.1 Edilizia libera e non
- **URL:** `/blog/edilizia-libera-e-non-cosa-si-può-fare-davvero-senza-pratica-edilizia.html` ⚠️ caratteri speciali
- **Hero:** `/images/2026/05/22/3 validissimi motivi per scegliere una casa ristrutturata pari al nuovo.png` ⚠️ SPAZI nel filename, e immagine reused di altro articolo
- **Autore:** Andrea Saba
- **Struttura interna (H2/H3 bold):** Cos'è l'edilizia libera? / Quali lavori rientrano? / Quando NON si è più in edilizia libera? / La CILA / La SCIA / L'errore più comune / La differenza vera / Conclusione
- **Lunghezza:** ~900 parole

### 9.2 Come valorizzare i soffitti alti
- **Hero:** `/images/2025/10/30/s.png` ⚠️ filename "s.png" non descrittivo
- **Autore:** Andrea Saba
- **Struttura:** Controsoffittature / Velette in cartongesso / Illuminazione strategica / Soffitti alti potenziale
- **Lunghezza:** ~400 parole
- **CTA finale:** "Contattaci per una consulenza" (testo, no link diretto)

### 9.3 La prima cosa da fare quando vuoi acquistare un immobile
- **Hero:** `/images/2025/10/02/3 validissimi motivi per scegliere una casa ristrutturata pari al nuovo.png` ⚠️ ancora la stessa immagine riusata
- **Autore:** Andrea Saba
- **Struttura:** Perché la conformità è importante / Come verificare / Perché un professionista
- **Lunghezza:** ~400 parole

### 9.4 Stai cercando casa? Ecco 3 errori
- **URL:** `/blog/stai-cercando-casa-ecco-3-errori-da-evitare-più-uno-che-non-ti-aspetti.html` ⚠️ "più" non-ASCII
- **Hero:** `/images/2025/08/25/3 validissimi motivi per scegliere una casa ristrutturata pari al nuovo.png` ⚠️ stessa hero riusata
- **Autore:** Andrea Saba
- **Struttura:** 1. Ignorare aree condominiali / 2. Sottovalutare impianti / 3. Crepe e pendenze / 4. Affiancarsi a un professionista / Conclusione
- **Lunghezza:** ~500 parole

### 9.5 3 Validissimi motivi per casa ristrutturata pari al nuovo
- **Hero:** ASSENTE (pagina senza hero image)
- **Autore:** Andrea Saba
- **Struttura:** Blockquote intro / 1. Risparmio 30-40% / 2. Metrature ampie / 3. Personalizzazione / Il vero valore
- **Lunghezza:** ~450 parole

### 9.6 7 punti per valutare un immobile da ristrutturare
- **Hero:** `/images/2024/05/21/2.png` ⚠️ filename "2.png" non descrittivo
- **Autore:** Arch. Andrea Saba
- **Struttura:** 7 punti numerati (stima valore mercato / verifica conformità / costi ristrutturazione / zona geografica / potenziale mercato / costi aggiuntivi / ROI) + closing
- **Lunghezza:** ~900 parole

### 9.7 Ristrutturare il bagno: finestra dentro la doccia
- **Hero:** `/images/2024/03/21/ristrutturare-il-bagno-sassari.png`
- **Autore:** Arch. Andrea Saba
- **Struttura:** Body diretto (no H2)
- **Lunghezza:** ~250 parole

### 9.8 Parquet o gres porcellanato
- **Hero:** `/images/2024/03/21/la-scelta-giusta-per-il-pavimento.png`
- **Autore:** Arch. Andrea Saba
- **Struttura:** Intro + H2 La scelta del parquet + H2 La scelta del gres porcellanato + closing
- **Lunghezza:** ~500 parole

### 9.9 10 consigli utili per ristrutturare casa
- **Hero:** `/images/2024/01/03/10-consigli-ristrutturare-casa.png`
- **Autore:** Arch. Andrea Saba
- **Inline media:** `/images/blog/rendering-progetto.png` (immagine intermedia dentro il body)
- **Struttura:** Intro lunga + H2 "10 STEP DA SEGUIRE NELLA RISTRUTTURAZIONE DI CASA" + 10 punti numerati (consulenza preliminare / computo / progetto / energia / impresa / materiali / tempi / normative / ROI / monitoraggio)
- **Lunghezza:** ~1500 parole (articolo più lungo)

---

# ANOMALIE CONSOLIDATE (rilevate durante il content extraction)

| # | Categoria | Anomalia | Impatto |
|---|---|---|---|
| 1 | Link rotto | `/progetti-architetto-sassari/casa-ehj.html` → 404 ma linkata in pagina servizi | SEO + UX |
| 2 | Indirizzo | Footer dice "Viale Dante, 36b" — Houzz / vecchie pagine progetto dicono "Viale Porto Torres, 4A" | Brand trust |
| 3 | Email | Display = `info@architettosaba.it`; mailto: = `andrea@architettosaba.it` | Lead loss possibile |
| 4 | Icone | `fab fa-facebook` ecc. visibili come testo, non come icone | Visual identity |
| 5 | URL Cookie Policy | Concatenazione errata: `https://www.architettosaba.it/app.legalblink.it/api/...` | Compliance |
| 6 | URL blog non-ASCII | Caratteri `è`, `ù`, `?` negli URL | SEO + share |
| 7 | Naming progetti | CASA AV / APPARTAMENTO AV / appartamento-av.html — 3 nomi per stesso progetto | SEO + UX |
| 8 | Indice progetti | 14 in pagina indice, 15 in pagina servizi, 1 è 404 | Trust |
| 9 | Hero progetti | Stessa hero su tutte le 14 schede | Pigrizia template, dilui valore portfolio |
| 10 | Hero blog | Stesso file reused su 4 articoli diversi (3-validissimi-motivi.png) | Pigrizia editoriale |
| 11 | Filename asset | "s.png", "2.png" — naming non descrittivo, dannoso per SEO | SEO |
| 12 | Filename con spazi | "3 validissimi motivi...png" con spazi in URL | Tecnico + SEO |
| 13 | Firma autore | Alterna "Andrea Saba" e "Arch. Andrea Saba" tra articoli | Coerenza brand |
| 14 | Alt text | Tutte le immagini gallery hanno `alt=""` (vuoto) | Accessibility + SEO |
| 15 | Logo footer alt | Logo bianco alt: "architetto saba sassari bianco" (descrive colore, non funzione) | Accessibility |
| 16 | Houzz badge | Senza alt text | Accessibility |
| 17 | Typo testi | "lìinsorgenza", "sucessivamente", "consulenze-immibiliari" filename | Professionalità |
| 18 | Card valore | Filename `etica-2.png` → label "ENTUSIASMO" — incongruente | Pulizia asset |
| 19 | Contatti | Nessun form di contatto. Solo tel / email / WhatsApp | Lead capture |
| 20 | ATTICO AV | 4 progetti compressi in una sola pagina | SEO + UX |
| 21 | Sign In | Esposto pubblicamente senza scopo | Sicurezza + rumore |
| 22 | CTA "Continua a leggere" | Card servizi homepage hanno questo testo ma non sono cliccabili come link | UX bug |
| 23 | Slider hero | Titolo hero homepage duplicato (probabile bug slider Helix) | Visual bug |
| 24 | Render in scheda wrong | CASA EJ usa immagini da `/images/casa-ehj/...` | Confusione catalogo |
| 25 | Mixed protocol | URL interni a volte http://, a volte https:// | SEO + sicurezza |

---

**Fine content extraction.**
