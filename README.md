# Nettside-starter (Next.js + Tailwind CSS)

Dette er en ferdig, nøytral startpakke for en enkel bedriftsnettside.
Den inneholder en forside med header, hero-seksjon, tjenester, om oss,
kontaktskjema (med fungerende e-postutsending) og footer — alt bygget med
[Next.js](https://nextjs.org) og [Tailwind CSS](https://tailwindcss.com).

Du trenger **ingen erfaring med koding** for å komme i gang, men det er en
fordel om du er komfortabel med å bruke terminalen (kommandolinjen) litt.
Alt du trenger å gjøre er beskrevet steg for steg under.

---

## Innholdsfortegnelse

1. [Hva du trenger før du starter](#1-hva-du-trenger-før-du-starter)
2. [Kom i gang lokalt](#2-kom-i-gang-lokalt)
3. [Tilpass innholdet](#3-tilpass-innholdet)
4. [Sett opp kontaktskjemaet](#4-sett-opp-kontaktskjemaet)
5. [Endre farger og fonter](#5-endre-farger-og-fonter)
6. [Publisere siden (deploy)](#6-publisere-siden-deploy)
7. [Mappestruktur](#7-mappestruktur)
8. [Vanlige spørsmål / feilsøking](#8-vanlige-spørsmål--feilsøking)
9. [Lisens](#9-lisens)

---

## 1. Hva du trenger før du starter

- **Node.js** versjon 18 eller nyere. Last ned fra [nodejs.org](https://nodejs.org)
  (velg "LTS"-versjonen). For å sjekke om du allerede har det installert,
  åpne terminalen og skriv:

  ```bash
  node -v
  ```

  Får du et versjonsnummer (f.eks. `v20.14.0`) er du klar.

- Et kodeeditor-program. Vi anbefaler [Visual Studio Code](https://code.visualstudio.com)
  (gratis).

- (Valgfritt, men anbefalt) En konto hos [Vercel](https://vercel.com) hvis du
  vil publisere siden på internett — se steg 6.

---

## 2. Kom i gang lokalt

1. Pakk ut denne .zip-filen der du vil ha prosjektet liggende, f.eks. på
   Skrivebordet.
2. Åpne terminalen (Mac: Terminal-appen, Windows: PowerShell) og naviger inn
   i mappen du pakket ut. Eksempel:

   ```bash
   cd Skrivebord/nettside-starter
   ```

3. Installer alle nødvendige pakker (dette gjøres kun én gang):

   ```bash
   npm install
   ```

   Dette kan ta ett til to minutter.

4. Start utviklingsserveren:

   ```bash
   npm run dev
   ```

5. Åpne nettleseren og gå til **http://localhost:3000** — da skal du se
   nettsiden. Alle endringer du gjør i koden vises automatisk i nettleseren
   med en gang du lagrer filen.

For å stoppe serveren, trykk `Ctrl + C` i terminalen.

---

## 3. Tilpass innholdet

All tekst og innhold ligger i filene under `src/components/`. Du trenger
ikke forstå koden — bare finn teksten du vil endre (den står inni
anførselstegn eller mellom `>` og `<` i filen) og skriv over den.

De viktigste filene å redigere:

| Fil | Hva den styrer |
|---|---|
| `src/components/Header.tsx` | Logo/bedriftsnavn og menyvalg øverst |
| `src/components/Hero.tsx` | Hovedbudskapet helt øverst på siden |
| `src/components/Features.tsx` | De tre tjeneste-/fordelsboksene |
| `src/components/About.tsx` | "Om oss"-seksjonen |
| `src/components/Contact.tsx` | Overskriften over kontaktskjemaet |
| `src/components/Footer.tsx` | Bunntekst og lenker |
| `src/app/layout.tsx` | Sidetittel og beskrivelse som vises i Google og når siden deles |

**Bilder:** Legg bildefiler i mappen `public/` og referer til dem med
`/filnavn.jpg` i koden. Der det står "Bytt ut med bilde …" i `Hero.tsx` og
`About.tsx` kan du sette inn et ekte `<img>`-element eller Next.js'
innebygde `<Image>`-komponent — se
[Next.js sin dokumentasjon om bilder](https://nextjs.org/docs/app/api-reference/components/image).

---

## 4. Sett opp kontaktskjemaet

Kontaktskjemaet fungerer med det samme, men uten e-postoppsett vil
meldinger bare logges i terminalen (praktisk for testing). For å faktisk
motta e-poster:

1. Kopier filen `.env.example` og gi kopien navnet `.env.local`.
2. Åpne `.env.local` og fyll inn:

   ```
   CONTACT_EMAIL=din-epost@dinbedrift.no
   SMTP_HOST=smtp.dittepostoppsett.no
   SMTP_PORT=465
   SMTP_USER=din-smtp-brukernavn
   SMTP_PASSWORD=ditt-smtp-passord
   ```

   Disse verdiene får du fra e-postleverandøren din (f.eks. Microsoft 365,
   Google Workspace, eller et rent transaksjonelt tjeneste som
   [Resend](https://resend.com) eller [Postmark](https://postmarkapp.com)).

3. Start serveren på nytt (`Ctrl + C`, deretter `npm run dev` igjen).

`.env.local` blir **aldri** lastet opp til GitHub eller delt offentlig — den
ligger allerede i `.gitignore`.

---

## 5. Endre farger og fonter

Hovedfargen (brukt på knapper og lenker) styres i `tailwind.config.ts`:

```ts
colors: {
  brand: {
    DEFAULT: "#2563eb", // hovedfarge
    dark: "#1d4ed8",    // mørkere variant (brukes ved hover)
    light: "#eff6ff",   // lys variant (brukes som bakgrunn i hero)
  },
},
```

Bytt ut fargekodene med dine egne. Du kan finne fargekoder (hex-koder) med
et verktøy som [coolors.co](https://coolors.co) eller ved å bruke
fargevelgeren i designverktøyet ditt (f.eks. Figma).

---

## 6. Publisere siden (deploy)

Den enkleste måten å publisere en Next.js-side på er med
[Vercel](https://vercel.com) (gratis for mindre nettsider):

1. Opprett en gratis konto på [vercel.com](https://vercel.com) (kan logge
   inn med GitHub-konto).
2. Last opp koden til et GitHub-repository (opprett en gratis konto på
   [github.com](https://github.com) om du ikke har fra før).
3. I Vercel: trykk **"Add New… → Project"**, velg GitHub-repositoryet ditt,
   og trykk **Deploy**.
4. Under **Settings → Environment Variables** i Vercel, legg inn de samme
   verdiene som i `.env.local` (CONTACT_EMAIL, SMTP_HOST, osv.) hvis du vil
   at kontaktskjemaet skal fungere i produksjon.
5. Vercel gir deg en gratis `.vercel.app`-adresse med det samme. Du kan
   koble på ditt eget domene under **Settings → Domains**.

---

## 7. Mappestruktur

```
nettside-starter/
├── public/                  ← bilder og andre statiske filer
├── src/
│   ├── app/
│   │   ├── api/kontakt/     ← kontaktskjema-endepunktet (server-kode)
│   │   ├── globals.css      ← globale stiler
│   │   ├── layout.tsx       ← sidetittel, meta-beskrivelse
│   │   └── page.tsx         ← forsiden, setter sammen alle seksjonene
│   └── components/          ← alle synlige byggeklosser (Header, Hero, osv.)
├── .env.example              ← mal for miljøvariabler
├── package.json               ← liste over pakker prosjektet bruker
├── tailwind.config.ts          ← farger og design-innstillinger
└── tsconfig.json                ← TypeScript-konfigurasjon
```

---

## 8. Vanlige spørsmål / feilsøking

**"npm install" gir feilmeldinger.**
Sjekk at du har Node.js 18 eller nyere installert (`node -v`). Prøv også å
slette mappen `node_modules` og filen `package-lock.json` (hvis den finnes)
og kjør `npm install` på nytt.

**Siden ser annerledes ut enn forventet etter en endring.**
Sørg for at du har lagret filen, og at utviklingsserveren fortsatt kjører i
terminalen. Prøv å laste siden på nytt i nettleseren (Ctrl/Cmd + R).

**Jeg vil bruke et annet skrifttype.**
Next.js har innebygd støtte for Google Fonts. Se
[Next.js sin dokumentasjon om fonter](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
for eksempler på hvordan du bytter font på en rask og SEO-vennlig måte.

**Kontaktskjemaet sier "Klarte ikke sende meldingen".**
Dobbeltsjekk SMTP-verdiene i `.env.local`. Mange e-postleverandører krever
et eget "app-passord" i stedet for det vanlige passordet ditt — sjekk
leverandørens dokumentasjon.

**Trenger jeg en database?**
Nei, denne startpakken har ingen database. Trenger du å lagre data (f.eks.
bestillinger, brukerkontoer), anbefaler vi [Supabase](https://supabase.com)
— gratis å komme i gang med.

---

## 9. Lisens

Denne startpakken er kjøpt og kan brukes fritt til ubegrenset antall egne
eller kommersielle prosjekter. Videresalg eller distribusjon av selve
startpakken som et eget produkt er ikke tillatt.

---

Lykke til med nettsiden! Har du spørsmål om selve pakken, ta kontakt med
oss på support@meluno.no.
