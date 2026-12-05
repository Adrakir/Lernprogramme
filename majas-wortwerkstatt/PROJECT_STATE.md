# Projektstand – Majas Wortwerkstatt

**Zuletzt aktualisiert:** 06.12.2026 · **Branch:** `main` · **Repository:** [Adrakir/Lernprogramme](https://github.com/Adrakir/Lernprogramme) · **App-Ordner:** `majas-wortwerkstatt/`

> **Wichtig:** Diese Datei ist die Übergabestelle zwischen ChatGPT, GitHub Copilot und anderen KI-Assistenten. Aussagen über "fertig" beziehen sich auf gespeicherten Code, **nicht automatisch** auf browsergetestete oder öffentlich ausgerollte Funktion. Ein neuer Bearbeiter überprüft immer den aktuellen HEAD.

### QA-Härtung (06.12.2026)

- Run 47582278326: Node und Chromium erfolgreich, Cross-Engine 79 bestanden/1 fehlgeschlagen (320px SVG-Überlauf). Referenzkatalog für 100 Prüfungsantworten (d9368de), vollständige Device-Spec-Auswahl (8107fa3), täglicher öffentlicher Smoke mit 40 Routen/Viewport-Kombinationen (8355b29), realistische Wiederherstellungsdaten für Sterne/Kauf/Kleidung/Prüfung (0ceaa1cf), Eltern-HTML für verbleibenden Überlauf (2e11e50). Neue Tests noch nicht abgenommen; Hörtexte nicht akustisch unabhängig geprüft. Offen: visuelle Prüfung, Spiele, pädagogische Gesamtprüfung, Deployment-Gate, reale Geräte.

- Run 47581511194: 226 bestanden, 4 fehlgeschlagen, 30 übersprungen. Dialogtest erfolgreich; drei Offline-Tests erwarteten v18 statt v19; 320px-Überlauf SVG weiterhin 13px. Header/Navigation angepasst (bc0d367), Cache-Erwartung aus sw.js gelesen (4b15709), Import-Rollback bei Schreibfehler (d99b787), Cache v20 und CSS/JS-Versionen, Rollback-Test mit simulierter Quota-Ausnahme (a763452). Erneuter CI-Nachweis offen. Weitere Aufgaben: unabhängige Musterlösungen, reale Domänenfixtures, öffentliche Smoke-Prüfung, visuelle und physische Abnahme.

- Run [47581013903](https://github.com/Adrakir/Lernprogramme/actions/runs/47581013903): 224 bestanden, 5 fehlgeschlagen, 31 übersprungen. Vier Import-Testfehler durch doppelt behandelten Dialog; ein 320px-WebKit-Startseitenüberlauf (13px). Dialogsequenz und Overflow-Diagnose korrigiert (9bf641b); schmale Kacheln mit flex min-width und Umbruch angepasst (cc69da0), CSS-Version und Cache v19 aktualisiert (64d97a5, 56f810e). Erneuter CI-Nachweis erforderlich; Ursache des Überlaufs noch nicht abschließend verifiziert.

- Axe-Audit auf neun Routen und alle fünf Engine-Projekte erweitert (aa909fd); Restore prüft zusätzlich Vorhandensein aller exportierten Domänenschlüssel nach Reload (caff5d8). Node-Job des vorherigen Runs 47581013903 erfolgreich; Browserjobs zum Prüfzeitpunkt noch laufend. Neue Änderungen nicht als abgenommen markieren.

- Ergänzt: Browser-Backup-Transporttest mit Download, getrenntem Kontext, Ablehnung, Abbruch und Wiederherstellung (68b786b); alle zehn Prüfungen auf allen Chromium-Viewports und fünf Engine-Projekten aktiviert (ccdcbcb, 46568fe). Fachliche Wiederherstellung aller Domänen und unabhängige Antworten bleiben offen; neue CI-Ergebnisse ausstehend.

- Audio-Regressionsprüfung für 1, 0.85 und 0.7 mit tatsächlichem Wiedergabefortschritt und pausiertem Audioelement nach Stopp ergänzt: Commit `4023e2ab3a30cbe612288bdf40f2fa28b4ae8314`.
- CI verwendet die vorhandene Lockdatei mit npm ci, verlangt Screenshot-Artefakte und archiviert Testberichte auch bei Erfolg: Commit `66d5771e3c9ed6412bce7d98980daaf763196df7`.
- Historischer Nachweis: Run [42725409667](https://github.com/Adrakir/Lernprogramme/actions/runs/42725409667), 126 bestanden, 49 übersprungen. Neuer Stand noch nicht durch einen erfolgreichen CI-Lauf bestätigt.
- Offen: Backup/Restore, unabhängige Musterlösungen, vollständige Prüfungsdurchläufe auf allen Engines, Produktions-Smoke-Test, echte Geräte und akustische Abnahme. Issue #22 bleibt offen. Keine App-Inhalte oder Speicherkennungen geändert.

### Vier bebilderte Geschichten mit Maja und Stern (15.11.2026)

- Sterns Geschichtenwerkstatt zeigt vier neue Aquarellbilder mit eigenen Lese- und Vorleseseiten. „Der Brief im Wind“, „Die Pfütze mit dem Mond“, „Der Knopf, der sich etwas wünschte“ und „Die Mitternachtsparty mit dem Flüsterdrachen“ haben eigene Direktlinks unter `#stern/`. Die Bildeinstiege verlinken jeweils auf die passende Erzählung.
- Der bestehende Vorleseablauf wird verwendet. Er endet beim Seitenwechsel. Die vier Illustrationen sind als WebP im Offline-Cache v18 enthalten. Browserprüfungen decken Bildauflösung, Vor- und Zurücknavigation, Offline-Aufruf und die Nutzung auf schmalen Displays ab.
- Ausgangsstand: `04b19f7`. Der Commit zu diesem Eintrag enthält Geschichten, Illustrationen und Tests.

### Sterns Geschichtenwerkstatt (15.11.2026)

- Stern ist Majas und Bärlis Freund. Seine Geschichtenwerkstatt `#stern` ist von Start- und Schreibwerkstatt aus erreichbar. Seine aquarellartige Kinderbuchillustration ist als `stern/stern.webp` hinterlegt. Die Vorlagen waren Fotos des Kuschellamms. Die Seiten des geöffneten Buchs sind Stern zugewandt.
- „Das Buch, das sich Geschichten wünschte“ lässt sich lesen oder mit deutscher Gerätestimme vorlesen, auch langsam. Die vier Geschichtenideen enthalten Figur, Ort, Gegenstand und eine Wendung. Jede öffnet einen eigenen Auftrag in der bestehenden Schreibwerkstatt. Entwürfe werden unter dem vorhandenen Lernstandsschlüssel gespeichert und können bei Stern weiterbearbeitet werden.
- Router, Portrait und Styles sind in Cache v17 enthalten. Tests decken Navigation, Bild, Hörsteuerung mit simulierter Stimme, getrennte Schreibentwürfe, Offline-Zugriff und Barrierefreiheit ab. Die Hörbarkeit echter Gerätestimmen bleibt Teil der Geräteabnahme (#22).
- Ausgangsstand: `ca8ab91e`. Die Implementierung und die Prüfungen sind im Commit mit diesem Eintrag enthalten.

### Prüfungsvorbereitung, Hörbedienung und Baumhaus (15.11.2026)

- Startseite mit „Hier weitermachen“ für offene Durchgänge, inklusive Aufgabenposition, Entwurf und geöffneten Tipps. Die drei Lern- und vier Bildkacheln sind weiterhin direkt erreichbar. Prüfungstermine stehen zentral in `prepTopics`; nach dem Termin führen dieselben Links zu den Übungen. Der Kombitest verlinkt auf die Abschlusstests.
- Neu gestartete Nomentests haben fünf Wortbildungs-, fünf Mehrzahl- und fünf Buchstabenaufgaben je Runde mit eigenem Wortschatz. Gespeicherte Durchgänge und ihre Aufgaben-IDs bleiben auf ihrem bisherigen Wortbestand. Alle zehn Abschnitte für Punkte und Baumhaus behalten ihre bestehenden Speicherkennungen.
- Hörverstehen bietet Anhören/Wiederholen, Langsam und Stopp an der Frage. Stimme und drei Tempi sind im aufklappbaren Menü. Auf schmalen Bildschirmen stehen die Antworten untereinander; Zusatzhilfen folgen nach der Frage. Nach Tabwechsel hält der Ton an. Fehlertypen führen zu passenden Nachübungen und, sofern ein Zeitabschnitt zugeordnet ist, direkt zur betreffenden Stelle in der Geschichte.
- Baumhaus und Shop zeigen mit einer Illustration bzw. unmittelbar beim Artikel, wie viele bestandene Tests für ein bestimmtes Ziel fehlen. Der Hinweis berücksichtigt Freischaltschwellen, Taler und bereits bestellte Artikel.
- PWA-Cache v16 löscht ausschließlich frühere Caches der Wortwerkstatt. Offline stehen die zur HTML-Version gehörenden Skripte und Hörgeschichten bereit, einschließlich Teilabrufen der MP3-Dateien. Browserregressionen prüfen den Wechsel von v14, vorhandenen Fortschritt, Sterne/Kauf, die Weiterlern-Funktion, Termine und die Fehlerübungen.
- Ausgangsstand: `289dc5b7a`. Der Commit mit diesem Eintrag enthält die Änderungen und Tests. Die bisherigen statischen Prüfungen sowie Chromium- und Firefox-Szenarien wurden lokal ausgeführt. Echte iPhone-/iPad-Lautsprecher und dort verfügbare Computerstimmen erfordern weiterhin einen Gerätetest (#22); GitHub Pages und CI werden getrennt geprüft.

### Bärlis Adventskalender – 24 Türchen und Geschenke (09.11.2026)
- [x] **24 selbstständige, zusammenhängende Kurzgeschichten** mit Bärli, Maja, Fuji und Minka, Wichteln und einem Weihnachtsfinale; pro Türchen ein eigenes Motiv, eine freiwillige dreifache Deutschfrage, eine deutsche Computerstimme mit 3 Lesegeschwindigkeiten und Stopp. Daten und vollständige Geschenkzuordnung in [`ADVENT_KONZEPT.md`](./ADVENT_KONZEPT.md).
- [x] **Adventsübersicht:** 6 Türen je Seite, 4 Seiten (Handy 2 × 3, Tablet/Desktop 3 × 2). Türchen 1–24 erst ab dem jeweiligen Dezembertag; vergangene Türchen desselben Dezembers nachholbar. November-Vorschau ohne Geschenk; spätere Direktlinks verschlossen.
- [x] **Virtuelle, beständige Geschenke:** Schrankkleidung, Baumhausmöbel und drei neue Level bereits existierender Minispiele (`kart:4`, `melodie:4`, `wolkenwege:4`). Geschenke kosten keine Sterne/Taler; doppelt vorhandene Teile geben höchstens einmal 2 Ersatzsterne. Optionale Fragen bringen einmalig je Türchen 1 Stern; `majas-wortwerkstatt-advent-v1` ist mit der existierenden Lernstandsicherung kompatibel.
- [x] **Baumhaus-Sicherheit:** kostenlose Adventmöbel in `majas-wortwerkstatt-baumhaus-v1` als Preis `0` akzeptieren; sie landen zunächst in der Möbelkiste. Die Bedingung für das Baumhaus (1 bestandener Abschlusstest ≥ 80 %) bleibt erhalten, ebenso das anfangs leere Zimmer mit blauem Sitzsack und Laptop. Bestehende Echtgeld- oder Shopverbindungen gibt es nicht.
- [x] **Startseitenintegration:** bebilderter Adventhinweis unter der unveränderten 3+4-Themen-/Angebotsübersicht; Links in Abenteuermodus, Saison-Schrank und Baumhaus; PWA-Serviceworker mit Adventdateien und aktualisiertem Cache.
- [x] **Prüfungen:** Node-Suite `advent.test.cjs` (24 Datensätze, Geschenkziele, Zeitsperre, Speicherlogik) und Playwright-Suite `e2e/advent.spec.cjs` mit 5 Szenarien für November, 1./6./8./24. Dezember in emulierten Desktop-/Tablet-/Handyansichten. Erfolgreicher kompletter CI-Lauf für initialen Adventstand: [#42716688369](https://github.com/Adrakir/Lernprogramme/actions/runs/42716688369). Drei Advent-Bildschirmaufnahmen (Handy, Tablet, Desktop) wurden gesichtet; Türchen passen in die Bildschirmbreite.
- [ ] **Zu prüfen:** GitHub-Pages-Auslieferung auf dem endgültigen Dokumentations-/Startseiten-Commit separat nachweisen; reale Sprach- und Touchtests auf iPhone/iPad/Android, echte Dezember-Geräteuhr und Export/Import mit Adventgeschenken durchführen. Nie als erledigt markieren, solange nicht tatsächlich geprüft.

### Bärlis neues Baumhaus, Bärli AG-Shop und Regen-/Weihnachtskleidung (09.11.2026)

- [x] **Baumhaus:** neue Route `#baumhaus`; anfangs verschlossen, Freischaltung nach mindestens **einem vollständig bestandenen Abschlusstest mit >=80 %**. Der erste Raum beginnt nur mit Bärli, blauem Sitzsack und anklickbarem Bärli-Laptop; der Laptop öffnet `#baumhaus/shop`. Kein Austausch der bisherigen Startseite oder vier bebilderten Kacheln.
- [x] **Belohnungslogik:** nur zehn verschiedene bestehende Prüfungsschlüssel `hoeren:test:1..5`, `nomen:test:1..5`; 10 **Bärli-Taler** je erstmals bestandenem Test (keine Dopplung bei Wiederholungen, Bestwert wird beim erfolgreichen Abschluss unverzüglich gespeichert). Shopgeld **getrennt** von Sternen, Käufen und Lernstand. Bei gespeicherten älteren Prüfungsergebnissen nachträgliche Freischaltung ohne Neustart.
- [x] **Gelb-blauer fiktiver Shop „Bärli AG Osnabrück“:** 54 virtuelle Artikel in acht Abteilungen – Möbel samt Bett, drei Bettwäschen und Nachttisch; Deko; Tapeten; Bücher; Elektrogeräte; Weihnachtsausstattung; besondere Möbel; zweites Zimmer. Abteilungsfreischaltungen bei 1/1/3/4/5/6/8/10 bestandenen Prüfungen; jedes Objekt nur einmal bestellbar, keine realen Käufe.
- [x] **Raumeinrichtung:** Einkauf stellt bewegliche Artikel automatisch auf; Möbel auswählen, Pfeile oder Klick/Tipp auf Raum zum Verschieben, Einlagern und wieder Aufstellen, Tapete auswählen, Weihnachtsbaum mit Kugeln schmücken, Möbel zwischen zwei Räumen verschieben. Bettwäsche wird beim Kauf an ein vorhandenes Bett angelegt. Layout für Handy/Tablet/Desktop, Originalfigur Bärli sichtbar.
- [x] **39 weitere Kleidungsstücke/Utensilien** in `baerli-saison.js`, **10 Regensachen und 29 Weihnachtsartikel**, darunter Weihnachtsmütze, Weihnachtskleid, Rentierpullover, Nikolausmantel, Regenmantel, Regenmütze, Gummistiefel, kleiner Baum, Christbaumkugeln, Lichterkette, Kerze und Winterlesebuch. Eigene Schrankabteilung `#baerli/schrank/saison` mit zwei bebilderten Unterkategorien; alle alten Gegenstände bleiben erhalten.
- [x] **Speicher-/Backup-Kompatibilität:** neuer eigener Schlüssel `majas-wortwerkstatt-baumhaus-v1` unter bestehendem Exportpräfix; bestehende `majas-wortwerkstatt-sternenbeutel-v1`, `majas-wortwerkstatt-baerli-auswahl-v1`, `majas-wortwerkstatt-klassenarbeiten-nov2026-v1` bleiben unverändert. `sw.js` offline Cache `v8`, eigene JS/CSS-Dateien im PWA-Cache.
- [x] **Automatisierte Tests ergänzt:** `baumhaus.test.cjs`, `baerli-inventar.test.cjs`, `e2e/treehouse-and-shop.spec.cjs` – Prüfungsschwelle, Doppelzählung, Platzieren, Bettwäsche, Weihnachtskugeln, zweites Zimmer, echte Klickabläufe und mobile Viewports. Screenshots werden als GitHub-Actions-Artefakt `maja-baumhaus-shop-review` erzeugt. **GitHub-Actions-CI inklusive Chromium-Emulation erfolgreich:** [Run #42715386734](https://github.com/Adrakir/Lernprogramme/actions/runs/42715386734), **GitHub Pages erfolgreich veröffentlicht:** [Run #42715386752](https://github.com/Adrakir/Lernprogramme/actions/runs/42715386752) (Commit `5818712b6`). Saison-Screenshots für Desktop, Tablet und Handy-Emulation unter dem CI-Artefakt `maja-saison-schrank-review` gesichtet; Weihnachtsmütze und Regenponcho sichtbar und ohne überlaufende Buttons.
- [ ] **Offen:** echte Geräteabnahme auf Safari/iPhone/iPad sowie Android, manuelle Betrachtung aller 54 Artikel-Illustrationen und kombinierter Saison-Outfits. Keine echten Versandvorgänge, Konten oder Zahlungsabwicklung erwünscht.

### Bärlis Schrank erneut erweitert (09.11.2026)
- [x] **38 neue Artikel:** 18 Kleidungsstücke in den sechs vorhandenen Kategorien und 20 Utensilien in drei zusätzlichen Fächern (**Taschen & Körbe**, **Linke Pfote**, **Rechte Pfote**). Jede Sache hat eine eigene SVG-Zeichnung mit festen `bw26-*`-Artikel-IDs und Sternpreis zwischen 3 und 7. Der Katalog liegt getrennt in [`baerli-neue-sachen.js`](./baerli-neue-sachen.js) und wird **vor** dem Kleiderschrank-Modul geladen.
- [x] **Vier Outfit-Ideen:** Schul-Bärli, Regen-Bärli, Detektiv-Bärli, Musik-Bärli; Mehrfach-Anprobe ohne Ausgabe von Sternen. „Meine vorhandenen Sachen anziehen“ setzt nur bereits erworbene Artikel auf die jeweiligen Slots; keine automatischen Käufe. Direkte Links führen aus den Sets zu den einzelnen Artikeln.
- [x] **Bestehende Daten erhalten:** Die ursprünglichen Speicherkennungen `majas-wortwerkstatt-sternenbeutel-v1` und `majas-wortwerkstatt-baerli-auswahl-v1` bleiben unverändert; bisherige Artikel und Käufe werden übernommen. Kleidung/Taschen/linke Pfote/rechte Pfote können unabhängig kombiniert werden. Die Anprobe speichert keine Auswahl.
- [x] **Prüfungen erfolgreich:** Node-Inventartest [`baerli-inventar.test.cjs`](./baerli-inventar.test.cjs), Playwright-Tests [`e2e/wardrobe-expansion.spec.cjs`](./e2e/wardrobe-expansion.spec.cjs) samt Kauf, Speichern, Outfit-Set, Bildschirmüberlauf und Navigation. GitHub-Actions-Regressionslauf [#42708381940](https://github.com/Adrakir/Lernprogramme/actions/runs/42708381940) **success**.
- [x] **Öffentliche Bereitstellung erfolgreich:** GitHub-Pages-Lauf [#42708380739](https://github.com/Adrakir/Lernprogramme/actions/runs/42708380739) **success** für Commit `71f5afc1a`. PWA-Cache `v6` enthält den neuen Katalog. Öffentliche URL unverändert und ohne ChatGPT-Anmeldung: https://adrakir.github.io/Lernprogramme/majas-wortwerkstatt/
- [x] **Bildkontrolle:** Neun Chromium-Screenshots für die drei neuen Fächer (Desktop, Tablet, Handy-Emulation) erzeugt und gesichtet; dabei kein offensichtliches Abschneiden der Bedienelemente.
- [ ] **Offen:** Die Position der grafisch gezeichneten Utensilien auf Bärlis fotorealistischer Grundfigur bei vielen Kombinationen und die tatsächliche Safari-/iPad-/Android-Bedienung müssen zusätzlich menschlich abgenommen werden. Automatische Screenshots ersetzen keinen realen Gerätetest.

### Mobile Comic-Bildkontrolle und Einzelschritte (09.11.2026)
- [x] **Echte Chromium-Screenshots geprüft:** GitHub-Actions-Bilder für `lesezeichen`, `melody-und-die-hausaufgaben` und `tom-und-der-schulhund` in Desktop-/Handy-Emulation gesichtet. Die beispielhaften Panels und Sprechblasen waren lesbar, ohne offensichtliche horizontale Abschnitte. Die bisherige Handydarstellung war zu lang.
- [x] **Mobil jeweils ein Bild statt Bildstapel:** Das Comic-Kino blendet auf schmalen Ansichten die übrigen Bilder einer Seite aus und zeigt Vorheriges/Nächstes Bild + Fortschritt. Nach dem letzten Bild führt Weiter direkt zum bereits bestehenden Link für die nächste Comicseite. Vorlesen synchronisiert das sichtbare Bild; Zoom bleibt erhalten. Desktop behält seine Panels.
- [x] **Browser-Regression für Mobilnavigation:** `e2e/learning-and-comics.spec.cjs` prüft Bildwechsel, keine horizontale Überbreite und Weiterleitung über Comicseiten hinweg. Die CI-Screenshots werden über `maja-comic-visual-review` bereitgestellt.
- [x] **Offline-PWA-Update:** Comic-JS-Version `20261109e`, Cache `v5`.
- [ ] **Noch offen:** Ergebnis des neuesten GitHub-Actions-Laufs zur Endfassung kontrollieren; alle Comics und sämtliche realen iPhone-/iPad-/Android-Geräte optisch und akustisch abnehmen. Einzelne Stichproben sind kein vollständiger Bild-Review.

### Anschließende Hörtest- und Comicverbesserung (09.11.2026)
- [x] **Prüfungsgerechter Hörtest:** Volltext im Abschlusstest verborgen; Lesehilfe in Übung/Anleitung erhalten; erneut auf „Anhören“ startet die Aufnahme neu. Keine Änderungen an alten Lernständen.
- [x] **Comicbläschen besser lesbar:** Schulcomic-Dialoge als Sprechblasen unter Bildern; Detektivcomics mit umschaltbarer Darstellung, auf Desktop standardmäßig im Bild und auf schmalen Geräten lesefreundlich darunter; wirkungslosen Umschalter bei Schulcomics verborgen.
- [x] **Neue vollständige Chromium-Tests:** `e2e/learning-and-comics.spec.cjs` für 5 Hörtests, 5 Rechtschreibtests, mobile Beispiele, 8 Comiceinstiege, Bildvergrößerung und Sprechblasenmodus. Node-Test `pruefungen-comics.test.cjs` prüft Testdaten/Comicdateien; GitHub-Actions-Workflow erweitert. Mindestens ein CI-Lauf nach Testintegration erfolgreich: [Run 42698714838](https://github.com/Adrakir/Lernprogramme/actions/runs/42698714838).
- [x] **Offline-Aktualisierung:** Comic-JS/CSS-Dateiversionen erhöht und PWA-Cache auf v3 aktualisiert.
- [ ] **Bleibt offen:** Auf echten Geräten Comic-Sprechblasenpositionen, Bilder/Zoom und tatsächlichen Ton hören; abschließende menschliche Bildqualitätskontrolle. CI-Emulation ersetzt keine Geräteabnahme.

### Qualitätsprüfung und Schrank-Erweiterung (09.11.2026)
- [x] **Zehn Klassenarbeitstest-Sets quellcodeseitig geprüft:** 5 Hörtests mit je 5 Fragen und zugeordneten MP3-Dateien; 5 Rechtschreibtests mit je 15 Aufgaben. Die Lösungen wurden gegen Texte/Wortformen kontrolliert. Prüfbericht: [QA_BEFUNDE_2026-11-09.md](./QA_BEFUNDE_2026-11-09.md).
- [x] **Spelling-Korrektur:** In Test 4 bei `Stock` unplausibles `Stogg` durch `Stok` ersetzt und verräterischen Hinweis `Stoc_` neutralisiert.
- [x] **Comic-Originaltafeln gesichtet:** drei achtteilige Schulcomic-Sheets, fünf 24-teilige Detektiv-Sheets und Toms separate Duschgrafik; unterschiedliche Sprechblasenlösungen dokumentiert. **Keine komplette Live-Pixelabnahme.**
- [x] **Bärlis Kleiderschrank erweitert:** zwölf neue Teile (je zwei pro Kleidungskategorie), bebilderte Kategorien mit Stückzahl und unverbindliche Anprobe auf Bärli. Alte IDs, Speicherstände, Käufe und Sternenbeutel unverändert; PWA-Cache für neuen Stand auf v2 erhöht.
- [x] **Statische Integration der Anprobe überprüft:** JavaScript syntaktisch valide; zwölf eindeutige neue IDs, sechs Bildkategorien, Legacy-Migration `hose` → `hosen`, keine Änderung der gespeicherten Auswahl durch reine Anprobe. Node-/Playwright-Regressionstests ergänzt.
- [ ] **Offen:** Playwright-/GitHub-Actions-Lauf nach diesen Commits sowie reale iOS-/Android-/Windows-Browser- und Audioabnahme (Issues #22, #23, #25, #26). Bild- und Sprechblasenpositionen, neue SVG-Kombinationen, Kauf und Export/Import visuell prüfen.

## 1. Bereits im GitHub-Code umgesetzt

- [x] **Vertraute Startseite wiederhergestellt:** `Fit für den Kombitest`, drei größere Themenpiktogramme, „Teste dich“, vier bebilderte Auswahlkacheln und „Alle weiteren Lernthemen“. [HOME_LAYOUT.md](./HOME_LAYOUT.md) dokumentiert die verbindliche Nutzerentscheidung; `#lernen` und `#abenteuer` bleiben als zusätzliche Links bestehen.
- [x] **Zusätzliche Modi erhalten:** `#lernen` mit Hören/Nomen-Endungen/Verlängern/Klassenarbeit und `#abenteuer` mit Comics/Spielen/Bärli/Kleidung bestehen als optionale Unterseiten.
- [x] **Lange Archive verkürzt:** `#stationen` und `#comics` seitenweise mit höchstens vier Einträgen; Links zu allen bisherigen Inhalten erhalten.
- [x] **Hörverständnis-Bedienung:** Aufnahme oder Gerät-Computerstimme; deutsche Stimmen aus dem Browser auswählbar; Tempo 1, 0.85 und 0.7; Anhören/Stopp; roter Frageblock; Antworten einzeln.
- [x] **Vorlese-Einstellungen portierbar:** Neue Einstellungen unter `majas-wortwerkstatt-hoer-*`, alte `maja-prep-voice-*` werden weiterhin eingelesen.
- [x] **Geführtes Üben und Testen:** Vorhandene Lernwege mit Hinweisen und fünf Tests je Thema beibehalten; Bärlis Hilfe deutlicher benannt.
- [x] **Fehlerdiagnose:** Nach einem Test werden Fehler nach Hör-Fragetyp bzw. Verlängern/Nomen-Endungen gruppiert und passende Übungsschritte angezeigt.
- [x] **Elternübersicht:** Zeigt die tatsächlich absolvierten Abschlusstests mit höchstem gemessenen Testergebnis, ohne aus fehlenden Daten einen Lernstand zu erfinden.
- [x] **Kleiderschrank:** Hüte, Pullover/Jacken, Hosen, Brillen, Schals und Schuhe als zusätzliche Kaufoptionen; kombinierbare Kategorien und kleine, bebilderte Seiten.
- [x] **Speicherkompatibilität:** vorhandener Sternenbeutel, Outfitauswahl und lokale Lernstände nicht umbenannt; die bereits bestehende JSON-Export-/Importfunktion aus `maja-plus.js` bleibt verfügbar.
- [x] **Übergabe-Grundlage:** `AGENTS.md`, diese Statusdatei, `README.md`, Root-Pointer `MAJA_WEITERMACHEN.md`, Copilot-Instruktionen, Node-Tests, GitHub-Issues und CI-Workflow angelegt.

### Neu ergänzt (09.11.2026, Fortsetzung)
- [x] **Navigationsfehler behoben:** `render()` nutzt für `#lernen` / `#abenteuer` nun eine zusammenhängende `if/else if`-Kette, sodass die Startseite das gewählte Menü nicht unmittelbar überschreibt. [Commit aab4096](https://github.com/Adrakir/Lernprogramme/commit/aab409612dc9a598579f17535bc351c6a3bc92b5).
- [x] **Regressionstest ergänzt:** `mobile-start.test.cjs` kontrolliert die korrekte Route-Verzweigung. [Commit b156a88](https://github.com/Adrakir/Lernprogramme/commit/b156a88c0077a630d3b3e765f8e9210b90b864c7).
- [x] **Menschliche Abnahme als Markdown gesichert:** [QA_CHECKLIST.md](./QA_CHECKLIST.md); Audio, Geräte, Wortbildung, Kleidung, Speicherstand und Berichtsformat.
- [x] **GitHub Copilot angebunden:** [`.github/copilot-instructions.md`](../.github/copilot-instructions.md) verweist auf die bestehende Arbeitsdokumentation.
- [x] **Playwright-Smoke-Tests angelegt:** `package.json`, `playwright.config.cjs`, `e2e/smoke.spec.cjs`; CI-Workflow `.github/workflows/maja-regression.yml` enthält einen Chromium-Job.
- [ ] **Browser-Smoke-Tests tatsächlich erfolgreich ausgeführt:** noch nicht bestätigt. `npm install` und Playwright-Browser konnten in dieser Sitzung nicht lokal heruntergeladen werden; GitHub-Action-Status separat kontrollieren.
- [ ] **Manuelle echte Gerätetests:** weiterhin offen, Issue #22.
- [ ] **Zweite Kleiderschrank-Implementierung konsolidieren:** `baerli-kleiderschrank.js` wird nach `index.html` geladen. Der veraltete `showHome`-Wrapper wurde entfernt und Slot-Aliase korrigiert, die übrigen doppelten Kleiderschrank-Funktionen sind noch zu konsolidieren. [Issue #24](https://github.com/Adrakir/Lernprogramme/issues/24).


### Korrektur der Nutzerbeanstandung: Oberfläche und Funktionen (09.11.2026)
- [x] **Bisherige Startseitenstruktur zurückgeholt:** drei Hauptthemen, Prüfungsfeld, vier Fotokacheln, weitere Lernangebote. Die Zwischenversion mit nur zwei Moduskarten war nicht die gewünschte Startseite.
- [x] **Bilder überprüft:** `baerli/leseecke.webp`, `werkstatt.webp`, `baerli.webp`, `kostuemkiste.webp` und der Einstieg `bilderbuecher/index.html` sind im Repository vorhanden.
- [x] **Funktionaler Konflikt behoben:** veralteter Startseiten-Wrapper im später geladenen `baerli-kleiderschrank.js` entfernt; alte Kategorien für Hüte, Brillen, Hosen, Schals und Schuhe auf die aktiven Slots gemappt; bestehende Auswahlen übernommen.
- [x] **Tests angepasst:** `mobile-start.test.cjs` und `e2e/smoke.spec.cjs` prüfen jetzt den ursprünglichen 3+4-Einstieg und die sekundären Modi.
- [x] **Quellcodeprüfung:** acht Inline-Skripte und vier weitere JS-Dateien syntaktisch geprüft; zwölf statische Code-/Verknüpfungschecks bestanden.
- [ ] **Browsertests und Live-Pages nicht bestätigt:** die öffentliche Seite konnte in dieser Sitzung nicht geöffnet werden. Weder tatsächliche iPhone-Darstellung noch Ton-/Spielablauf oder Playwright-Lauf als erfolgreich behaupten.
- [ ] **Weitere Funktionen prüfen:** Issues #22, #23, #24, #25 und #26 weiterführen. Besonders Spielwege, Bilderbuch, Hören, Sternenbeutel und Comics auf Geräten testen.

### Verbesserungsrunde (09.11.2026, GitHub Copilot)
- [x] **CI repariert:** Browser-Job auf `ubuntu-24.04` gepinnt (Playwright 1.56 unterstützt `ubuntu-latest`=26.04 nicht). Drei beim Startseiten-Restore verlorene Integrationen wiederhergestellt: Link `#erwachsene` (Lernübersicht), Aufruf `window.MajaRealAudio?.mount(...)` in `render()`, Maja-Stimme (`maja-melody.mp3`) im Lernberater. `comic-kino.test.cjs` an die gewollte Abschnitts-Anhörung (`Hörtraining in Abschnitten`) angepasst.
- [x] **Playwright lokal erstmals erfolgreich:** 16 Smoke- und 8 axe-Tests bestanden (Chromium-Emulation Desktop/Tablet/Mobil). Veraltete Erwartung „Alle Comics“ → „Comics und Bilderbücher“ korrigiert. **Kein echter Geräte-/Safari-Test.**
- [x] **Kleiderschrank konsolidiert (Issue #24, Teil 1):** Die tote Inline-UI (`bear-category-grid`, 86 Zeilen) aus `index.html` entfernt; `baerli-kleiderschrank.js` ist die einzige Implementierung. Daten (`bearItems`, `bearGroups`), Speicher-Keys, Käufe und Slot-Migration unverändert.
- [x] **Modularisierung begonnen (Issue #24, Teil 2):** 319 KB Base64-Diktataudio nach `diktat-audio.js` ausgelagert; `index.html` von 803 KB auf 484 KB reduziert. Im Browser verifiziert (6 Einträge, keine Fehler).
- [x] **Barrierefreiheits-Audit (Issue #26):** `e2e/a11y.spec.cjs` mit `@axe-core/playwright` prüft 8 Seiten auf WCAG-2A/-AA-Verstöße (serious/critical). Aktuell 0 Befunde. Ersetzt keine manuelle Prüfung mit Screenreader/Geräten.
- [x] **PWA:** `manifest.webmanifest`, `sw.js` (HTML immer netz-zuerst, statische Dateien cache-zuerst) und Icons aus dem Bärli-Foto. App ist offline nutzbar und auf Tablets installierbar. Lernstände bleiben ausschließlich in `localStorage`.
- [x] **Export-Erinnerung:** Nach 5 Lerntagen ohne Sicherung erscheint in `#einstellungen` und `#erwachsene` ein Hinweis auf den JSON-Export (`maja-plus.js`, Schlüssel unverändert `majas-wortwerkstatt-plus-2026-11`).
- [x] **Wiederholen mit Abstand + Lernserie:** Richtig nachgeübte Fehler werden nach 1/3/7 Tagen erneut fällig (Fehlertrainer und Tagesplan zeigen fällige Wiederholungen). Lernserie: an jedem dritten Lerntag in Folge gibt es 1 Bonus-Stern (`rewards`-Eintrag `streak:<Datum>`, bestehende Sternenbeutel-Validierung).
- [x] **Vorlesehilfe:** Knopf „🔊 Auswahl vorlesen“ in `#lernen` und `#abenteuer` liest die Menüpunkte mit der Gerätestimme vor; bricht beim Seitenwechsel ab; deaktiviert sich ohne Sprachausgabe.
- [x] **ESLint:** `eslint.config.cjs` + `npm run lint` (0 Befunde); Lint-Schritt im CI-Browser-Job ergänzt.
- [ ] **GitHub-Actions-Ergebnis nach diesem Push kontrollieren** (vorher schlugen alle Läufe fehl).
- [ ] **Echte Geräte weiterhin offen:** TTS-Hörbarkeit, PWA-Installation auf iOS/Android, Bonus-Stern und Diktat auf iPhone/iPad/Android sind **nicht geprüft** (Issue #22). Chromium-Emulation ersetzt keine Gerätekontrolle.

## 2. Bereits überprüft

- [x] GitHub-Updates über den verbundenen Connector erfolgreich geschrieben.
- [x] Nach den ersten Audio-/Kleiderschrankänderungen ließen sich alle acht Inline-JavaScript-Abschnitte als JavaScript parsen.
- [x] Statische Quellcode-Kontrollen für vorhandene Routen, Audioelemente, Speicher-Keys, Fehlerklassifikation und CSS durchgeführt.
- [ ] **Noch auszuführen:** Node-Regressionstests auf einer vollständigen Arbeitskopie ausführen; GitHub-Actions-Workflow `.github/workflows/maja-regression.yml` wurde erstellt, sein Erfolg ist noch **nicht** bestätigt.
- [x] **Nach den letzten Änderungen:** Acht eingebettete JavaScript-Abschnitte erneut geparst; 14 von 14 zusätzlichen statischen Quellcodekontrollen bestanden (kein Browser-End-to-End-Test).
- [ ] **Nicht geprüft:** tatsächliche GitHub-Pages-Auslieferung und Laufzeit auf echten Geräten.
- [x] **09.11.2026 (Copilot):** Alle 13 statischen Node-Tests, `npm run lint` und 24 lokale Playwright-Tests (Smoke + axe) erfolgreich ausgeführt; Diktataudio, PWA, Erinnerung, Lernserie und Vorlesehilfe zusätzlich einzeln im Chromium geprüft.

## 3. Offene Aufgaben – in dieser Reihenfolge

| Priorität | Aufgabe | GitHub |
|---|---|---|
| P0 | Manuelle Audio- und Bedienungstests auf iPhone/iPad/Android/Windows inklusive Sicherungsimport, Stimmenliste und langsamer Wiedergabe | [#22](https://github.com/Adrakir/Lernprogramme/issues/22) |
| P0 | Kleidung pixelgenau am Bärli-Bild, Comic-Sprechblasen, Köpfe und Proportionen prüfen und ggf. korrigieren | [#23](https://github.com/Adrakir/Lernprogramme/issues/23) |
| P0 | Alle Hör-/Rechtschreibtests und Vorschläge der Fehlerdiagnose fachlich gegen Aufgaben und Texte validieren | [#25](https://github.com/Adrakir/Lernprogramme/issues/25) |
| P1 | Alle übrigen großen Unterseiten in kindgerechte Schritte aufteilen; Touch-/Fokus-/Kontrast-Audit | [#26](https://github.com/Adrakir/Lernprogramme/issues/26) |
| P1 | Großes HTML weiter modularisieren (Kleiderschrank-Duplikat entfernt, Diktataudio ausgelagert); keinen unbeprüften Totalrewrite | [#24](https://github.com/Adrakir/Lernprogramme/issues/24) |
| P1 | PWA-Installation und Offline-Betrieb auf echten iOS-/Android-Geräten prüfen | [#22](https://github.com/Adrakir/Lernprogramme/issues/22) |

**Nächste einzelne Arbeit:** Issue #22 beginnen. Wenn kein Gerät/Browsertest möglich ist, die Grenzen klar notieren und mit #25 (inhaltliche Prüfung) fortfahren. Keine QA als erledigt markieren, wenn sie nicht tatsächlich stattgefunden hat.

## 4. Wichtige Routen

- Start: `#` oder ohne Hash
- Lernmodus: `#lernen`
- Abenteuermodus: `#abenteuer`
- Hörkurs: `#pruefung/hoeren`
- Hörtraining: `#pruefung/hoeren/gefuehrt/1`, `#pruefung/hoeren/ueben/1`, `#pruefung/hoeren/test/1`
- Nomen/Verlängern: `#pruefung/nomen`
- Stationen: `#stationen/1` bis `#stationen/2` (abhängig von der Anzahl)
- Comics: `#comics/1` ff. (dynamisch, abhängig von vorhandenen Comics)
- Bärlis Kleiderschrank: `#baerli/schrank` und z. B. `#baerli/schrank/hose`
- Elternübersicht: `#erwachsene`
- Lernstand sichern: `#einstellungen`

## 5. Speicherschutz und Tests

Keine alten `localStorage`-Keys ändern oder beim Initialisieren löschen. Beim Testen immer auch eine Sicherung **vor** dem Update verwenden; mit bestehendem Sternenstand und gekaufter Kleidung.

```bash
node majas-wortwerkstatt/mobile-start.test.cjs
node majas-wortwerkstatt/experience.test.cjs
# Danach die weiteren vorhandenen majas-wortwerkstatt/*.test.cjs
```

Diese Befehle sind nicht gleichbedeutend mit visuellem Browser-QA. Audioausgabe hängt u. a. von Browser, Betriebssystem, deutschen Gerätestimmen und den lokalen Benutzerrechten ab.

## 6. Übergabeprotokoll (bei jeder KI-Fortsetzung ausfüllen)

| Datum / Bearbeiter | Änderung / Commit | Verifiziert (wie?) | Weiter offen |
|---|---|---|---|
| 09.11.2026 / ChatGPT | Kindgerechte Hubs, paginierte Archive, Audio, Feedback, Elternsicht, Kleidung; Tests, Copilot-Regeln, GitHub-Issues und CI-Workflow angelegt | GitHub-Commits bestätigt; 8/8 Inline-Scripts geparst und 14/14 statische Prüfungen bestanden. Node und echte Browser noch nicht ausgeführt | Issues #22–#26; Node-/Actions-Lauf, Browser-/Audio- und Bildprüfung |
| 09.11.2026 / ChatGPT – Fortsetzung | Router-Fix [aab4096](https://github.com/Adrakir/Lernprogramme/commit/aab409612dc9a598579f17535bc351c6a3bc92b5); neue QA-Checkliste, Copilot-Hinweise, Playwright-Smoke-Tests, CI-Browserjob, Issues #22/#24/#26 ergänzt | Neue JS-Test- und Konfigurationsdateien syntaktisch geprüft, Router-Kette und zentrale UI-Schlüssel statisch kontrolliert; GitHub-Dateien erfolgreich geschrieben. **Kein erfolgreicher Node-, Playwright-, Actions- oder echter Gerätetest nachgewiesen.** | GitHub-Actions-Ergebnis prüfen, Fehler falls vorhanden beheben; danach Audio auf echten Geräten und Sichtkontrolle an Bärli/Comics (Issues #22–#26) |
| 09.11.2026 / GitHub Copilot | CI-Fix (ubuntu-24.04, drei Regressionen des Startseiten-Restores behoben), Kleiderschrank konsolidiert, Diktataudio nach `diktat-audio.js` (index 803→484 KB), axe-Audit `e2e/a11y.spec.cjs`, PWA (`manifest.webmanifest`, `sw.js`, Icons), Export-Erinnerung, Wiederholen 1/3/7 Tage, Lernserien-Bonus-Stern, Vorlesen-Knopf in den Hubs, ESLint | 13/13 statische Node-Tests, ESLint 0 Befunde, 24/24 lokale Playwright-Tests (Chromium-Emulation); SW/Manifest/Erinnerung/Streak/Vorlesen einzeln im Chromium verifiziert. **Nicht geprüft: echte iOS-/Android-Geräte, hörbare Tonausgabe, GitHub-Actions-Lauf nach diesem Push, Live-Pages.** | Actions-Ergebnis kontrollieren; Issues #22 (Geräte inkl. PWA), #23 (Optik), #25 (Didaktik) weiterführen |

**Regel:** Nach jeder relevanten Änderung mindestens diese Tabelle und die Checkboxen aktualisieren. Anfragen anderer KI-Systeme sollen sich auf diese Datei, die Issues und die Git-Historie stützen, nicht auf frühere Chats.

## 29. November · Nomen und Verlängern
Im Lernweg Nomen und Verlängern stehen eine Wortdetektiv-Aufgabe, Rückmeldungen zur Auslautverhärtung und zwei Transferwörter zur Verfügung. Mobile Startseite und Prüfungs-/Comic-Regressionsprüfungen liefen erfolgreich. Eine Hörprobe auf echten Mobilgeräten steht aus.
