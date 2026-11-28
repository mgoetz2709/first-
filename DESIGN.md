# DESIGN.md — MGIM Designsystem für markusgoetz.net

Verbindliche Gestaltungsregeln der Website. Grundlage: MGIM Corporate Identity Guide v2 und CI Design Spec. Die Tokens stehen in `src/app/globals.css` (`@theme`), die Schriften in `src/lib/fonts.ts`.

**Leitfrage für jede Entscheidung:** Wirkt das wie ein erfahrener Interim Manager oder wie ein Chatbot? Im Zweifel: mehr Weißraum, weniger Farbe, stärkere Struktur.

## 1. Farben

| Token | Wert | Einsatz |
| --- | --- | --- |
| `mg-grey` | `#6D6E71` | H1, H3, Struktur, Labels, Bildunterschriften |
| `mg-blue` | `#3A9AC9` | Slash, 1px-Trennlinien, Highlight-Rand, große Key Numbers (nur auf Weiß) |
| `near-black` | `#231F20` | Fließtext, H2 |
| `white` | `#FFFFFF` | Seitenhintergrund |
| `light-grey` | `#E8E8E9` | Highlight-Boxen, feine Linien |
| `mid-grey` | `#A8A9AD` | nur nicht-essentielle Beschriftung und Linien |
| `deep-blue` | `#1F6A9A` | Hover, Textlinks, kleiner Akzenttext, CTA-Fläche, Fokusrahmen |
| `off-white` | `#F5F5F5` | ruhige Abschnittshintergründe |

Regeln:

- MG Grey und MG Blue sind auf jeder Seite sichtbar. MG Blue ist Akzent und dominiert nie ein Layout.
- Höchstens 3 Palettenfarben pro Layoutelement.
- Keine Verläufe, keine Drop Shadows, keine dekorativen Rahmen, keine Clip Art.
- Höchstens ein dunkler Abschnitt pro Seite: der Abschluss-CTA in MG Grey, dort das weiße Logo.
- Keine Hex-Werte in Komponenten, nur Tokens. Die Aliase `ink-100`, `surface` und `foreground-muted` existieren nur für das unveränderte `LogoBand.tsx`.

## 2. Kontrast (WCAG 2.1 AA, berechnet)

Relative Leuchtdichte nach WCAG. Schwellen: 4,5:1 normaler Text, 3:1 großer Text (ab 24px oder ab 18,66px Bold) und Grafik/UI.

| Vordergrund ↓ / Hintergrund → | White | Off White | Light Grey | MG Grey |
| --- | --- | --- | --- | --- |
| Near Black `#231F20` | 16,30 | 14,95 | 13,31 | 3,20 |
| MG Grey `#6D6E71` | 5,10 | 4,68 | 4,16 | — |
| MG Blue `#3A9AC9` | 3,16 | 2,90 | 2,58 | 1,61 |
| Deep Blue `#1F6A9A` | 5,86 | 5,37 | 4,78 | 1,15 |
| Mid Grey `#A8A9AD` | 2,35 | 2,15 | 1,92 | 2,17 |
| White `#FFFFFF` | — | 1,09 | 1,22 | 5,10 |
| Light Grey `#E8E8E9` | 1,22 | 1,12 | — | 4,16 |

Daraus folgende Regeln:

- **MG Blue als Text** nur auf Weiß und nur groß: ab 24px oder ab 18,66px Bold (3,16:1). Auf Off White und Light Grey nie als Text (unter 3:1).
- **Kleiner Akzenttext und Links** in Deep Blue (5,86:1 auf Weiß, 4,78:1 auf Light Grey).
- **Mid Grey** nie für Text, der gelesen werden muss. Labels und Captions in MG Grey (5,10:1).
- **MG Grey auf Light Grey** (4,16:1) nur für große Schrift. Fließtext in Highlight-Boxen ist Near Black.
- **Dunkler Abschnitt (MG Grey):** Text nur in Weiß (5,10:1). Light Grey auf MG Grey (4,16:1) nur für große Schrift. Kein MG Blue und kein Deep Blue auf MG Grey (unter 2:1); der Button dort ist weiß mit Near-Black-Text.
- **Linien und Slash** in MG Blue sind Gestaltung, keine Information. Wo eine Linie Information trägt (Fokus, aktiver Zustand), Deep Blue oder Near Black.

## 3. Typografie

Barlow (SemiBold 600, Bold 700) für Headlines und Key Numbers, Inter (400, 500, 600, 700) für Fließtext und UI. Beide lokal aus `src/fonts/` (OFL 1.1), Fallback Arial. Nie eine dritte Schrift.

| Token | Größe | Gewicht | Zeilenhöhe | Farbe | Einsatz |
| --- | --- | --- | --- | --- | --- |
| `text-display` | 56–96px | Barlow 700 | 1.0 | MG Blue (Zahl) / MG Grey (Aussage) | Key Numbers, Kernaussagen |
| `text-hero` | 40–96px | Barlow 700 | 1.05 | MG Grey | Hero-Kernaussage (H1 der Startseite) |
| `text-h1` | 32–40px | Barlow 700 | 1.2 | MG Grey | Seitentitel |
| `text-h2` | 24–28px | Barlow 600 | 1.2 | Near Black | Abschnittsüberschriften |
| `text-h3` | 18–20px | Barlow 600 | 1.3 | MG Grey | Unterabschnitte |
| `text-body` | 16px | Inter 400 | 1.5 | Near Black | Fließtext |
| `text-body-sm` | 15px | Inter 400 | 1.5 | Near Black / MG Grey | Nebentext |
| `text-caption` | 13px | Inter 400 | 1.4 | MG Grey | Fußnoten, Bildunterschriften |
| `.mg-label` | 12px | Inter 600, Versalien, +0.05em | 1.2 | MG Grey | Labels, Abschnittsnummern |

- Fließtext immer linksbündig, nie zentriert.
- Key Numbers: Zahl in MG Blue auf Weiß, Beschriftung darunter als Label in MG Grey.
- Der Hero-H1 der Startseite steht in `text-hero` (über der CI-Skala von 40px, bewusst als Kernaussage), Farbe MG Grey.

## 4. Abstände und Raster

| Token | Wert |
| --- | --- |
| `space-1` … `space-10` | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80 / 120 px |
| `section` | 64–120px (Abschnitt oben/unten) |

Klassen: `p-space-5`, `mt-space-7`, `gap-space-6` usw.

- Container max. 1152px, Seitenrand 24px (mobil) / 32px.
- 12-Spalten-Raster. Asymmetrische Aufteilung (z. B. 4/8 oder 5/7) statt gleichförmiger Kartenraster.
- Abschnitte beginnen mit Nummer (`01 /`) als Label und einer 1px-Linie in MG Blue.

## 5. Signature-Elemente

- **Slash `/`:** blau, Barlow Bold. Einsatz als Abschnittsmarker, Bullet (`.mg-slash-list`) oder Akzent im Hero. Höchstens einmal pro Abschnitt als dekoratives Element, nie als Muster, nie gestapelt.
- **Linien:** 1px MG Blue als Abschnittstrenner. Sonst 1px Light Grey.
- **Highlight-Box** (`.mg-highlight`): Light Grey, 4px MG-Blue-Rand links, Text Near Black.
- **Beweise statt Icons:** keine Standard-Icons (Lupe, Zahnrad, Balken). Stattdessen Nummern, Zahlen, Typografie oder schlichte Linien-Grafiken.

## 6. Logo

- Nur Originaldateien aus `public/brand/`. Nicht neu zeichnen, nicht einfärben, nicht verzerren (immer `w-auto`).
- Farblogo auf hellem Grund, weißes Logo auf MG Grey.
- Schutzzone: Höhe des „M“ rundum frei. Mindestbreite 80px.
- Monogramm allein nur für Favicon und Icons.

## 7. Bilder

- Authentisch, architektonisch oder Executive-Umgebung. Keine gestellten Stockbilder.
- Fotos werden per CSS entsättigt (`grayscale`). Originaldateien bleiben unverändert.
- Kundenlogos: das Referenz-Logoband (`LogoBand.tsx`) bleibt auf Wunsch unverändert (grau, Farbe beim Hover, Laufband).

## 8. Bewegung

- Nur funktional: Zahlen zählen beim Erscheinen hoch, Hover-Farbwechsel.
- `prefers-reduced-motion: reduce` schaltet jede Animation ab; Zahlen stehen dann sofort.
- Keine Layoutsprünge: Bilder mit festen Maßen, Zahlen mit `tabular-nums` und reserviertem Platz.

## 9. Ton

Direkt, senior, ergebnisorientiert. Kurze Sätze, formelles „Sie“, keine Buzzwords. Texte werden nur nach Rückfrage geändert. Keine erfundenen Zahlen, Zitate oder Referenzen: fehlende Belege als sichtbarer Platzhalter `[Platzhalter: …]`.

## 10. Bekannte CI-Konflikte (Entscheidung offen)

| # | CI-Vorgabe | Konflikt | Aktuelle Lösung |
| --- | --- | --- | --- |
| K1 | CTAs in MG Blue | Weiß auf MG Blue = 3,16:1, für Button-Schrift (16px) zu wenig | CTA-Fläche Deep Blue mit weißer Schrift (5,86:1), Hover Near Black |
| K2 | Labels und Captions in Mid Grey | Mid Grey auf Weiß = 2,35:1 | Labels und Captions in MG Grey (5,10:1) |
| K3 | Key Numbers in MG Blue | Auf Off White/Light Grey unter 3:1 | Key Numbers nur auf weißem Grund |
| K4 | H3 in MG Grey | Auf Light Grey 4,16:1, H3 (18–20px SemiBold) zählt nicht als „groß“ | In Highlight-Boxen H3 in Near Black |
| K5 | Logo-Farben = MG Grey / MG Blue | Logo-Dateien enthalten `#7A7A7C` / `#1B8DC3` | Original unverändert verwendet |
| K6 | Favicon = Monogramm allein | `icon.png` und `monogram.png` zeigen das ganze Logo verkleinert | Unverändert, Original-Monogramm fehlt |
| K7 | Schutzzone = Höhe des „M“ | Bezogen auf das Monogramm-M (ca. 83 % der Logohöhe) bräuchte der Header ca. 100px Höhe | Header 80px, Logo 40px hoch (100px breit), ca. 20px Freiraum |
| K8 | Nur Palettenfarben | Fehlermeldungen brauchen eine eindeutige Signalfarbe | Formularfehler in Rot (`red-700`) mit Text und `role="alert"` |
| K9 | H1 = 32–40px | Hero-Kernaussage der Startseite bis 96px | `text-hero` nur für den H1 der Startseite |
| K10 | Keine Verläufe, Bewegung minimal | Logoband nutzt einen Verlaufs-Maskenrand und ein Endlos-Laufband | Auf Wunsch unverändert; Animation stoppt bei reduzierter Bewegung |
