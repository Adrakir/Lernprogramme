# NeuroKompass – ADHS & AuDHS für Erwachsene

## Alltagshilfe, verständliche Ergebnisse und Bewegungsreduktion
- [Alltag verstehen](./alltag.html) verbindet zehn selbst formulierte, **nicht validierte** Einstiegsfragen, ein freiwilliges 14-Tage-Tagebuch, ein Glossar, Alternativerklärungen und eine schrittweise Ergebniserklärung. Die Auswahl der zehn Fragen ist kein Ersatz für ein Screening und erzeugt keine Punktzahl.
- Das Tagebuch erfasst Schlaf, Konzentration, Reize, Termine, Impulse, Stimmung und hilfreiche Bedingungen. Sein Balken zählt ausschließlich Tage mit Notizen, nicht die Stärke von Symptomen. Ein lokaler Druck-/PDF-Bericht und freiwilliger JSON-Export/Import erlauben die Gesprächsvorbereitung; die Daten bleiben ohne explizite Aktivierung nur in der Sitzung. Die eigene lokale Sicherung kann unabhängig von anderen Modulen gelöscht werden.
- Die Lernstationen enthalten Textalternativen, bestehende eigene Illustrationen und Animationen sowie ein neues Schaubild zu möglichen Einflussfaktoren. Eine seitenübergreifende Einstellung „Animationen reduzieren“ funktioniert unabhängig von der Betriebssystemeinstellung; sie speichert nur diese Darstellungspräferenz im Browser. Systemeinstellungen für reduzierte Bewegung bleiben zusätzlich wirksam; auch programmatisches Scrollen wird dann unmittelbar statt animiert ausgeführt.
- Die Fallwerkstatt umfasst acht fiktive Erwachsene mit unterschiedlichen Lebenssituationen. Direktlinks wie `index.html#tools` öffnen nun das passende Modul. Eine unabhängige fachliche Prüfung der Inhalte ist nicht erfolgt; ein Prüfdatum wird daher nicht behauptet.
- Automatische Browserprüfungen decken Speicher-Opt-in, Wiederherstellung, JSON, Textalternativen, Tastaturbedienung, Bewegungseinstellung und Mobilansicht ab. Ein vollständiger manueller WCAG-Kontrastaudit einschließlich aller Zustände, Bilder und echter Screenreader bleibt erforderlich.

## Fortschritt und Quellenhinweise
- Die Startseite zeigt den lokal gesicherten Fortschritt für ASRS-6, die 41-Fragen-Selbstreflexion und die 100-Fragen-Vertiefung; eine Fortsetzen-Empfehlung wird aus den Zeitstempeln dieser ausdrücklich gespeicherten Stände abgeleitet.
- Ohne aktivierte lokale Speicherung bleiben Fortschrittsanzeigen leer. Zusätzlich speichert der Wiederaufnahmehinweis keine Antworten, sondern nutzt nur die Zeitstempel in den bestehenden lokalen Sicherungen.
- Die Fragebögen zeigen Lesezeiten, Quellenverweise und Brotkrumennavigation. Direkt vor Beginn der 100-Fragen-Vertiefung wird deren nicht-validierter, nicht-diagnostischer Status nochmals hervorgehoben.
- Der ASRS-6-Ergebnistext verwendet „Hinweis auf weiteres Abklärungsbedürfnis“ und erklärt, dass die Auswertungsregel keine Diagnosewahrscheinlichkeit bedeutet; die originale Schwellenlogik bleibt unverändert.

## Überarbeitung der Einstiegsseite – 1. Dezember 2026
- Die Hauptnavigation ist in vier Bereiche gruppiert; die Startseite priorisiert den ASRS-6-Einstieg und bietet drei zielgruppenorientierte Wege.
- Der eigenständige 41-Fragen-Bogen heißt sichtbar „ADHS-Selbstreflexion“ und wird klar als nicht diagnostisches, nicht validiertes Lernmaterial beschrieben.
- Quellen und Grenzen, AuDHS-Begriff, veränderte Symptomdarstellung über die Lebensphasen, mögliche Alternativerklärungen und Datenschutzdetails sind direkt auf der Startseite auffindbar.
- Tastaturbedienbarer „Zum Inhalt springen“-Link, sichtbarer Screening-Hinweis und ein knapper Verweis auf medizinische Hilfe in Deutschland ergänzen den Einstieg. Automatisierte Browserregression prüft diese Inhalte; ein manueller Screenreader-/Kontrasttest bleibt erforderlich.
- Ergebnisbereiche enthalten illustrierte Alltagssituationen, erklärte Antwortbalken und einen vierstufigen Gesprächsleitfaden. Die Grafiken werden ausdrücklich nicht als Diagnose oder Wahrscheinlichkeit dargestellt.

## Start und Veröffentlichung
- Einstieg: [index.html](./index.html)
- Nach GitHub-Pages-Veröffentlichung: https://adrakir.github.io/Lernprogramme/adhs-audhs-erwachsene/
- Stand: 2026-12-01
- Eigenständige App in diesem Unterordner; die bestehenden Schüler-Apps bleiben unverändert.
- Technisch eine eigenständige HTML-Datei ohne Framework, Tracking, Backend oder externe JS-Abhängigkeiten.

## Aktueller Funktionsumfang
1. Offizielles deutschsprachiges ASRS-v1.1-Kurzscreening (6 Fragen, Originalwortlaut; lizenzkonforme Attribution) mit Frage-spezifischer binärer Schwellenwertung und 4/6-Abklärungsgrenze.
2. **DIVA-5-Fachbereich**: Erklärung des Fachinterviews, der 18 ADHS-Kernsymptome, der 2 Lebensphasen, von Funktionsbereichen und Lizenzbedingungen. Offizieller Direktlink zum Original.
3. **Eigenständiger 18-Kriterien-Lerntrainer**, ausdrücklich **kein DIVA-5-Interview**, mit Erwachsenen- und Kindheitsbeispielen, Freitext, Entwicklung, Dauer, Lebensbereichen, Kontext und Differenzialdiagnostik.
4. 12 eigens formulierte Autismus-Lernfragen mit rein beschreibender Domänenübersicht (keine Autismusdiagnose, keine erfundene Cut-off-Schwelle).
5. AQ-10: Nur manuelle Eingabe eines bereits am offiziellen Original korrekt ermittelten Gesamtwerts; NICE-Empfehlung ab 6/10, ohne Einbindung der Originalfragen.
6. AuDHS-Lernmodul mit getrennter ADHS-/Autismus-Betrachtung und Kombinationsinterpretation ohne Pseudodiagnose.
7. Acht fiktive Erwachsenenfälle mit Aufgaben und didaktischen Musterlösungen.
8. Druckansicht (Drucken/als PDF speichern), optionaler JSON-Export, Farbmodus, Schriftvergrößerung, mobiler Aufbau.

## Inhaltliche Grenzen und Rechtliches
- Die DIVA Foundation verbietet das freie Reproduzieren, Umformulieren oder automatisierte Auswerten des DIVA-5-Originalinterviews. **Keine** DIVA-5-Originalfragen verwenden oder den eigenen 18-Kriterien-Trainer als DIVA-5 bezeichnen. Offizieller Link: https://www.divacenter.eu/diva-5/about-diva-5/
- ASRS v1.1 kann laut NYU als elektronische Kopie genutzt werden, wenn Wortlaut erhalten bleibt und korrekt attribuiert wird: https://license.tov.med.nyu.edu/product/asrs6Qscreener
- Die nicht validierten Lernfragen erhalten keine diagnostischen Grenzwerte.
- NICE NG87/CG142: Screening allein begründet keine Diagnose.
- Eingaben verbleiben im flüchtigen Browserzustand. Das optionale JSON kann Freitextnotizen enthalten; vertraulich behandeln.
- App enthält ausschließlich Inhalte für Erwachsene.

## Technische Prüfung 2026-11-10
- JavaScript via dynamischem Syntaxcheck erfolgreich geparst.
- 9 logische Testfälle erfolgreich: Inhalte (6, 18 = 9+9, 12, 5), ASRS-Schwellen, unvollständige Auswertung, Zähler, HTML-Escaping.
- GitHub-Pages-Deployment nach Quellcodecommit erfolgreich; kein realer iOS-/Android-End-to-End-Test und keine Live-HTTP-Prüfung durchgeführt.
- Vor neuen Änderungen: Projektcode sichern, vorherige Auswertungsschwellen überprüfen, auf echten Endgeräten testen.

## Mögliche nächste Qualitätsstufe
- Accessibility-Audit mit echten Screenreadern und Tastaturnavigation.
- Browsertests auf iOS Safari, Android und Desktop, einschließlich Druck- und Exportszenarien.
- Professionelle Quellen- und Lizenzprüfung insbesondere für zusätzliche normierte Fragebögen.
- Erweiterung der Fallwerkstatt um strukturierte differentialdiagnostische Entscheidungswege.

## Eigenständiger ADHS-Übungstest (2026-11-10)

- Direktlink: [uebungstest.html](./uebungstest.html)
- Eigenständig formulierter Übungsfragebogen für **Erwachsene** (kein DIVA-5, ASRS, WURS-k oder validierter Screeningtest).
- 18 Themen aus den Bereichen Aufmerksamkeit/Organisation und Aktivität/Impulsivität, jeweils mit einer eigenen Frage für das Erwachsenenalter und einer retrospektiven Frage für die Zeit vor dem zwölften Geburtstag (36 Antworten).
- Fünf weitere Fragen zu den Auswirkungen auf Beruf, Haushalt, Beziehungen, soziale Kontakte sowie Freizeit/Selbstbild. Insgesamt 41 Antworten.
- Mehrseitige, mobilfreundliche Schrittfolge mit Zurück/Weiter, „Weiß ich nicht“, Fortschrittsanzeige und optionalen Beispielsnotizen.
- Automatische **rein beschreibende** Auswertung: Häufigkeiten der Antworten „oft“/„sehr oft“ nach Bereich und Lebensphase, unklare Antworten, Belastung pro Lebensbereich. Keine klinischen Cut-offs, Diagnosewahrscheinlichkeit oder Subtypen-Klassifikation.
- Druck-/PDF-Funktion über den Browser, freiwilliger JSON-Export, Kontrast- und Schriftanpassung, ein fiktiver Demo-Fall mit sichtbarer Kennzeichnung.
- Keine automatische Speicherung und kein Netzwerkversand persönlicher Antworten; nur externe Informationslinks werden durch aktives Anklicken geöffnet.
- Verlinkung aus der NeuroKompass-Startseite, Navigation und DIVA-5-Infoseite.
- Quelle für fachliche Diagnostikgrenzen: https://www.nice.org.uk/guidance/ng87/chapter/recommendations und für DIVA-5-Nutzungsbedingungen https://www.divacenter.eu/faq/.

### Technische Prüfung
- Browser-Skript syntaktisch geprüft, 18 Fragen in 2 Bereichen (9/9), 5 Beeinträchtigungsbereiche, insgesamt 41 Felder.
- GitHub Pages für spätere Releases prüfen; manueller Endgerätetest (echtes iPhone, Android, Desktop) noch ausstehend.

## Visualisiertes Lernen – 2026-11-10

### Neue Seite
- [visualisieren.html](./visualisieren.html) (öffentlicher Link: https://adrakir.github.io/Lernprogramme/adhs-audhs-erwachsene/visualisieren.html).
- Acht Lernstationen: Aufmerksamkeit (Reize ein-/ausblenden), Planung (Schrittfolge), Impulsivität (Impuls–Pause–Antwort), Sensorik (Reizregler), Entwicklung (Kindheit / Erwachsenenalter), AuDHS (zwei einzeln und gemeinsam untersuchte Bereiche), didaktischer Auswertungsvergleich (fiktive Balken) sowie ein Wissenstest mit vier Rückmeldungen.
- Fünf eigens gezeichnete und im Repo gespeicherte SVG-Vektorbilder: `assets/aufmerksamkeit.svg`, `assets/planung.svg`, `assets/impulsivitaet.svg`, `assets/reizverarbeitung.svg`, `assets/au-dhs.svg`. Keine Stockbilder, keine externe Bildbibliothek.
- Animationen über HTML/CSS/JavaScript ohne externes Skript und ohne Tracking. Für Bewegung gibt es einen Pausenknopf und `prefers-reduced-motion`-Unterstützung.
- Illustrationen mit Alternativtexten, reagierender mobilen Darstellung und Tastatur-freundlichen Steuerelementen.

### Integration
- `index.html`: neuer Navigationslink und Vorschaubereiche mit eigenen Illustrationen; Animationen aus den Bereichen Autismus, AuDHS, DIVA-5, Fallwerkstatt und Auswertung erreichbar.
- `uebungstest.html`: Illustrationen für Aufmerksamkeit, Hyperaktivität/Impulsivität und Alltagsauswirkungen werden abhängig vom aktuellen Fragebereich angezeigt. Direktlinks führen zur passenden Animation. Die 41 Antwortfelder, ihre Werte und die reine Lern-Auswertung bleiben unverändert.

### Verifikation
- Alle drei Inline-Skripte konnten syntaktisch interpretiert werden.
- Link- und Bildpfade anhand der GitHub-Dateien geprüft; fünf SVG-Dateien enthalten Bildtitel und Beschreibungen.
- 15 simulierte DOM-Laufzeittests für die visuellen Interaktionen bestanden; dies ist **kein** tatsächlicher Browser-, iOS- oder Android-Test.
- Inhaltliche Referenzen: https://www.nice.org.uk/guidance/ng87/chapter/recommendations und https://www.nice.org.uk/guidance/cg142/chapter/recommendations sowie https://www.divacenter.eu/diva-5/about-diva-5/.
- Keine medizinische oder diagnostische Aussage aus den Modellen ableiten.

### Offene Endgeräte-Checks
- iPhone Safari, Android (Chrome/Edge), Desktopbrowser inkl. Dark Mode, Screenreader, `prefers-reduced-motion` und browserseitige PDF-Druckausgabe manuell prüfen.

## Verbesserungsrunde – 10. November 2026 (Erwachsenen-App)

### 1. Freiwillige lokale Wiederaufnahme
- Haupt-App und `uebungstest.html` besitzen getrennte, ausdrücklich aktivierbare lokale Sicherungen (`localStorage`). Vor Einwilligung wird **nichts automatisch dauerhaft gespeichert**; der Speicherknopf zeigt den aktiven Zustand an.
- Die Sicherungen behalten Antworten, Notizen und (in der Haupt-App) ausdrücklich importierte Übungsdaten. Sie werden beim erneuten Laden nur dann wiederhergestellt, wenn die lokale Speicherung zuvor eingeschaltet wurde.
- Deaktivieren entfernt die gespeicherte Kopie. Zusätzlich existieren Löschknöpfe. Auf geteilten Geräten ist die Speicherung nicht empfohlen; browserseitiger Speicher ist nicht verschlüsselt.
- Export bleibt manuell, und passende JSON-Dateien können wieder importiert werden. Der Import prüft Struktur, Antwortbereiche, Zeichenzahl und Dateigröße (max. 256 KB) und lehnt fehlerhafte Dateien ab.

### 2. Getrennte gemeinsame Ergebnisübersicht
- Die Haupt-App akzeptiert den JSON-Export des 41-Antworten-Übungstests und zeigt Häufigkeiten für Erwachsen-/Kindheitsangaben und fünf Lebensbereiche **getrennt** von ASRS, Autismus, AQ-10 und dem eigenständigen Kriterien-Trainer.
- Kein validierter gemeinsamer ADHS-/AuDHS-Gesamtscore, keine automatische Diagnose. Übungsdaten sind als fiktiver Fall markiert, wenn sie im Übungsmodus erzeugt wurden.
- Haupt-App-JSON-Exporte können ebenfalls wieder eingelesen werden; ein neuer Export kann die importierten Übungsdaten und den bestätigten AQ-10-Originalwert enthalten. Auch der AQ-10-Wert bleibt beim Export-/Import-Rundlauf erhalten.

### 3. Erweiterte Fallarbeit
- [falltrainer.html](./falltrainer.html): sechs fiktive Erwachsenenfälle (Anna, Robert, Mira, Daniel, Samira, Leonie) mit drei Entscheidungen pro Fall = 18 didaktische Aufgaben.
- Zu jeder Entscheidung gibt es eine gezielte Hilfe und eine fachlich begründete Rückmeldung. Bearbeitungsstand, richtige Entscheidungen, Fallstatus, Ergebnisse und Druckansicht sind integriert.
- Separater direkt im Browser aufrufbarer Lehrkraftbereich mit Unterrichtsablauf, Reflexionsfragen und einem transparenten 8-Punkte-Bewertungsraster für Fallanalysen.
- Die Lernpunktzahl ist ausdrücklich **keine** ADHS-/Autismus-/AuDHS-Diagnostik.
- Kein Zwang, persönliche Gesundheitsangaben in einer Unterrichtssituation zu machen.

### 4. Lesbarkeit, Barrierefreiheit und Qualität
- Beschriftete Radiogruppen im Hauptformular; größere Schrift auch für Fragebeschriftungen und Hinweise; kontrastreiche Darstellung, responsive Navigation und Tastaturbedienung.
- Automatisierte Browserregression in [qa-browser.cjs](./qa-browser.cjs), GitHub Action `.github/workflows/adhs-audhs-browser-tests.yml` (Chromium, Ubuntu 24.04); 18 Szenarien inklusive Speichern, Import, Export, sämtlicher Fallentscheidungen und 390px-Mobilansicht.
- Diese Browser-Tests ersetzen keine manuelle Prüfung in iOS Safari, Android Chrome/Edge, mit VoiceOver/TalkBack oder gedrucktem PDF.
- Diagnoseverfahren bleiben nach Rechte- und Fachgrenzen getrennt; DIVA-5 wird nicht nachgebaut.

### Nächste manuelle Abnahme
1. Safari auf einem echten iPhone: Touch-Ziele, Radioauswahl und Dateiimport, Rückkehr aus dem Hintergrund.
2. Android Chrome/Edge: Kontrastwechsel, Tastatur, Schriftgröße, Import und Export.
3. Tastatur und Screenreader: Navigation, Beschriftung aller Bedienelemente, richtige Fokus-Reihenfolge, Feedbackansage.
4. Druck/als PDF speichern: Seitenumbrüche, Lesbarkeit und Vollständigkeit der Ergebnisübersichten.

### Letzte bestätigte Tests
- 18 von 18 Chromium-Browserszenarien erfolgreich; GitHub-Pages-Deployment erfolgreich (10.11.2026). Prüfprotokoll in der GitHub Action. Ein tatsächlicher Test auf iOS Safari und Android Chrome/Edge ist weiterhin offen.

## JSON-Export auf Mobilgeräten und Auswertung älterer gespeicherter Tests (10.11.2026)

- Für die Haupt-App und den eigenständigen 41-Antworten-Übungsbogen startet der JSON-Export einen Download über einen kurz in das Dokument eingefügten Download-Link. Der erzeugte Blob-Link bleibt ausreichend lange verfügbar, sodass insbesondere mobile Browser nicht durch das sofortige Freigeben der URL blockiert werden.
- Zusätzlich öffnet sich jeweils ein sichtbarer Sicherungsbereich mit „Download erneut versuchen“, „Über Teilen sichern“ (nur bei Browserunterstützung), „JSON-Text kopieren“ und einem auslesbaren Textfeld für manuelles Kopieren. Diese Schritte sind Fallbacks – Browser können Downloads weiterhin unterschiedlich behandeln.
- Die Daten können Notizen und gesundheitsbezogene Lernangaben enthalten. Teilen/Kopieren erfolgt nur nach aktiver Auswahl, ohne automatische Netzwerkübertragung durch die App.
- Bereits lokal gespeicherte Tests aus den bisherigen Datenschemata `neurokompass.exercise.v1` und `neurokompass.main.v1` bleiben lesbar; beim Wiederherstellen werden die neuen **ausführlichen Auswertungstexte** aus den alten Antworten aufgebaut, ohne erneute Testbearbeitung.
- Bestehende JSON-Dateien können wie zuvor per Import wiederhergestellt werden; sowohl Haupt-App als auch Übungstest unterstützen die bisherige Datei-Struktur.
- QA: Browser-Regressionstest umfasst den Download beider JSON-Dateien, erneutes Herunterladen, sichtbare Textfallbacks, Import und das Wiederaufbauen ausführlicher Berichte aus gespeicherten Bestandsdaten.

## Autismussensible Bedienung – Überarbeitung vom 10.11.2026

**Ziel:** Erwachsenengerechte, vorhersagbare und reizärmere Lernumgebung. Dies ist eine technische/didaktische Umsetzung, kein Beleg aus einer durchgeführten Usability-Studie mit autistischen Erwachsenen.

- **Seitenübergreifender Ruhemodus:** Alle vier Seiten (`index.html`, `uebungstest.html`, `visualisieren.html`, `falltrainer.html`) bieten einen eigenen Ruhemodus-Schalter. Bei Aktivierung: CSS-Animationen und Übergänge aus, Bewegungs- und Schatteneffekte reduziert, dekorative Bilder ausgeblendet. Die Präferenz wird separat als `neurokompass.preferences.v1` in localStorage gehalten und auf allen Seiten der gleichen GitHub-Pages-Origin gelesen. Der gespeicherte Schalter enthält **keine Gesundheits-/Testergebnisse**. Zusätzlich wird `prefers-reduced-motion` respektiert.
- **Autismus-Lernfragen als 12-Schritte-Abfolge:** Jeweils eine Frage pro Ansicht mit fortlaufender Nummer, Fortschritt, konkretem Alltagsbeispiel, Zurück/Weiter, offen lassen, und expliziter Erklärung vor dem Start. Kein Zeitlimit.
- **Präzisere Antworten:** Für eigens formulierte Fragen gibt es neben bekannten Antworten „Manchmal“, „Kommt auf die Situation an“, „Weiß ich nicht“, „Nicht zutreffend“ und „Möchte ich nicht beantworten“. Diese zusätzlichen Antworten sind nicht automatisch positiv oder negativ; die Auswertung unterscheidet häufige Angaben und nicht eindeutig bewertete Antworten. Keine Änderung der lizenzierten ASRS-6-Antwortskala.
- **Rückwärtskompatibilität:** Bisherige numerische Autismus-Antwortcodes `0–3` bedeuten unverändert Nie/Selten/Oft/Sehr oft. Neu für die eigenen Autismus-Lernfragen: `8=Manchmal`, `4=situationsabhängig`, `5=weiß nicht`, `6=nicht zutreffend`, `7=keine Antwort gewünscht`. Für den eigenständigen 41-Antworten-Test bleiben `0–5` unverändert; hinzu kommen `6–8` für eigene Antworten und `5–7` bei den fünf Alltagsauswirkungsfragen. Die JSON-Importvalidierung akzeptiert beide Versionen. Alte lokal gespeicherte Antworten werden automatisch wie bisher angezeigt.
- **Autismus-Lernbereich:** zusätzliche sachliche Informationen zu Masking/Camouflaging und freiwillige Angaben zu Stärken, Interessen und hilfreichen Rahmenbedingungen. Diese Angaben erscheinen beschreibend und **nicht diagnostisch bewertet** im ausführlichen Lernbericht und in JSON-Ex- und Importen. Alte JSON-Dateien ohne diese Felder bleiben gültig.
- **Lesetiefe:** Die ausführlichen Auswertungstexte lassen sich aus- und einklappen. Beim Drucken öffnet die App den vollständigen Bericht, damit er nicht versehentlich im PDF fehlt.
- **Unverändert:** ASRS-6 und seine geprüften Grenzwerte, getrennte ADHS-/Autismus-Screenings, DIVA-5 nur als Informations- und Lernbereich, keine automatische medizinische Diagnostik, bisherige Links/Übungsfälle.

### Weitere Usability-Abnahme empfohlen
1. Mit mehreren **autistischen Erwachsenen unterschiedlicher Bedürfnisse** tatsächlich testen: Wie deutlich ist die Schrittfolge? Sind Beispiele zu konkret oder missverständlich? Lässt sich „Nicht zutreffend“ sicher von „Nie“ unterscheiden? Ist Masking respektvoll und verständlich dargestellt?
2. Ruhemodus und Speicherpräferenz auf echten Android-/iOS-Geräten über alle vier Seiten und Browserneustarts prüfen.
3. Screenreader mit TalkBack und VoiceOver, Tastatur-Navigation sowie Überschriften und Formulargruppen prüfen.
4. Vergleich der Drucklayouts bei zusammengeklappten Berichten; Datensicherheit auf geteilten Geräten prüfen. Keine automatische Sync- oder Cloud-Speicherung.


## Neue Anamnesevertiefung und Arztgespräch – 12. November 2026

**Ziel:** Den bestehenden NeuroKompass für Erwachsene mit vertieften, aber ausdrücklich nicht diagnostischen Fragen und einem strukturierten Arztgespräch ergänzen. Der ASRS-6-Screeningbereich bleibt unverändert, der bestehende 41-Fragen-Übungstest bleibt separat auswertbar; es werden keine Punkte unterschiedlicher Bögen zusammengezählt.

### Neue Seiten

- [vertiefung.html](./vertiefung.html) – **100 eigene Fragen** mit 36 ADHS-bezogenen (18 Themen in zwei Lebensphasen), 32 autismusbezogenen (16 Themen in zwei Lebensphasen), 12 Fragen zu möglichen anderen Erklärungen und Überschneidungen, 12 Fragen zur konkreten Teilhabe und Alltagsfunktion sowie 8 Fragen zum Entwicklungs- und Lebensverlauf.
- [arztgespraech.html](./arztgespraech.html) – **13 strukturierte Notizfelder und 11 Arztfragen** mit anonymisierter Vorlage zum EM-Renten-Fallbeispiel, einschließlich Hinweis auf einen Bruder mit nach Fallangabe diagnostiziertem ADHS und Autismus. Diese Familienangabe ist ausdrücklich kein Diagnosenachweis für die Fallperson.

### Bedienung und Verarbeitung

- Im 100-Fragen-Bogen eine Frage pro Schritt, sechs Antwortmöglichkeiten (einschließlich „Weiß nicht“), Beispiele, optionale Freitexte für konkrete Situationen und deren Folgen, Themenwechsel und Fortschrittsanzeige.
- Auswertung berichtet ausschließlich absolute Häufigkeiten von Antwortkategorien sowie offene/unklare Angaben. **Kein** klinischer Score, Grenzwert, Subtyp, Diagnosetyp oder diagnostische Wahrscheinlichkeit.
- Beide neuen Seiten können unabhängig ausgedruckt oder über den Browser als PDF gespeichert werden; JSON-Import/Export wird unterstützt, Inhalte in Berichten HTML-escaped.
- Keine Datenübermittlung; Speichern von Gesundheitsnotizen ist **nur nach ausdrücklicher lokaler Einwilligung** aktivierbar, unverschlüsselt im Browser. Auf fremden/geteilten Geräten nicht verwenden.
- Die anonyme Fallvorlage in der Arztgesprächshilfe wird nur auf ausdrücklichen Knopfdruck eingefügt. Ohne Knopfdruck werden keine familiären oder medizinischen Fallangaben als persönliche Angaben ausgegeben.
- Hauptseite und 41-Fragen-Test verlinken die beiden neuen Seiten, behalten aber ihre bisherige Auswertung und Datenspeicherstruktur.

### Fachliche und rechtliche Einordnung

- Fachliche Orientierung: [NICE NG87](https://www.nice.org.uk/guidance/ng87/chapter/recommendations) und [NICE CG142](https://www.nice.org.uk/guidance/cg142/chapter/Recommendations). Diagnostik erfordert fachliche Beurteilung, aktuelle und kindliche Entwicklung, mehrere Lebensbereiche, Angaben Dritter nach Möglichkeit, Funktionsbeeinträchtigungen, Begleiterkrankungen und Differentialdiagnosen.
- [DIVA Foundation FAQ](https://www.divacenter.eu/faq/): Original-DIVA-5-Interview darf nicht ohne Lizenz digital nachgebildet oder in ein automatisch diagnostisches Instrument umgebaut werden. Der hier erstellte Fragenkatalog ist **kein DIVA-5**, kein adaptiertes DIVA-5 und kein validierter diagnostischer Test.
- Der Begriff „AuDHS“ beschreibt das gemeinsame Auftreten von ADHS und Autismus; ein Familienbefund oder die Anzahl berichteter Merkmale bestätigt kein eigenes AuDHS.
- Depression, Angst/Panik, Schlafstörungen, Schmerzen, Stress und medikamentöse Effekte werden als mögliche begleitende oder andere Erklärungen mitberücksichtigt. Chronische Überforderung oder Verlust der Belastbarkeit seit 2021 werden **nicht** automatisch einer neuroentwicklungsbedingten Störung zugeschrieben.
- Bei EM-Rentenfragen wird die Einschätzung der Fallperson von der sozialmedizinischen Stundenleistung und der rechtlichen DRV-Entscheidung getrennt.

### Qualitätssicherung

- Alle beteiligten Inline-JavaScript-Blöcke syntaktisch geprüft; Anzahl der neuen Fragen und der Antwortgruppen kontrolliert.
- **14 simulierte DOM-Interaktionsprüfungen** erfolgreich zu Fortschritt, Antwortverarbeitung, HTML-Escaping, Arzt-Vorlage, lokaler Speicherung, JSON-Download und Löschung. Das sind keine echten Browser- oder Mobilgerätetests.
- `qa-browser.cjs` umfasst zwei zusätzliche Playwright-Regressionsszenarien für die neuen Seiten. Die mobile 390px-Prüfung berücksichtigt jetzt sechs HTML-Seiten.
- **Noch nicht bestätigt:** Live-Auslieferung über GitHub Pages, reale Playwright-Ausführung im laufenden Arbeitsschritt sowie iOS-Safari-/Android-Tests, Screenreader- und Druckabnahme.

### Direktlinks

- https://adrakir.github.io/Lernprogramme/adhs-audhs-erwachsene/
- https://adrakir.github.io/Lernprogramme/adhs-audhs-erwachsene/vertiefung.html
- https://adrakir.github.io/Lernprogramme/adhs-audhs-erwachsene/arztgespraech.html

## Abklärungsorientierung in allen Auswertungen – 12. November 2026

- **Haupt-App**: Neuer, gesonderter Ergebnisblock „Welche diagnostischen Möglichkeiten sollten abgeklärt werden?“ trennt ASRS-6, die offiziellen AQ-10-Richtwertinformationen und eigenständig formulierte Lernfragen. Bei Hinweisen aus beiden Bereichen kann eine gemeinsame ADHS-/Autismusabklärung (AuDHS) empfohlen werden – ausdrücklich ohne Diagnosen, Wahrscheinlichkeiten oder gemeinsame Punktsumme.
- **41-Fragen-Übungstest**: Ausführliche Gesprächsorientierung mit häufig genannten Alltagsthemen, Kindesalter, funktionellen Einschränkungen und der ausdrücklichen Aussage, dass dieser Bogen alleine Autismus nicht untersucht.
- **100-Fragen-Vertiefung**: Getrennte Beschreibungen für ADHS- und autismusbezogene Themen, gemeinsame Abklärungsfragestellung, fehlende Kindheitsbelege, Familienanamnese und mögliche Begleiterkrankungen. Diese Auswertung wird auch in den kopierbaren Bericht übernommen.
- **Alte Daten**: Bei Wiederherstellung oder JSON-Import werden die Ergebnisabschnitte aus den bestehenden Antworten neu generiert. Die Haupt-App aktualisiert die neue Orientierung auch sofort nach dem Import oder Entfernen des separaten 41-Fragen-Bogens. Verwertbare Kindheitsantworten werden unabhängig davon erkannt, ob sie „oft“/„sehr oft“ lauten.
- **Rechte und Fachgrenzen**: Kein eigener ADHS-/Autismus-/AuDHS-Cut-off in nicht validierten Fragen; keine DIVA-5-Kopie. Screenings bleiben vom diagnostischen Fachgespräch getrennt.
- **Technische Prüfungen**: 16 isolierte Logiktests mit leeren, auffälligen, unauffälligen, gemischten und unklaren Eingaben bestanden. Drei zusätzliche Browserregressionsszenarien zu allen Auswertungen und ein vierter zu JSON-Import/Neuberechnung in `qa-browser.cjs` hinzugefügt. Die neue JavaScript-Syntax wurde kontrolliert. Die Browser-Suite wurde hier nicht tatsächlich ausgeführt; iOS/Android und Live-GitHub-Pages müssen zusätzlich geprüft werden.
