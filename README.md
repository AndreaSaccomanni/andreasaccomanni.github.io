# andreasaccomanni.github.io

Curriculum web personale di **Andrea Saccomanni** — Junior Full-Stack Developer.

Sito statico (HTML, CSS, JavaScript) pubblicato con **GitHub Pages** all'indirizzo:

**https://andreasaccomanni.github.io/**

## Contenuti

- Profilo e riepilogo professionale
- Esperienze lavorative (Kostelia S.R.L., ClimaWatt, Vetrya)
- Competenze tecniche e linguistiche
- Istruzione e certificazioni (ProfessionAI, Udemy, EPICODE in raccolta, Kostelia S.R.L.)
- Contatti, profili LinkedIn/GitHub e CV scaricabile in PDF

## Struttura

```
index.html                  Pagina unica
styles.css                  Design system e stili (responsive + print)
script.js                   Reveal on scroll, navigazione attiva, menu mobile, copia email, toggle certificazioni
assets/
  ritratto.jpg              Ritratto
  Andrea-Saccomanni-CV.pdf  Curriculum in PDF
  favicon.svg               Icona
  og-image.png              Immagine di anteprima social
  fonts/                    Font self-hosted (Bricolage Grotesque, Geist, Geist Mono)
  certificazioni/           Certificato EPICODE e attestato privacy
```

## Sviluppo locale

Aprire `index.html` nel browser oppure servire la cartella:

```bash
npx serve .
```

## Deploy

Il sito è pubblicato dal branch `main`, cartella root, tramite GitHub Pages.
Ogni push su `main` aggiorna automaticamente la pagina online.
