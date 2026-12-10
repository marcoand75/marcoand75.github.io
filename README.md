# marcoand75.github.io — Hub personale

Sito personale statico e bilingue (IT/EN) pubblicato su GitHub Pages: hub centrale dell'ecosistema `marcoand75`, con collegamenti diretti a tutti i repository pubblici e ai siti di progetto dedicati.

## Architettura Hub & Spoke

- **Sito principale (Hub)**: [`https://marcoand75.github.io/`](https://marcoand75.github.io/) — presenta la persona, la roadmap evolutiva, le competenze e la mappa interattiva dell'ecosistema.
- **Siti di progetto (Spoke)**: ogni repository con sito GitHub Pages (`Sparky-ESP32`, `AiLocalVoiceServer`, `jeveration-studio`, `QuickLaunch`, `marcoand75-llmwiki`) include un **backlink obbligatorio** verso questo hub nella barra di navigazione e nel footer.

## Standard di riferimento

[`SITE_STANDARD.md`](SITE_STANDARD.md) (v2.0) definisce le regole ripetibili valide sia per questo hub sia per tutti i siti di progetto su GitHub Pages:

- Token grafici Dark/Light e accenti contestuali (`data-section`);
- 7 archetipi di layout *content-first* (Hub, Catalogo filtrabile, Pipeline AI, Evoluzione hardware, Topologia di rete, Dossier riservati, Upstream/Fork);
- Componenti dinamici accessibili senza build (diagrammi SVG interattivi, filtri live, roadmap, barre comparative, tab, lightbox con swipe);
- Regole bilingue IT/EN, pipeline immagini, SEO, tracking GTM/GA4 e checklist di verifica.

## Mappa delle pagine

- **Home** (`index.html`): identità, mappa interattiva dell'ecosistema, percorso evolutivo 2013–2026, competenze, anteprima lavori riservati, passioni filtrabili per tema, progetti in evidenza e contatti.
- **Progetti** (`progetti.html`): catalogo filtrabile per ambito/stato, timeline dei rilasci 2025–2026, schede tecniche e galleria visiva.
- **AI Locale** (`ia-locale.html`): commutatore interattivo delle 3 pipeline locali (Generazione, Visione YOLOX, Voce/LLM), flusso architetturale, workflow ComfyUI e tracking.
- **Stampa 3D** (`stampa-3d.html`): roadmap evolutiva hardware (3D1 → 3D1 PRO → 3D2 PRO → Core 300 → ZEUS → XXL), confronto visivo dei volumi/architetture e schede macchine.
- **Sistemi e reti** (`infrastruttura.html`): topologia SVG interattiva collegata ai 5 tab di dominio (Rete, Identità AD, Dati, Servizi, Supporto) e pipeline end-to-end.
- **Progetti riservati** (`progetti-riservati.html`): schede dossier anonime (`PRJ-01`..`PRJ-06`) e ciclo operativo in 4 stadi.
- **Contributi** (`contributi.html`): diagramma Upstream → Fork per `cpr-vcodex-steroids`, `freeink-sdk` e `steam-deck-tools`.
- **404** (`404.html`): diagnostica rapida con scorciatoie verso tutte le aree del sito.

## Avvio in locale

I moduli ES richiedono un server HTTP (non `file://`):

```powershell
py -m http.server 8765 --directory .
```

## Licenza

Codice e contenuti del sito: MIT.
