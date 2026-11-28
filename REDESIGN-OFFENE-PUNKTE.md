# Redesign — offene Punkte zur Entscheidung

Stand: Abschluss Redesign-Branch `claude/cool-edison-2l77w4`. Regeln und Kontrastnachweis: [DESIGN.md](./DESIGN.md).

## 1. Sichtbare Platzhalter

Keine mehr. Die Erfahrungsangabe ist geklärt: 25+ Jahre gesamt (Führung im Konzern plus 15+ Jahre als Interim Manager). Die Startseite zeigt „25+ Jahre Berufserfahrung“.

Weitere Kennzahlen (z. B. Ergebnisse aus Mandaten) sind nicht angelegt, weil die Texte keine belegten Werte enthalten. Mit Zahlen von Ihnen lassen sie sich als zusätzliche Einträge in `keyNumbers` (`src/content/home.json`) ergänzen.

## 2. Neue Mikrotexte (Freigabe erbeten)

Durch das Redesign neu, in `src/content/home.json` mit `_hinweis` markiert:

- Kennzahl-Beschriftungen: „Interim Manager seit“ (2011), „Jahre in leitenden Positionen bei O2/Telefónica“ (12), „Jahre Berufserfahrung“ (25+)
- Abschnitts-Labels: „Prinzipien“, „Haltung“

Die Werte 2011 und 12 stammen aus vorhandenen Texten (Hero-Eyebrow und Über mich), 25+ aus Ihrer Klärung. Dieselben drei Kennzahlen stehen auch auf der Über-mich-Seite.

## 3. Textstellen zur Entscheidung

1. **Erfahrungsangabe: erledigt.** 25+ Jahre gesamt, davon 15+ als Interim Manager. Meta-Beschreibung (`site.json`) und Startseiten-Einleitung (`home.json`) sind angepasst, alle übrigen Stellen waren bereits stimmig.
2. **Domain: erledigt.** `markusgoetz.net` ist die richtige Domain; die Website nutzt sie bereits durchgehend. `.com` ging beim Umzug von Jimdo verloren. Außerhalb der Website stehen noch `.com`-Angaben: CI-Guide (Footer, E-Mail-Signatur), Visitenkarte 2017 und die Notion-Seite „MGIM Corporate Identity — Referenz“.
3. **Namensschreibweise: erledigt.** Die Website bleibt bei „Goetz“. „Götz“ steht nur in den wörtlichen Referenz-Zitaten und bleibt dort unverändert.
4. **Telefónica / Telefonica:** beide Schreibweisen in den Texten.
5. **AI vs. KI: erledigt.** Die Website bleibt bei „AI“. Abweichend steht „KI“ noch in: Referenz-Zitat Wehrle und Datenschutzerklärung (bleiben), Erfolge Fallbeispiel 4 („KI-Tools“), Über mich („KI-gestütztes Commercial-Platform-Programm“), Chat-Widget (`agent.json`, „KI-gestützte Demo“). Angleichen nur nach Freigabe.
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
