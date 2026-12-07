# BPMN-Labor UE 4 · V2 · WR-optimiert

**Eigenständiger digitaler Lernkurs für Informatik, Klasse 11, Berufliches Gymnasium.**

Der Kurs baut auf UE 2 (Grundelemente und XOR) und UE 3 (AND-Parallelität, Rückführung) auf. Er ergänzt die Zusammenarbeit in Pools/Lanes, Nachrichten zwischen Beteiligten, Datenobjekte und die Unterscheidung zwischen normalem Endereignis und Terminierung. Die spätere WR-Unterrichtsreihe *Betriebliche Grundfunktionen → Betriebliche Prozesse → Prozessverbesserung* wird bei den Fallbeispielen berücksichtigt.

## Inhalt

- **Kapitel 1:** Pools, Lanes und Zuständigkeiten (5 Aufgaben)
- **Kapitel 2:** Nachrichtenfluss und Senden/Empfangen (8 Aufgaben)
- **Kapitel 3:** Datenobjekte und Datenassoziationen (6 Aufgaben)
- **Kapitel 4:** Normales Ende und Terminierungs-Endereignis (7 Aufgaben)
- **Kapitel 5:** BPMN-Werkstatt, selbstständige Modellierung (10 Aufgaben)
- **Zusätzlich:** vier Bonusmissionen, zehn Testaufgaben, Kompetenzcheckliste, Hinweise und WR-Transfer in jedem Kapitel.

Die abschließende Modellierungsaufgabe **w10** kombiniert zwei Pools, interne Lanes, Nachrichten, zwei XOR-Entscheidungen, eine Rückschleife sowie **eine** AND-Aufspaltung/-Zusammenführung. Sie hat einen klaren Bezug zum späteren WR-Teamprozess mit parallel bearbeiteten Zuständigkeiten. Aufgabe w8 verwendet einheitliche Kunden-/Abteilungsbezeichnungen.

## Neu in V2 (05.12.2026)

- Aufgaben und Musterdiagramme fachlich konsolidiert, insbesondere **w10**, **w8**, **m7** und Symbolzuordnung **r3**.
- Einige Auswahlalternativen sind weniger offensichtlich, bleiben aber eindeutig bewertbar.
- **Alle 50 Aufgaben** haben freiwillige, aufgabenspezifische Hinweise.
- Eigene Draw.io-Diagramme: vierteilige fachliche **Selbstkontrolle**, danach freiwillige Selbsteinschätzung; **keine** automatische Bewertung des Diagramms.
- Musterdiagramme als SVG (Vollansicht), PNG und bearbeitbare Draw.io-Datei verfügbar.
- Kapitelbeispiele greifen Einkauf, Vertrieb, Personal, Buchhaltung, Produktion und QM sowie Großauftrag und Reklamation aus WR auf.
- Bestehende **Aufgaben-IDs, Benutzerverwaltung, Fortschrittsdaten** und Netlify-Blobs-Namen unverändert. Geänderte Aufgaben sollten neu bearbeitet werden.

Details und Testgrenzen: `UE4_V2_Qualitaetsbericht.md`.

## Deployment (GitHub & Netlify)

1. Das ZIP entpacken und **seinen Inhalt** (also `index.html`, `app.js`, `course-data.js`, `styles.css`, `assets/`, `netlify/`, `scripts/`, `tests/`, `netlify.toml` usw.) in das bestehende **UE-4-Repository** übernehmen.
2. Das GitHub-Repository in Netlify deployen. Die Konfiguration definiert `npm run build`, Publish-Ordner `dist` und `netlify/functions`.
3. Netlify-Variable **`TEACHER_ACCESS_CODE`** mit **mindestens 12 Zeichen** setzen. Den Code nicht in GitHub hochladen.
4. Als Lehrkraft und mit zwei Schüler-Testkonten Login, Lernstand, Fortschritt, Passwortreset, Lehrer-Dashboard und PDF-Portfolio prüfen. Die Darstellung auf einem Schul-PC und Smartphone testen.
5. **Nicht** über UE-2- oder UE-3-Sites deployen. Ihre Speicher sind getrennt. Vor einem Update der UE-4-Site Backup erstellen.

Node.js >=22.13 ist erforderlich. Im Gastmodus bleiben Antworten lokal, angemeldete Konten speichern sie über Netlify Functions und Blobs. Es ist kein SQL-Editor/Supabase erforderlich.

## Üben und Muster vergleichen

Die Lernenden können die vorbereiteten Symbole per Drag-and-drop oder über Auswahllisten zuordnen. In Draw.io-Aufgaben wird das Diagramm selbstständig in `https://app.diagrams.net/` erstellt; Diagrammdateien werden nicht in den Kurs hochgeladen. Die Musterlösung wird nach einer Bestätigung angezeigt. Der vierteilige Selbstcheck erhöht die Verbindlichkeit, kann aber keine automatisch geprüfte Zeichnung ersetzen.

## Lokale Befehle

```sh
npm install
npm run check
npm test
npm run build
node scripts/render-smoke.mjs
```

Das generative Diagrammskript `scripts/generate-diagrams-ue4.py` erzeugt die editierbaren Muster und SVG/PNG-Dateien und schreibt die geprüfte Graphspezifikation in `tests/diagram-specs.json`.

## Datenschutz und Quellen

Bei Anmeldung werden Klassenkennung, pseudonymer Nickname, Passwort-Hash und Lernstand auf Netlify Blobs gespeichert. Die Lehrkraft kann nur Schülerkonten ihrer Klasse verwalten. Die schulischen Datenschutzpflichten sind vor Veröffentlichung zu klären. Keine privaten E-Mail-Adressen oder Klarnamen erforderlich.

Syntaxgrundlage: Object Management Group, BPMN 2.0.2. Bezug zu WR: die bereitgestellten Schulskripte *Betriebliche Grundfunktionen*, *Betriebliche Prozesse* und *Prozessverbesserung* (Dezember 2026). Die zugrunde gelegten Kundenaufträge sind fiktive didaktische Beispiele.
