# Abdishakur Abdi - Porteføljeside

Personlig porteføljeside for en masterstudent i programvareutvikling ved Universitetet i Bergen. Siden viser hva jeg jobber med nå, teknisk kompetanse, utdanning, verv og prosjekter.

## Teknologier

| Teknologi | Bruk |
|---|---|
| [Next.js 16](https://nextjs.org) | Rammeverk og routing |
| [React 19](https://react.dev) | UI-komponenter |
| [TypeScript](https://www.typescriptlang.org) | Typesikkerhet |
| [Tailwind CSS v4](https://tailwindcss.com) | Styling |
| [Vercel](https://vercel.com) | Hosting og deployment |

## Funksjoner

- Lys/mørk modus (starter i lys modus og husker valget ditt)
- Meny med understrek på aktiv side
- Prosjektkort med bildegalleri
- Animerte prikker i bakgrunnen, som skjules for dem som har slått på redusert bevegelse
- Responsivt design for PC, nettbrett og mobil

## Sider

- **Forside:** For tiden, Teknisk kompetanse, Utdanning, Frivillige verv, Hvordan jeg jobber og Kontakt
- **Prosjekter:** QR Studio, BoxMove, Battleship og Tetris

## Filstruktur

```
app/
├── components/
│   ├── sections/          # Seksjonene på forsiden
│   │   ├── for-tiden.tsx
│   │   ├── ferdigheter.tsx    # Teknisk kompetanse
│   │   ├── utdanning.tsx
│   │   ├── verv.tsx           # Frivillige verv
│   │   ├── egenskaper.tsx     # Hvordan jeg jobber
│   │   └── kontakt.tsx
│   ├── ui/                # Små byggeklosser (seksjon, overskrift, merke)
│   ├── header.tsx
│   ├── nav-link.tsx       # Menylenke med aktiv understrek
│   ├── kontakt-lenke.tsx  # Menylenke som scroller til Kontakt
│   ├── footer.tsx
│   ├── page-layout.tsx    # Felles sideoppsett
│   ├── particle-field.tsx
│   ├── prosjekt-kort.tsx
│   ├── bilde-galleri.tsx
│   └── theme-toggle.tsx
├── prosjekter/
│   └── page.tsx           # Prosjektsiden, med innholdet i kortene
├── globals.css            # Fargepalett og animasjon
├── icon.svg               # Ikon i nettleserfanen
├── layout.tsx             # Skrifttyper, tittel og beskrivelse
└── page.tsx               # Forsiden
public/
├── prosjektBilder/        # Skjermbilder av prosjektene
└── UiB_PositivEmblem.png
```

## Kjør lokalt

Krever Node.js 20.9 eller nyere.

```bash
git clone https://github.com/AbdishakurAbdi1/hjemmeside.git
cd hjemmeside
npm install
npm run dev
```

Åpne [http://localhost:3000](http://localhost:3000) i nettleseren.

## Vil du lage din egen?

Du er velkommen til å **forke** dette repoet og lage din egen versjon. Da får du en kopi under din egen GitHub-konto som du kan tilpasse fritt med ditt eget navn og innhold.
