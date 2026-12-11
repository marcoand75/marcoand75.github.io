# marcoand75.github.io — Hub personale

Sito personale statico e bilingue (IT/EN) pubblicato su GitHub Pages: hub centrale dell'ecosistema `marcoand75`, organizzato in **3 macro-aree** (*Sviluppo*, *Esperienza*, *Personale*) con collegamenti diretti a tutti i repository pubblici e ai siti di progetto dedicati.

## Architettura Hub & Spoke

- **Sito principale (Hub)**: [`https://marcoand75.github.io/`](https://marcoand75.github.io/) — presenta l'ecosistema, le 3 macro-aree e il percorso evolutivo.
- **Siti di progetto (Spoke)**: ogni repository con sito GitHub Pages (`omnimcp-engine`, `omnimcp-studio`, `Sparky-ESP32`, `AiLocalVoiceServer`, `jeveration-studio`, `QuickLaunch`, `marcoand75-llmwiki`) include un **backlink obbligatorio** verso questo hub nella barra di navigazione e nel footer.

## Standard di riferimento

[`SITE_STANDARD.md`](SITE_STANDARD.md) (v2.1) definisce le regole ripetibili valide sia per questo hub sia per tutti i siti di progetto su GitHub Pages:

- Token grafici Dark/Light e accenti contestuali (`data-section`);
- Navigazione snella a macro-aree (`.nav-group`) con sotto-navigazione tematica (`.subnav`);
- 7 archetipi di layout *content-first* (Hub, Catalogo filtrabile, Pipeline AI, Evoluzione hardware, Topologia di rete, Dossier riservati, Upstream/Fork);
- Componenti dinamici accessibili senza build (diagrammi SVG/topologici interattivi, filtri live, roadmap, barre comparative, tab, lightbox con swipe).

## Organizzazione delle pagine

- **Home** (`index.html`): identità, mappa interattiva dell'ecosistema (7 siti di progetto + 9 repository), percorso evolutivo, portale alle 3 aree, progetti in evidenza e contatti.
- **Area Sviluppo** (divisa per aree tematiche):
  - `progetti.html` — Catalogo pubblico filtrabile (9 repository: *OmniMCP Engine*, *OmniMCP-Studio*, *Jeveration Studio*, *Sparky-ESP32*, *AiLocalVoiceServer*, *QuickLaunch*, *Lego Mosaic Creator*, *AI Chatbot Offline*, *LLM Wiki & LSC*) + timeline rilasci.
  - `ia-locale.html` — *AI Locale & MCP*: pipeline interattive (Generazione immagini, Visione YOLOX, Voce/LLM offline, Semantic Router MCP), ComfyUI e tracking.
  - `contributi.html` — *Fork & Open Source*: derivazioni e fork (`omnimcp-engine`, `cpr-vcodex-steroids`, `freeink-sdk`, `steam-deck-tools`) con link ai repository originali.
  - `progetti-riservati.html` — *Dossier riservati*: architetture private anonime (`PRJ-01`..`PRJ-06`) e processo operativo in 4 fasi.
- **Area Esperienza**:
  - `infrastruttura.html` — *Sistemi e reti*: mappa topologica interattiva a 5 livelli sincronizzata ai dettagli tecnici + flusso end-to-end.
  - `stampa-3d.html` — *Stampa 3D & Hardware*: roadmap evolutiva (3D1 → 3D1 PRO → 3D2 PRO → Core 300 → ZEUS → XXL), scala costruttiva e macchine industriali.
- **Area Personale**:
  - `personale.html` — *Chi sono, Competenze & Passioni*: profilo tecnico, stack trasversale e galleria filtrabile di hobby e interessi culturali.
- **404** (`404.html`): diagnostica rapida con scorciatoie verso tutte le aree.

## Avvio in locale

I moduli ES richiedono un server HTTP (non `file://`):

```powershell
py -m http.server 8765 --directory .
```

## Licenza

Codice e contenuti del sito: MIT.
