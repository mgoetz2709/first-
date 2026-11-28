# CLAUDE.md

Website markusgoetz.net (MGIM, Markus Goetz Interim Management). Next.js 16, React 19, TypeScript, Tailwind CSS 4. Texte liegen als JSON in `src/content/`.

## Gestaltung

Alle visuellen Regeln stehen in [DESIGN.md](./DESIGN.md). Vor jeder Änderung an Layout, Farben, Schrift oder Komponenten lesen und einhalten.

- Nur Tokens aus `src/app/globals.css` verwenden, keine Hex-Werte in Komponenten.
- Schriften lokal aus `src/fonts/` (kein Google-Fonts-Abruf).
- Logo nur als Originaldatei aus `public/brand/`.
- `src/components/LogoBand.tsx` bleibt auf Wunsch des Inhabers unverändert.

## Inhalte

- Texte, Routen, SEO-Metadaten, Impressum und Datenschutz nicht ohne Rückfrage ändern.
- Keine Zahlen, Zitate oder Referenzen erfinden. Fehlendes als sichtbaren Platzhalter `[Platzhalter: …]` anlegen.
- Ton: direkt, senior, ergebnisorientiert, formelles „Sie“, keine Buzzwords.

## Befehle

- `npm run dev` — lokal starten
- `npm run build` — Produktionsbuild
- `npm run lint` — ESLint
