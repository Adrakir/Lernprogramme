# MatheKompass · Lernstudio für die zweite Klassenarbeit

Im [Lernstudio](https://adrakir.github.io/Lernprogramme/mathematik/MatheKompass.html#lernstudio) öffnet „Beispiel“ den ersten Lernschritt einer Station. Über „Üben“ kann man ihn überspringen. Das bisherige [Prüfungstraining](https://adrakir.github.io/Lernprogramme/mathematik/MatheKompass.html#preparation) bleibt erreichbar.

## Abgleich der 30 Verbesserungen

| Nr. | Bereich | Umgesetzter Umfang und Grenzen |
|---|---|---|
| 1 | Musteraufgaben | Eigene Beispiele in den regulären Modulrunden und neun vertiefte Beispiele im Lernstudio. Die Abschlussaufgabe der Kurzrunde bleibt ohne Hilfe. |
| 2 | Erklärungsstufen | Kurzfassung, Rechenweg oder ausführliche Erklärung. Schrittsteuerung, Pause und langsame Wiedergabe. |
| 3 | Fehlerursachen | Antwortabhängige Hinweise, bei nicht eindeutigen Ergebnissen allgemeiner Tipp. |
| 4 | Fehlerheft | Eingabe, Notiz, Hinweis und späterer Korrekturstatus der Lernstudio-Aufgaben. |
| 5 | Fokus | Reduzierte Navigation. Escape beendet die Ansicht. |
| 6 | Kompetenzlandkarte | Neun Stationen mit je 20 Übungen. Frühere Ergebnisse aus dem Prüfungstraining werden separat ausgewiesen. |
| 7 | Tafel | Größere Schrift, Ergebnisse verdecken, persönliche Berichte und Eingaben ausblenden. |
| 8 | Unterricht | Phasen für 15, 30, 45 oder 90 Minuten mit thematischen Leitfragen. |
| 9 | Anforderungen | Ausführen, Verknüpfen und Beurteilen über drei unterschiedliche Arbeitsaufträge. Die Lehrkraft beurteilt die Begründungen. |
| 10 | Arbeitsblätter | Thema, Anzahl, Aufgabenausschnitt und optionale Lösungsseite im Druckdialog. |
| 11 | Kompetenzbericht | Letzter Versuch pro Aufgabe, mit Hilfe, selbstständig oder offen. |
| 12 | Kerncurriculum | Thematische Zuordnung für Jahrgang 5/6 mit [Originaldokument](https://cuvo.nibis.de/cuvo.php?p=download&upload=411). |
| 13 | Elternübersicht | Familienansicht des Lernstudios und Link zur bisherigen Gesamtübersicht. |
| 14 | Wochenplan | Sieben Tage mit fälligen Aufgaben und vorgeschlagenem Tagesumfang. |
| 15 | Grundlagen | Bei zwei Fehlern unter den letzten drei Antworten wird Förderung angeboten. Das ist ein Lernhinweis, keine Diagnose. |
| 16 | Elterninfos | Praktische Gesprächsimpulse pro Station. |
| 17 | Übertragen | Die bestehende Gesamtsicherung umfasst die Lernstudio-Daten. Das Lernstudio wertet bis zu 800 letzte Abgaben aus. |
| 18 | Zeit | Geschätzte aktive Sekunden bis zur Abgabe. Lesen außerhalb der Übung und Zeit in inaktiven Fenstern werden nicht mitgezählt. |
| 19 | Visuelle Tests | Bildvergleich zwischen den Schritten und nach Rückkehr zum Ausgangsbild, Hell/Dunkel und Breitenprüfung. Keine langfristige Referenzbildserie. |
| 20 | Barrierefreiheit | Sichtbarer Fokus, Tastatur, Textalternativen, reduzierte Bewegung und Kontrastprüfung der neuen Farbpaare. Vollständige WCAG-2.2-AA-Prüfung offen. |
| 21 | Leistung | Nachgelagerte Darstellung von Modellen außerhalb des sichtbaren Bereichs, zwischengespeicherte Musteraufgaben und Startzeitmessung im Browser-Test. Reale Messwerte stehen aus. |
| 22 | Browser | Tests für Chromium, Firefox und WebKit mit mobilen Profilen eingerichtet. Ergebnisse und Prüfung auf echten Geräten offen. |
| 23 | Actions | Checkout und Setup Node auf v6 umgestellt. |
| 24 | Sicherungstest | Lokale Prüfung von gültigen und beschädigten Einträgen. Browser-Test für den Export und die Wiederherstellung in einem frischen Profil ergänzt. |
| 25 | Fehlvorstellungen | Beispielsweise Rechnung von links trotz Malzeichen, Astwert statt Gesamtergebnis, 100 Minuten pro Stunde, zu hohe Rundungsgrenze. |
| 26 | Hilfen abbauen | Nach erfolgreicher angeleiteter Aufgabe beginnt die nächste ohne eingeblendeten Tipp. Hilfe bleibt abrufbar. |
| 27 | Wiederholung | Fehler sofort, selbstständige Treffer nach 1, 3 und 7 Tagen. |
| 28 | Fördermodus | Aufgabentipp und kleine Zwischenübung mit eigener Rückmeldung. |
| 29 | Begründung | Freitext zu Rechenweg und Regel wird mit der Antwort gespeichert. Es gibt keine automatische Benotung des Texts. |
| 30 | Wegvergleich | Zweite Strategie mit Vergleich und Reflexionsfrage zu jeder der neun Musteraufgaben. |

## Prüfnachweis

- 72 lokale Node-Tests bestanden. Für die PDF-Tests wurde jsPDF 4.2.1 aus der bestehenden Offline-Datei verwendet. Der neue Test zu Musteraufgaben umfasst 450 Aufgabenart-Stufen-Kombinationen mit jeweils vier Startwerten.
- Die JavaScript-Syntax des fertigen HTML-Bündels wurde geprüft. Ein zusätzlicher lokaler Komponententest ohne Browser durchlief neun Stationen mit je einer falschen und einer korrigierten Antwort, das Fehlerheft, Familie, Unterricht, Sicherungsprüfung und die 1.800 Musterfälle.
- Der lokale Build nutzt die bestehende HTML-Datei mit den übersetzten Änderungen. GitHub Actions hat anschließend die erste Fassung neu gebaut. Für die letzte Kontrastkorrektur ist ein erneuter Build vorgesehen. Auf GitHub Pages wurden im Desktop-Browser die neun Stationen, der Rechenbaum bis zum Endergebnis, der Hell-Dunkel-Wechsel, die Tafelansicht, die Arbeitsblattvorschau und die Rückkehr aus dem bisherigen Prüfungstraining geprüft. Beim Test der Lösungsseite fiel ein Trennpunkt auf, der wie ein Malzeichen aussah. Die Antwort steht dafür nun in einer eigenen Zeile.
- Zur erneuten Prüfung im Quellcodeordner dienen npm ci, npm run typecheck, npm run test:learning und npm run build:offline. Für die Browserprüfung anschließend python qualitaet/lernstudio.py mit dem installierten Playwright-Browser aufrufen.
