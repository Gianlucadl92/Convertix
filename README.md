# Convertix

[English](#english) | [Italiano](#italiano)

---

## English

### Overview

**Convertix** is a client-side file conversion and image compression application built with Angular 22. Files are processed in the browser with JavaScript and WebAssembly libraries; no conversion server is used and selected files are not uploaded.

The application provides two tools:

- **Convert files**: convert documents, images, spreadsheets, data files, audio, video, ebooks, archives and fonts.
- **Reduce image weight**: compress multiple JPG, PNG or WEBP images while preserving their original format.

Convertix can also be installed as a Progressive Web App (PWA) on supported desktop and mobile browsers.

### Main features

- Drag-and-drop or file picker upload.
- Multiple-file queues.
- Automatic filtering of unsupported files.
- Conversion and destination formats determined from browser capabilities.
- Original, converted and estimated saved size displayed for each file.
- Automatic download of converted files.
- Browser-side processing, with no server uploads.
- PWA installation and service-worker caching.
- Italian interface and labels.

### Supported formats

| Category | Input formats | Output formats |
|---|---|---|
| Images | JPG, JPEG, PNG, WEBP, GIF, BMP, SVG, AVIF, ICO | JPG, PNG, WEBP |
| Documents | TXT, HTML, MD, PDF, DOCX | TXT, HTML, MD, PDF, EPUB, PNG.ZIP (PDF pages) |
| Spreadsheets | XLSX, ODS, CSV, TSV | XLSX, ODS, CSV, TSV |
| Data | JSON, XML, CSV, TSV, YAML | JSON, XML, CSV, TSV, YAML |
| Audio | Browser-decodable MP3, WAV, OGG, M4A, AAC, FLAC | Uncompressed PCM WAV |
| Video | Browser-decodable MP4, WEBM, MOV, OGV | JPG, PNG, WEBP, and supported WEBM/MP4 recording |
| Ebooks | EPUB | TXT, HTML, MD, PDF |
| Archives | ZIP, 7Z, RAR, TAR, GZ, TGZ | ZIP, TAR.GZ |
| Fonts | TTF, OTF, WOFF, WOFF2 | TTF, WOFF, WOFF2 |

The exact audio and video inputs, and the video recording outputs, depend on codecs and APIs provided by the current browser.

#### Format-specific limitations

- Same-source and same-destination conversion is not offered.
- JPG, PNG and WEBP image conversion uses browser canvas encoding at 50% quality.
- Spreadsheet conversion uses the first worksheet and stores cell values. Advanced formulas, formatting and charts are not preserved.
- XLSX, ODS and delimited data conversion is value-oriented rather than layout-oriented.
- PDF to text is available only when text can be extracted. OCR is not included, so scanned PDFs require external OCR.
- A PDF can be exported as a ZIP containing up to 500 PNG pages.
- EPUB conversion is based on readable document chapters and text content.
- EPUB output is a basic ebook with plain text content.
- PDF and EPUB output are text-focused and may not preserve the original layout.
- Audio is decoded by the browser and exported as 16-bit PCM WAV.
- Video output such as WEBM or MP4 depends on `MediaRecorder`, `captureStream` and the codecs supported by the browser.
- Saving a video as JPG, PNG or WEBP exports the first frame.
- Archives are limited to an input size of 100 MB, 250 MB of extracted content and 10,000 files.
- Archive extraction and creation are handled with libarchive.js/fflate.
- ODS conversion supports at most 10,000 rows, 10,000 columns and 1,000,000 cells.
- Large files and document rebuilding can consume significant browser memory.
- Conversion quality and metadata preservation vary by browser, codec and source format.

### Using Convertix

#### Convert files

1. Open `/converti-file`.
2. Choose a file category.
3. Add one or more files by dragging and dropping them or by selecting **Sfoglia file**.
4. Choose a compatible destination format.
5. Review the queue and calculated sizes.
6. Select **Converti in ...**.
7. Each successful conversion is downloaded automatically.

Remove a file from the queue before conversion with its **Rimuovi** button.

#### Reduce image weight

1. Open `/riduci-peso-immagine`.
2. Add one or more JPG, PNG or WEBP images.
3. Move the quality slider. The supported range is 10-100%.
4. Review original and estimated compressed sizes.
5. Select **Riduci peso delle immagini**.
6. Each successful output is downloaded with `-ridotta` appended to the original base name.

Lower quality generally produces smaller files but may reduce visual quality. The original files remain untouched.

### Privacy and browser processing

Convertix performs conversions locally in the browser. It does not send the selected files to an application server or authentication service.

The application is still subject to browser behavior:

- Conversion memory and limits are controlled by the browser and device.
- Codec support varies between browsers and operating systems.
- Downloads are managed by browser download settings.
- The service worker caches application resources and previously fetched same-origin responses.

### Install the PWA

Convertix includes `manifest.webmanifest` and `public/sw.js`.

1. Open Convertix in a browser that supports PWA installation.
2. Use the browser menu and select **Install app**, **Add to Home Screen** or the equivalent command.
3. Alternatively, use the **Scarica l'app** button in the toolbar after the browser exposes an install prompt.

Installation is browser-dependent. If no prompt is available, the browser menu remains the fallback.

### Requirements

- A modern browser with `Canvas`, `File`, `Blob`, `createImageBitmap`, Web Workers and WebAssembly support.
- Node.js 24 is used by the GitHub Actions CI workflow.
- npm is the package manager.

Angular CLI and dependencies are installed locally through npm.

### Run locally

```bash
npm ci
npm start
```

Open `http://localhost:4200/`. The development server reloads after source-file changes.

### Build

```bash
npm run build
```

The production application is written to `dist/Convertix/browser/`.

For a development build with source maps and optimization disabled:

```bash
npm run watch
```

### Tests

```bash
npm test -- --watch=false
```

The unit-test stack uses Angular's unit-test builder with Vitest 5. Angular test files currently cover the root component and the two application tools.

### Angular CLI commands

```bash
npx ng generate component component-name
npx ng generate --help
```

### Project structure

```text
Convertix/
├── .github/workflows/ci.yml    # Node 24 CI: test and production build
├── .github/workflows/deploy.yml # GitHub Pages deployment
├── public/
│   ├── convertix-icon.svg      # PWA icon
│   ├── manifest.webmanifest    # PWA metadata
│   ├── sw.js                   # Service worker cache behavior
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── app.ts              # Root component and PWA install handling
│   │   ├── app.routes.ts       # Application routes
│   │   ├── converti-file/      # File conversion UI and converters
│   │   └── riduci-peso-immagine/ # Image compression UI
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
└── package-lock.json
```

### Architecture

- Angular standalone components and lazy-loaded routes.
- Angular Material plus Bootstrap for UI structure and controls.
- `browser-converters.ts` contains conversion logic.
- PDF.js is used for PDF text extraction and page rendering.
- Mammoth converts DOCX to HTML.
- ExcelJS reads and writes XLSX files.
- jsPDF creates PDF documents.
- fflate handles ZIP and TAR.GZ-related archive operations.
- libarchive.js handles additional archive formats.
- fonteditor-core converts supported font formats.
- PDF workers and WebAssembly assets are copied into the production build through `angular.json`.
- A basic service worker caches the root shell and same-origin fetched resources.

### CI/CD

The GitHub Actions workflow runs on every push and pull request, and also supports manual execution:

1. Check out the repository.
2. Set up Node.js 24 and npm cache.
3. Run `npm ci`.
4. Run unit tests.
5. Create the production build.
6. Upload `dist/Convertix/browser/` as `convertix-production`.

### Deploy to GitHub Pages

The `Deploy to GitHub Pages` workflow publishes the application at `https://gianlucadl92.github.io/Convertix/` when a commit is pushed to `master`. It can also be started manually from the **Actions** tab.

To enable deployment:

1. Open the repository's **Settings → Pages**.
2. Select **GitHub Actions** as the build and deployment source.
3. Push a commit to `master`, or run **Deploy to GitHub Pages** from **Actions**.
4. Open the URL shown by the completed deployment.

The Pages build uses `/Convertix/` as its base path and copies `index.html` to `404.html` so Angular routes can load when opened directly. The PWA manifest and service worker also use paths relative to the deployed app directory.

### Troubleshooting

**A format is missing**

The format chooser filters options for the selected browser. Audio/video codecs and MediaRecorder APIs differ by browser.

**The conversion fails**

The source file may be damaged, password-protected, scanned, unsupported by the browser or too large for available memory.

**The PDF contains no text**

Scanned PDFs require OCR. Convertix cannot perform OCR.

**The PWA cannot be installed**

Use HTTPS or localhost and a supported browser. Some browsers do not expose install prompts outside a supported context.

**The application does not update**

Close the existing PWA window, reopen the application and refresh. The service worker uses `skipWaiting()` and `clients.claim()`.

### Contributing

Contributions can include bug fixes, browser compatibility improvements, tests and new conversion implementations.

Before submitting a change:

```bash
npm ci
npm test -- --watch=false
npm run build
```

Keep conversion logic browser-compatible and avoid introducing server-side processing or file uploads.

### License

No license file is currently included in this repository. A license should be added before redistributing or using the project outside the repository's own development context.

---

## Italiano

### Panoramica

**Convertix** è un'applicazione Angular 22 per la conversione di file e la compressione delle immagini. Tutto viene elaborato nel browser con JavaScript e librerie WebAssembly. Non viene utilizzato alcun server di conversione e i file selezionati non vengono caricati.

L'applicazione offre due strumenti:

- **Converti file**: converti documenti, immagini, fogli di calcolo, dati, audio, video, ebook, archivi e font.
- **Riduci peso immagine**: comprimi più immagini JPG, PNG o WEBP mantenendo il formato originale.

Convertix può essere installata come Progressive Web App (PWA) nei browser desktop e mobili compatibili.

### Funzionalità principali

- Caricamento tramite trascinamento o selettore file.
- Code di conversione con più file.
- Filtraggio automatico dei file non supportati.
- Formati di origine e destinazione adattati alle funzionalità del browser.
- Visualizzazione dei pesi originale, convertito e risparmiato per ogni file.
- Download automatico dei file convertiti.
- Elaborazione nel browser senza caricamenti su server.
- Installazione PWA e cache tramite service worker.
- Interfaccia e messaggi in italiano.

### Formati supportati

| Categoria | Formati di input | Formati di output |
|---|---|---|
| Immagini | JPG, JPEG, PNG, WEBP, GIF, BMP, SVG, AVIF, ICO | JPG, PNG, WEBP |
| Documenti | TXT, HTML, MD, PDF, DOCX | TXT, HTML, MD, PDF, EPUB, PNG.ZIP (pagine PDF) |
| Fogli di calcolo | XLSX, ODS, CSV, TSV | XLSX, ODS, CSV, TSV |
| Dati | JSON, XML, CSV, TSV, YAML | JSON, XML, CSV, TSV, YAML |
| Audio | MP3, WAV, OGG, M4A, AAC, FLAC decodificabili dal browser | WAV PCM non compresso |
| Video | MP4, WEBM, MOV, OGV decodificabili dal browser | JPG, PNG, WEBP e registrazione WEBM/MP4 supportata |
| Ebook | EPUB | TXT, HTML, MD, PDF |
| Archivi | ZIP, 7Z, RAR, TAR, GZ, TGZ | ZIP, TAR.GZ |
| Font | TTF, OTF, WOFF, WOFF2 | TTF, WOFF, WOFF2 |

Gli input audio/video effettivamente disponibili e gli output video dipendono dai codec e dalle API presenti nel browser.

#### Limitazioni dei formati

- La conversione tra lo stesso formato di origine e destinazione non è disponibile.
- La conversione delle immagini JPG, PNG e WEBP usa il canvas del browser con qualità al 50%.
- Nei fogli di calcolo viene utilizzato il primo foglio e vengono letti i valori delle celle. Formule avanzate, formattazione e grafici non vengono preservati.
- Le conversioni XLSX, ODS e dati testuali sono basate sui valori, non sulla fedeltà grafica.
- Il testo può essere estratto da PDF solo se effettivamente presente. OCR non disponibile: i PDF scansionati richiedono un OCR esterno.
- Da PDF è possibile esportare fino a 500 pagine PNG in un archivio ZIP.
- La conversione EPUB usa i capitoli leggibili e il contenuto testuale.
- L'EPUB generato è un ebook essenziale con contenuto in formato testo.
- Gli output PDF ed EPUB sono orientati al testo e potrebbero non preservare il layout originale.
- L'audio viene decodificato dal browser ed esportato come WAV PCM a 16 bit.
- Gli output video come WEBM o MP4 dipendono da `MediaRecorder`, `captureStream` e dai codec supportati.
- JPG, PNG o WEBP estratti da un video corrispondono al primo fotogramma.
- Gli archivi sono limitati a 100 MB in ingresso, 250 MB di contenuto estratto e 10.000 file.
- Estrazione e creazione degli archivi usano libarchive.js/fflate.
- L'ODS supporta fino a 10.000 righe, 10.000 colonne e 1.000.000 celle.
- File grandi e ricostruzioni di documenti possono usare molta memoria del browser.
- Qualità e metadati preservati variano in base a browser, codec e formato sorgente.

### Uso di Convertix

#### Convertire i file

1. Apri `/converti-file`.
2. Scegli una categoria di file.
3. Aggiungi uno o più file tramite trascinamento oppure seleziona **Sfoglia file**.
4. Scegli un formato compatibile di destinazione.
5. Controlla la coda e i pesi calcolati.
6. Seleziona **Converti in ...**.
7. Ogni conversione completata viene scaricata automaticamente.

Puoi rimuovere un file dalla coda prima della conversione usando il pulsante **Rimuovi**.

#### Ridurre il peso delle immagini

1. Apri `/riduci-peso-immagine`.
2. Aggiungi una o più immagini JPG, PNG o WEBP.
3. Sposta lo slider della qualità nell'intervallo 10-100%.
4. Controlla i pesi originale e compresso stimato.
5. Seleziona **Riduci peso delle immagini**.
6. Ogni immagine elaborata viene scaricata con `-ridotta` aggiunto al nome originale.

Una qualità più bassa produce in genere file più leggeri, ma può ridurre la qualità visiva. I file originali non vengono modificati.

### Privacy ed elaborazione nel browser

Convertix elabora i file localmente nel browser. Non invia i file selezionati a server applicativi o servizi di autenticazione.

Comportamenti e limiti dipendono comunque dal browser:

- Memoria disponibile e limiti sono controllati da browser e dispositivo.
- Il supporto dei codec varia tra browser e sistemi operativi.
- Il download è gestito dalle impostazioni del browser.
- Il service worker mantiene in cache risorse dell'applicazione e risposte same-origin già recuperate.

### Installazione PWA

Convertix include `manifest.webmanifest` e `public/sw.js`.

1. Apri Convertix in un browser compatibile con l'installazione delle PWA.
2. Usa il menu del browser e scegli **Installa app**, **Aggiungi alla schermata principale** o il comando equivalente.
3. In alternativa, usa il pulsante **Scarica l'app** nella barra superiore dopo che il browser ha esposto il prompt di installazione.

La disponibilità dell'installazione dipende dal browser. Se il prompt non appare, usa il menu del browser.

### Requisiti

- Browser moderno con supporto per `Canvas`, `File`, `Blob`, `createImageBitmap`, Web Worker e WebAssembly.
- Node.js 24, come definito dalla CI GitHub Actions.
- npm come package manager.

Angular CLI e le dipendenze vengono installati localmente con npm.

### Avvio locale

```bash
npm ci
npm start
```

Apri `http://localhost:4200/`. Il server di sviluppo ricarica automaticamente l'app dopo le modifiche ai file sorgente.

### Build

```bash
npm run build
```

L'applicazione di produzione viene scritta in `dist/Convertix/browser/`.

Per una build di sviluppo con source map e ottimizzazioni disattivate:

```bash
npm run watch
```

### Test

```bash
npm test -- --watch=false
```

La suite usa il unit-test builder di Angular con Vitest 5. Sono presenti test per il componente principale e per i due strumenti dell'applicazione.

### Comandi Angular CLI

```bash
npx ng generate component component-name
npx ng generate --help
```

### Struttura del progetto

```text
Convertix/
├── .github/workflows/ci.yml    # CI Node 24: test e build produzione
├── .github/workflows/deploy.yml # Pubblicazione GitHub Pages
├── public/
│   ├── convertix-icon.svg      # Icona PWA
│   ├── manifest.webmanifest    # Metadati PWA
│   ├── sw.js                   # Comportamento cache del service worker
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── app.ts              # Componente radice e installazione PWA
│   │   ├── app.routes.ts       # Route dell'applicazione
│   │   ├── converti-file/      # Interfaccia e conversioni file
│   │   └── riduci-peso-immagine/ # Interfaccia compressione immagini
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
└── package-lock.json
```

### Architettura

- Componenti Angular standalone e route caricate in lazy loading.
- Angular Material e Bootstrap per interfaccia e controlli.
- `browser-converters.ts` contiene la logica di conversione.
- PDF.js gestisce estrazione del testo PDF e rendering delle pagine.
- Mammoth converte DOCX in HTML.
- ExcelJS legge e scrive file XLSX.
- jsPDF crea documenti PDF.
- fflate gestisce operazioni ZIP e TAR.GZ.
- libarchive.js gestisce altri formati di archivio.
- fonteditor-core converte i font supportati.
- Worker PDF e asset WebAssembly vengono copiati nella build da `angular.json`.
- Un service worker essenziale mette in cache la shell root e risorse same-origin.

### CI/CD

La GitHub Actions esegue il workflow ad ogni push e pull request e può essere avviato manualmente:

1. Checkout del repository.
2. Configurazione Node.js 24 e cache npm.
3. Esecuzione di `npm ci`.
4. Esecuzione dei test.
5. Creazione della build di produzione.
6. Upload di `dist/Convertix/browser/` come `convertix-production`.

### Pubblicazione su GitHub Pages

Il workflow `Deploy to GitHub Pages` pubblica l'applicazione all'indirizzo `https://gianlucadl92.github.io/Convertix/` quando viene inviata una modifica al branch `master`. Può anche essere avviato manualmente dalla scheda **Actions**.

Per abilitare la pubblicazione:

1. Apri **Settings → Pages** nel repository.
2. Seleziona **GitHub Actions** come sorgente di build e pubblicazione.
3. Invia una modifica al branch `master` oppure avvia **Deploy to GitHub Pages** dalla scheda **Actions**.
4. Apri l'URL mostrato al termine della pubblicazione.

La build Pages usa `/Convertix/` come percorso base e copia `index.html` in `404.html` per consentire il caricamento diretto delle route Angular. Anche il manifest PWA e il service worker usano percorsi relativi alla directory dell'applicazione pubblicata.

### Risoluzione dei problemi

**Un formato non viene mostrato**

Il selettore filtra i formati in base al browser corrente. Codec audio/video e API MediaRecorder differiscono tra browser.

**La conversione fallisce**

Il file sorgente potrebbe essere danneggiato, protetto da password, scansionato, non supportato dal browser o troppo grande per la memoria disponibile.

**Il PDF non contiene testo**

I PDF scansionati richiedono OCR. Convertix non include OCR.

**Non è possibile installare la PWA**

Usa HTTPS o localhost e un browser compatibile. Alcuni browser non mostrano il prompt fuori da un contesto supportato.

**L'applicazione non si aggiorna**

Chiudi la finestra PWA esistente, riapri l'applicazione e aggiorna. Il service worker usa `skipWaiting()` e `clients.claim()`.

### Contributi

I contributi possono riguardare correzioni, compatibilità browser, test e nuove conversioni.

Prima di inviare una modifica:

```bash
npm ci
npm test -- --watch=false
npm run build
```

Mantieni la logica compatibile con il browser e evita elaborazioni lato server o caricamenti dei file.

### Licenza

Il repository non contiene al momento un file di licenza. Una licenza dovrebbe essere aggiunta prima di redistribuire il progetto o usarlo al di fuori del contesto di sviluppo del repository.
