# Redesign — offene Punkte zur Entscheidung

Stand: Abschluss Redesign-Branch `claude/cool-edison-2l77w4`. Regeln und Kontrastnachweis: [DESIGN.md](./DESIGN.md).

## 1. Sichtbare Platzhalter

| Wo | Platzhalter | Benötigt |
| --- | --- | --- |
| Startseite, Kennzahlen-Zeile (`src/content/home.json` → `keyNumbers`) | `[Platzhalter: 15+ oder 25+ – Angabe klären]`, Zahl zeigt „00“ | Die verbindliche Erfahrungsangabe (siehe 3.1) |

Weitere Kennzahlen (z. B. Ergebnisse aus Mandaten) sind nicht angelegt, weil die Texte keine belegten Werte enthalten. Mit Zahlen von Ihnen lassen sie sich als zusätzliche Einträge in `keyNumbers` ergänzen.

## 2. Neue Mikrotexte (Freigabe erbeten)

Durch das Redesign neu, in `src/content/home.json` mit `_hinweis` markiert:

- Kennzahl-Beschriftungen: „Interim Manager seit“ (2011), „Jahre in leitenden Positionen bei O2/Telefónica“ (12), „Jahre Erfahrung“
- Abschnitts-Labels: „Prinzipien“, „Haltung“

Die Werte 2011 und 12 stammen aus vorhandenen Texten (Hero-Eyebrow und Über mich). Dieselben zwei Kennzahlen stehen auch auf der Über-mich-Seite.

## 3. Textstellen zur Entscheidung

1. **Erfahrungsangabe 15+ vs. 25+**
   - „15+ Jahre“: `site.json` (Meta-Beschreibung), `offers.json` (Interim-Mandat), `home.json` (Einleitung „15 Jahren Erfahrung“)
   - „25+ Jahre“: `ueber-mich.json`, `ansatz.json` (2×), `home.json` (Über-mich-Teaser)
   - Beide Zahlen können stimmen (seit 2011 Interim Manager ≈ 15 Jahre; seit 1999 im Beruf ≈ 27 Jahre). Die Texte sagen aber nicht jedes Mal, welche Erfahrung gemeint ist.
2. **Domain:** Website, Sitemap und E-Mails auf `.net`; CI-Footer und Visitenkarte auf `.com`. Umgesetzt mit `.net`.
3. **Namensschreibweise:** „Goetz“ (Site-Name, Impressum, strukturierte Daten) vs. „Götz“ (Testimonials, CI-Guide).
4. **Telefónica / Telefonica:** beide Schreibweisen in den Texten.
5. **AI vs. KI:** die Seite schreibt durchgehend „AI-Transformation“, das Briefing „KI-Transformation“.
6. **Zielbranchen:** Texte nennen Telekommunikation, Medien, Industrie (und Luftfahrt). Energie/KRITIS kommt in keinem Seitentext vor, obwohl es Zielgruppe ist.

## 4. CI-Konflikte

Vollständige Tabelle mit aktueller Lösung in [DESIGN.md](./DESIGN.md), Abschnitt 10 (K1–K10). Am wichtigsten:

- **K1** CTA-Fläche Deep Blue statt MG Blue (Weiß auf MG Blue nur 3,16:1)
- **K2** Labels und Captions MG Grey statt Mid Grey (Mid Grey nur 2,35:1)
- **K5** Logo-Dateien enthalten `#7A7A7C` / `#1B8DC3` statt der CI-Werte
- **K7** Logo-Schutzzone im Header kleiner als die Höhe des Monogramm-M

## 5. Fehlende Assets

- Logo als Vektordatei (SVG) in Farbe und Weiß; vorhanden sind nur PNGs mit 226 × 90 px
- Monogramm allein (für Favicon); `monogram.png` und `src/app/icon.png` zeigen das ganze Logo
- Fotos: nur zwei Porträts; architektonische oder Mandats-Umgebungen fehlen
