# marcoand75.github.io — sito generale

Sito personale statico e bilingue (IT/EN) pubblicato su GitHub Pages: esperienze,
competenze e link ai progetti pubblici su GitHub.

**Sito generale (hub)**: rappresenta la persona e linka i siti di progetto.
Ogni sito di progetto deve, a sua volta, linkare questo sito (nav + footer).

**Standard di riferimento**: [`SITE_STANDARD.md`](SITE_STANDARD.md) — base di verità per
struttura, design system, doppia lingua, componenti, immagini, SEO e tracking. Da copiare
o referenziare in ogni nuova repo di sito.

- **Home** (<https://marcoand75.github.io/>): chi sono, competenze tecniche per area, progetti riservati descritti in forma anonima, progetti in evidenza e contatti.
- **Progetti** (<https://marcoand75.github.io/progetti.html>): tutte le repository pubbliche con descrizione, linguaggio, licenza e anno.
- **AI Locale** (<https://marcoand75.github.io/ia-locale.html>): LLM, generazione immagini, training YOLOX, rilevamento in tempo reale e tracking sui hardware locali.
- **Stampa 3 D** (<https://marcoand75.github.io/stampa-3d.html>): design, prototipi e stampanti (ZEUS, SDM 3 D, Core 300, XXL) con controlli Arduino e CAD.
- **Sistemi e reti** (<https://marcoand75.github.io/infrastruttura.html>): dominio Microsoft, reti, firewall, VPN, Active Directory, dati e database.
- **Progetti riservati** (<https://marcoand75.github.io/progetti-riservati.html>): lavori privati descritti in forma anonima.
- **Contributi** (<https://marcoand75.github.io/contributi.html>): i fork pubblici con link ai progetti originali.

## Struttura

```
index.html          home
progetti.html       progetti pubblici
ia-locale.html      AI locale
stampa-3d.html      Stampa 3 D
infrastruttura.html Sistemi e reti
progetti-riservati.html  progetti riservati
contributi.html     fork e contributi
404.html            pagina non trovata
robots.txt, sitemap.xml
assets/
  style.css         design system (token, componenti, tema chiaro/scuro)
  site.js           nav mobile, lingua, tema, contatori, reveal, lightbox
  i18n.js           dizionario IT/EN
  theme-init.js     tema applicato prima del render (nessun lampo)
  favicon.svg
  img/              avatar sticker, screenshot dei progetti, esempi generati
```

## Regole del sito

- Statico puro: nessun build, nessuna dipendenza esterna, nessun tracker.
- Si apre con un server HTTP (i moduli ES non funzionano con `file://`):

  ```powershell
  py -m http.server 8765 --directory .
  ```

- Tema chiaro/scuro e lingua persistono in `localStorage` con prefisso `marco_`
  (l'host serve più siti: il prefisso evita collisioni con gli altri progetti).
- Il sito linka solo progetti **pubblici**: le repository private non sono referenziate.
- Le immagini si ingrandiscono con click/`Invio`, `←`/`→` navigano, `Esc` chiude.

## Licenza

Codice e contenuti del sito: MIT.