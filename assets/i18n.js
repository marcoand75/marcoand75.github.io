// marcoand75.github.io — dizionario bilingue IT/EN
const DICT = {
  it: {
    "nav.label": "Navigazione principale",
    "nav.skip": "Vai al contenuto",
    "nav.openMenu": "Apri il menu",
    "nav.closeMenu": "Chiudi il menu",
    "nav.home": "Home",
    "nav.progetti": "Progetti",
    "nav.contributi": "Contributi",
    "nav.github": "GitHub",
    "nav.contatti": "Contatti",
    "nav.ia": "AI Locale",
    "nav.stampa": "Stampa 3D",
    "nav.sys": "Sistemi e reti",
    "nav.riservati": "Riservati",

    "lang.switchToIt": "Passa all'italiano",
    "lang.switchToEn": "Passa all'inglese",

    "theme.dark": "Scuro",
    "theme.light": "Chiaro",
    "theme.switchToDark": "Attiva il tema scuro",
    "theme.switchToLight": "Attiva il tema chiaro",

    "home.title": "Marco Andreacchio — progetti, elettronica e AI locale",
    "home.meta": "Sito personale di Marco Andreacchio (marcoand75): progetti open hardware e AI locale — Sparky-ESP32, AiLocalVoiceServer, Jeveration Studio — con link ai repository pubblici.",

    "progetti.title": "Progetti pubblici — Marco Andreacchio",
    "progetti.meta": "Tutti i progetti pubblici di Marco Andreacchio su GitHub: Sparky-ESP32, AiLocalVoiceServer, Jeveration Studio, QuickLaunch, Lego Mosaic Creator, AI Chatbot Offline e LLM Wiki.",

    "contributi.title": "Fork e contributi — Marco Andreacchio",
    "contributi.meta": "I fork pubblici di Marco Andreacchio: cpr-vcodex-steroids, freeink-sdk e steam-deck-tools, con i progetti originali da cui derivano.",

    "ia.title": "AI Locale — Marco Andreacchio",
    "ia.meta": "AI locale: ComfyUI, generazione immagini, training YOLOX, rilevamento in tempo reale e tracking sull'hardware locale di Marco.",

    "stampa.title": "Stampa 3D — Marco Andreacchio",
    "stampa.meta": "Prodotti commercializzati: kit con manuali di assemblaggio e firmware custom su base Arduino, dalle prime 3D1 autostampate alle stampanti industriali ZEUS, SDM 3D, Core 300 e XXL.",

    "sys.title": "Sistemi e reti — Marco Andreacchio",
    "sys.meta": "Sistemi e reti: dominio Microsoft, router, firewall Linux, OpenWRT, reti WiFi, VPN, Active Directory, dati e database.",

    "riservati.title": "Progetti riservati — Marco Andreacchio",
    "riservati.meta": "Progetti riservati descritti in forma anonima: piattaforme AI locali, visione, 3D, game, dati, automazione.",

    "notfound.title": "Pagina non trovata — Marco Andreacchio",
    "notfound.meta": "La pagina richiesta non esiste.",

    "home.hero.name": "Marco Andreacchio",
    "home.hero.tag": "Sviluppatore, maker e appassionato di AI locale",
    "home.hero.cta.progetti": "Vedi i progetti",
    "home.hero.cta.contatti": "Contattami",
    "home.hero.badge.esp32": "ESP32",
    "home.hero.badge.ai": "AI locale",
    "home.hero.badge.dotnet": "C# / .NET",
    "home.hero.badge.python": "Python",
    "home.hero.alt": "Avatar 3D di Marco che saluta con una palla da basket",

    "home.stats.title": "In sintesi",
    "home.stats.lead": "Numeri contati sui repository pubblici GitHub di marcoand75.",
    "home.stats.projects": "Progetti pubblici",
    "home.stats.forks": "Fork pubblici",
    "home.stats.years": "Anni su GitHub",
    "home.stats.langs": "Linguaggi usati",

    "home.about.title": "Chi sono",
    "home.about.lead": "Costruisco cose che funzionano: firmware per microcontrollori, server AI che girano sul proprio hardware e interfacce web curate. Quando un progetto mi serve, me lo scrivo.",
    "home.about.p1": "Mi occupo di sviluppo software da anni, con una passione per i sistemi embedded e l'intelligenza artificiale eseguita in locale, senza cloud obbligatori. Dai robot su ESP32 con display AMOLED ai server vocali self-hosted in C#/.NET, fino alle pipeline di generazione immagini su GPU consumer: ogni progetto nasce da un bisogno reale e viene documentato in italiano e inglese.",
    "home.about.p2": "Lavoro volentieri sull'intera stack: firmware C++ su ESP32-S3, backend .NET e Python, app Android in Kotlin, frontend web in JavaScript/TypeScript e design system curati nei dettagli. Credo nel software trasparente: repository pubblici, documentazione bilingue e siti di progetto generati senza build.",
    "home.about.gallery.title": "La galleria degli sticker",
    "home.about.gallery.lead": "Il personaggio che rappresenta i miei progetti, tra sport, strada e codice.",
    "home.about.gallery.wave": "Benvenuto!",
    "home.about.gallery.laugh": "Quando il build passa al primo colpo.",
    "home.about.gallery.point": "Tu: guarda questo progetto.",
    "home.about.gallery.ok": "Tutto sotto controllo.",
    "home.about.gallery.drive": "In viaggio verso il prossimo progetto.",

    "home.skills.title": "Competenze tecniche",
    "home.skills.lead": "Gli strumenti che uso davvero, progetto per progetto.",

    "home.featured.title": "Progetti in evidenza",
    "home.featured.lead": "I tre progetti più attivi, ognuno con il suo repository e il suo sito.",
    "home.featured.repo": "Repository",
    "home.featured.site": "Sito",

    "home.contact.title": "Contatti",
    "home.contact.lead": "Per domande, collaborazioni o proposte: la email è il canale migliore.",
    "home.contact.email": "Scrivimi",
    "home.contact.github": "Profilo GitHub",

    "progetti.hero.title": "Progetti pubblici",
    "progetti.hero.lead": "Sette repository pubbliche su GitHub, ognuna con descrizione, linguaggio principale e licenza. I link portano al repository e, quando esiste, al sito di progetto pubblicato su GitHub Pages.",
    "progetti.all": "Tutti i progetti",
    "progetti.license": "Licenza",
    "progetti.language": "Linguaggio",
    "progetti.year": "Anno",
    "progetti.site": "Sito di progetto",
    "progetti.noLicense": "Non specificata",

    "contributi.hero.title": "Fork e contributi",
    "contributi.hero.lead": "Fork pubblici di progetti altrui a cui ho aggiunto funzionalità: il lavoro originale resta nei repository upstream, qui trovi le mie versioni.",
    "contributi.upstream": "Progetto originale",
    "contributi.fork": "Il mio fork",

    "footer.built": "Sito statico bilingue. Analytics GA4/GTM con IP anonimizzato.",
    "footer.source": "Codice sorgente",
    "footer.license": "Contenuti e codice del sito: MIT.",

    "zoom.open": "Ingrandisci l'immagine",
    "zoom.close": "Chiudi",
    "zoom.prev": "Immagine precedente",
    "zoom.next": "Immagine successiva",
    "zoom.dialog": "Immagine ingrandita",
    "zoom.actual": "Click per la dimensione reale",

    "nf.title": "Pagina non trovata",
    "nf.lead": "L'indirizzo non corrisponde a nessuna pagina di questo sito.",
    "nf.home": "Torna alla home",
    "nav.top": "Torna su",
    "filter.showing": "Visibili:",
  },
  en: {
    "nav.label": "Primary navigation",
    "nav.skip": "Skip to content",
    "nav.openMenu": "Open menu",
    "nav.closeMenu": "Close menu",
    "nav.home": "Home",
    "nav.progetti": "Projects",
    "nav.contributi": "Contributions",
    "nav.github": "GitHub",
    "nav.contatti": "Contact",
    "nav.ia": "Local AI",
    "nav.stampa": "3D Printing",
    "nav.sys": "Systems and networks",
    "nav.riservati": "Private",

    "lang.switchToIt": "Switch to Italian",
    "lang.switchToEn": "Switch to English",

    "theme.dark": "Dark",
    "theme.light": "Light",
    "theme.switchToDark": "Enable dark theme",
    "theme.switchToLight": "Enable light theme",

    "home.title": "Marco Andreacchio — electronics, local AI and public projects",
    "home.meta": "Personal site of Marco Andreacchio (marcoand75): open hardware and local AI projects — Sparky-ESP32, AiLocalVoiceServer, Jeveration Studio — with links to the public repositories.",

    "progetti.title": "Public projects — Marco Andreacchio",
    "progetti.meta": "All public projects of Marco Andreacchio on GitHub: Sparky-ESP32, AiLocalVoiceServer, Jeveration Studio, QuickLaunch, Lego Mosaic Creator, AI Chatbot Offline and LLM Wiki.",

    "contributi.title": "Forks and contributions — Marco Andreacchio",
    "contributi.meta": "Public forks by Marco Andreacchio: cpr-vcodex-steroids, freeink-sdk and steam-deck-tools, with the upstream projects they come from.",

    "ia.title": "Local AI — Marco Andreacchio",
    "ia.meta": "Local AI: ComfyUI, image generation, YOLOX training, real-time detection and tracking on Marco's own hardware.",

    "stampa.title": "3D Printing — Marco Andreacchio",
    "stampa.meta": "Commercial products: kits sold with assembly manuals and custom firmware based on Arduino, from the first self-printed 3D1 to industrial printers ZEUS, SDM 3D, Core 300 and XXL.",

    "sys.title": "Systems and networks — Marco Andreacchio",
    "sys.meta": "Systems and networks: Microsoft domain, routers, Linux firewall, OpenWRT, WiFi networks, VPN, Active Directory, data and databases.",

    "riservati.title": "Private projects — Marco Andreacchio",
    "riservati.meta": "Private projects described anonymously: local AI platforms, vision, 3D, games, data, automation.",

    "notfound.title": "Page not found — Marco Andreacchio",
    "notfound.meta": "The requested page does not exist.",

    "home.hero.name": "Marco Andreacchio",
    "home.hero.tag": "Developer, maker and local-AI enthusiast",
    "home.hero.cta.progetti": "View projects",
    "home.hero.cta.contatti": "Get in touch",
    "home.hero.badge.esp32": "ESP32",
    "home.hero.badge.ai": "Local AI",
    "home.hero.badge.dotnet": "C# / .NET",
    "home.hero.badge.python": "Python",
    "home.hero.alt": "3D avatar of Marco waving with a basketball",

    "home.stats.title": "At a glance",
    "home.stats.lead": "Numbers counted across the public GitHub repositories of marcoand75.",
    "home.stats.projects": "Public projects",
    "home.stats.forks": "Public forks",
    "home.stats.years": "Years on GitHub",
    "home.stats.langs": "Languages used",

    "home.about.title": "About me",
    "home.about.lead": "I build things that work: microcontroller firmware, AI servers running on your own hardware and carefully crafted web interfaces. When I need a tool, I write it.",
    "home.about.p1": "I have been writing software for years, with a passion for embedded systems and artificial intelligence running locally, with no mandatory cloud. From ESP32 robots with AMOLED displays to self-hosted C#/.NET voice servers, up to image-generation pipelines on consumer GPUs: every project starts from a real need and is documented in Italian and English.",
    "home.about.p2": "I happily work across the whole stack: C++ firmware on ESP32-S3, .NET and Python backends, Kotlin Android apps, JavaScript/TypeScript web frontends and design systems polished down to the details. I believe in transparent software: public repositories, bilingual documentation and project sites generated with no build step.",
    "home.about.gallery.title": "The sticker gallery",
    "home.about.gallery.lead": "The character that represents my projects, between sports, road and code.",
    "home.about.gallery.wave": "Welcome!",
    "home.about.gallery.laugh": "When the build passes first try.",
    "home.about.gallery.point": "You: look at this project.",
    "home.about.gallery.ok": "Everything under control.",
    "home.about.gallery.drive": "Driving to the next project.",

    "home.skills.title": "Technical skills",
    "home.skills.lead": "The tools I actually use, project by project.",

    "home.featured.title": "Featured projects",
    "home.featured.lead": "The three most active projects, each with its repository and its website.",
    "home.featured.repo": "Repository",
    "home.featured.site": "Website",

    "home.contact.title": "Contact",
    "home.contact.lead": "For questions, collaborations or proposals: email is the best channel.",
    "home.contact.email": "Write to me",
    "home.contact.github": "GitHub profile",

    "progetti.hero.title": "Public projects",
    "progetti.hero.lead": "Seven public repositories on GitHub, each with description, main language and license. Links point to the repository and, when it exists, to the project website published on GitHub Pages.",
    "progetti.all": "All projects",
    "progetti.license": "License",
    "progetti.language": "Language",
    "progetti.year": "Year",
    "progetti.site": "Project website",
    "progetti.noLicense": "Not specified",

    "contributi.hero.title": "Forks and contributions",
    "contributi.hero.lead": "Public forks of other people's projects where I added functionality: the original work lives in the upstream repositories, here you find my versions.",
    "contributi.upstream": "Original project",
    "contributi.fork": "My fork",

    "footer.built": "Static bilingual website. GA4/GTM analytics with anonymized IP.",
    "footer.source": "Source code",
    "footer.license": "Site code and content: MIT.",

    "zoom.open": "Enlarge image",
    "zoom.close": "Close",
    "zoom.prev": "Previous image",
    "zoom.next": "Next image",
    "zoom.dialog": "Enlarged image",
    "zoom.actual": "Click for actual size",

    "nf.title": "Page not found",
    "nf.lead": "This address does not match any page of the site.",
    "nf.home": "Back to home",
    "nav.top": "Back to top",
    "filter.showing": "Showing:",
  },
};

export { DICT };