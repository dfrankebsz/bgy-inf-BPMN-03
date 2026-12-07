# Qualitätsbericht – BPMN-Labor UE 4 V2 (WR-optimiert)

**Datum:** 05.12.2026  
**Ausgangsversion:** `BPMN_Labor_UE4_GitHub_Upload_ohne_dist(1).zip`  
**Zielgruppe:** Berufliches Gymnasium, Jahrgangsstufe 11  
**Erhalten:** 36 reguläre Aufgaben (AFB I / II / III = 9 / 18 / 9), vier Bonusaufgaben, zehn Testaufgaben; Kapitelstruktur, Aufgaben-IDs, Gast-Speicherkennung, Login und Lehrkraft-Funktionen.

## Fachliche und didaktische Änderungen

1. **Aufgabe w10 – konkrete Korrektur:** Vorher verlangte der Aufgabentext getrennte Prüfungen durch Design und Lager, während das Diagramm hauptsächlich die anschließende Druckdatei- und Materialbereitstellung parallelisierte. Jetzt werden nach vollständiger Anfrage **Design/Motivprüfung und Lager/Bestandsprüfung parallel** gestartet. Die Motivschleife bleibt innerhalb des Designzweiges. Die Druckdatei wird nach erfolgreicher Prüfung erstellt, der Lagerzweig stellt Rohlinge bereit. Ein **AND-Join** wartet vor der Freigabe auf beide Ergebnisse. Das Diagramm wurde als bearbeitbares Draw.io-Modell sowie SVG/PNG erneut erzeugt. Eine einzige AND-Parallelität, zwei XOR-Gateways und eine Motivrückführung genügen.
2. **Aufgabe w8:** Text und Darstellung benutzen jetzt einheitlich eine *Kundin* sowie die CampusPrint-Lanes *Kundenservice* und *Design*.
3. **Aufgabe r3:** Die Angabe zu nicht benötigten Symbolarten wurde von *einem* auf korrekt *zwei* geändert.
4. **Aufgabe m7:** Realistischer Vergleich von interner Übergabe (Vertrieb → Einkauf: Sequenzfluss zwischen Lanes) und externer Kommunikation (Einkauf → Lieferant: Nachrichtenfluss zwischen Pools).
5. **Mehrere Multiple-Choice-Aufgaben** (r1, m1, w1, t1, t3) besitzen weniger triviale, fachlich begründbare Ablenker; ihre korrekten Lösungen bleiben eindeutig.
6. **50 individuelle Hinweise:** Jeder reguläre, Bonus- und Testschritt hat einen freiwillig aufklappbaren Hinweis ohne sofortige Lösung.
7. **Selbstkontrolle:** Vor einer als richtig gewerteten eigenen Draw.io-Arbeit müssen vier Prüfpunkte bestätigt werden. Dies ist eine *Selbsteinschätzung*, keine automatische Validierung der Zeichnung.
8. **Musterlösungen:** SVG in voller Auflösung öffnen, PNG herunterladen, bearbeitbare Draw.io-Datei herunterladen. Die Vorlagen bleiben nur bei echten Korrektur-/Ergänzungsaufgaben verfügbar; die freien Modellierungsaufgaben verlangen weiterhin eigene Arbeit.
9. **WR-Anbindung in allen fünf Kapiteln:** Abteilungen und Lanes, Kunden- und Lieferantenpools, Nachrichten, Datenobjekte (Bestellungen, Prüfprotokolle), normale Abschlüsse vs. vollständiger Stopp sowie Vorbereitung auf die Teamprozesse *Großauftrag* und *Reklamation*.
10. **Lesbarkeit:** BPMN-Export mit 2.000 Pixeln Breite; die Abschlusslösung w10 wurde im Diagrammlayout räumlich neu geordnet und mit getrenntem Lagerzweig ausgeführt.

## Qualitätssicherung

- **20/20 automatisierte Tests bestanden:** bisherige API-/Kurs-/Inhalts-Tests und sieben neue V2-Tests.
- Prüfung: sämtliche 50 Aufgaben haben Hinweise; alle korrekten Antwortschlüssel werden akzeptiert und fachlich falsche Beispiele abgelehnt; Aufgabenanzahl und AFB-Verteilung stimmen.
- Prüfung: 12 Diagrammspezifikationen, keine Nachrichtenflüsse innerhalb desselben Pools, keine Sequenzflüsse zwischen verschiedenen Pools – **außer in der absichtlich fehlerhaften Korrekturvorlage**, die von den Lernenden verbessert werden soll.
- Prüfung: w10 enthält genau zwei XOR, zwei AND (Aufspaltung und Zusammenführung) und die Rückschleife Motivkorrektur → Motivprüfung. Ein Pfad des AND geht zum Design, der andere ins Lager. Aus beiden Zweigen führt ein Sequenzfluss in das AND-Join.
- Export: 12 SVG-/PNG-/Draw.io-Pakete erzeugt und die referenzierten Musterdiagramme auf Vorhandensein geprüft.
- **DOM-Renderprüfung erfolgreich:** alle Kapitel und Testaufgaben erzeugen HTML ohne fehlende Daten-Properties.
- **Netlify-Build erfolgreich:** `dist/` enthält das Frontend, Diagramme und Illustrationen. Quellcode für Funktionen und Tests ist außerhalb von `dist`.

## Grenzen

Ein echter, vollständiger interaktiver Browsertest in Chromium konnte in dieser Entwicklungsumgebung **nicht erfolgreich abgeschlossen werden**; der Headless-Prozess blieb beim Start hängen. Deshalb sind reale Drag-and-drop-/Touch-Bedienung sowie Darstellung auf Schulgeräten nicht als abschließend geprüft zu verstehen. Netlify-Cloud-Login, Blob-Speicherung, Lehreransicht und PDF-Export sind durch automatisierte Mock-Tests geprüft, **nicht** durch einen produktiven Live-Test der veröffentlichten Website. Die Draw.io-Selbstbewertung prüft keine tatsächlich gezeichneten Diagrammdateien. Ein ergänzender manueller fachlicher Vergleich der komplexeren Musterlösungen ist vor Unterrichtseinsatz sinnvoll.

## Deployment-Hinweise

UE 4 enthält eigene Netlify-Blobs-/Session-Kennungen. Die Version kann die **bisherige UE-4-Site** ersetzen. Nicht über die Netlify-Site der UE 2 oder UE 3 deployen. `TEACHER_ACCESS_CODE` bleibt eine Umgebungsvariable (mindestens zwölf Zeichen); sie darf nicht öffentlich in Dateien liegen. Bestehende UE-4-Lernstände bleiben wegen unveränderter Aufgaben-IDs und Speicherkennungen grundsätzlich erhalten; veränderte Aufgaben **w8, w10, m7** sollten im Unterricht neu bearbeitet werden. Vor Veröffentlichung ein Backup der bestehenden UE-4-Site erstellen, danach Login und Lernstände mit Testkonten überprüfen.
