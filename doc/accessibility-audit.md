# Accessibility-Audit

## Abschlussprüfung am 09.12.2026

### Umfang und Durchführung

Geprüft wurde die **veröffentlichte App** unter <https://sed-502-esa-3-kohl.vercel.app/>, Stand `8980fb0` nach Merge von PR #15. Alle 17 veröffentlichten Build-Dateien stimmen per SHA-256 mit dem lokalen Produktions-Build überein. Das Datum bezieht sich auf JST, die JSON-Protokolle enthalten UTC-Zeitstempel vom 08.12.2026.

- **Chrome 158.0.0.0, Node 26.13.1, axe-core 4.14.0**, ausgeführt über Playwright. Verwendet wurde die axe-API, keine Browser-Erweiterung. Werkzeuge und Prüfskripte liegen außerhalb des Repositorys.
- Dieselben WCAG- und Best-Practice-Tags wie in der Zwischenprüfung: `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice`.
- Alle acht Routen bei **320, 768 und 1280 × 900 CSS-Pixeln**, jeweils hell und dunkel. Das ergibt **48 Basisprüfungen**. Geöffnete Bedienelemente und Formularfehler ergänzen 36 Prüfungen. Weitere 24 Prüfungen decken gezielt nachgebildete KI- und Datenfehler ab. Insgesamt **108 axe-Prüfungen**.
- Echte Wasser-, Wetter- und Klimadaten wurden einmal abgerufen und für weitere Ansichten unverändert wiederverwendet. Dadurch belasten die vielen Ansichten die Anbieter nicht mit identischen Abrufen. Die 36 tatsächlichen GET-Abrufe waren erfolgreich. Die Lighthouse-Messungen verwenden dagegen für jeden Lauf frische Profile und eigene echte Abrufe.
- Kontingentmeldung, falscher und akzeptierter Testcode, lange Antwort, Abbruch, Open-Meteo-Limit sowie ausgefallene oder leere Landesquellen wurden gezielt mit **nachgebildeten Antworten** geprüft. Sie sind in den Einzelergebnissen entsprechend gekennzeichnet. Die echten KI-Endpunkttests stehen weiter unten.

### Ergebnis

| Seite | Geprüfte Zustände | axe-Prüfungen | Bestätigte Verstöße |
| --- | --- | ---: | ---: |
| Start `/` | geladen | 6 | 0 |
| Seenliste `/seen` | Baden, Eissport, Messstellen aufgeklappt | 18 | 0 |
| Attersee `/seen/attersee` | geladen, Grafik, Tabelle, KI-Zugang und Antwort, Abbruch, Datenfehler, Wiederholen, fehlende Werte | 42 | 0 |
| KI-Berater `/berater` | geladen, ungültiger Wohnort und Fokus auf Fehlerfeld | 12 | 0 |
| Impressum `/impressum` | fertige Seite mit Footer-Links | 6 | 0 |
| Datenschutz `/datenschutz` | fertige Seite mit Footer-Links | 6 | 0 |
| Lizenzen `/lizenzen` | geladen, alle 45 Paket-Lizenztexte geöffnet | 12 | 0 |
| 404-Seite `/unbekannt` | unbekannte Adresse | 6 | 0 |

In allen **108 Prüfungen gab es keine bestätigten axe-Verstöße und keinen horizontalen Überlauf**. Es traten keine JavaScript-Seitenfehler auf. Die [Ergebnisübersicht](axe-ergebnisse.json) enthält alle Zustände, verbleibende axe-Hinweise, Fokusprüfungen, Reflow- und Kontrastwerte sowie die tatsächlichen API-Statuscodes.

In 24 Prüfungen konnte axe den SVG-Kontrast nicht vollständig bestimmen. Betroffen waren die Achsenbeschriftungen. Die aus dem gerenderten Diagramm ausgelesenen Farben ergeben **6,46:1 im hellen und 7,15:1 im dunklen Farbschema**, jeweils über 4,5:1. Die mobilen Diagramme wurden zusätzlich visuell auf lesbare Beschriftung und sichtbaren Fokus geprüft. Die ursprünglichen `incomplete`-Hinweise bleiben im JSON erhalten und sind dort mit der Nachprüfung erklärt.

### Tastatur, Darstellung und Funktion

- **48 Prüfungen von Sprunglink und Fokus:** Der erste Tabstopp war der Sprunglink. Enter fokussierte den Hauptinhalt. Alle durchlaufenen Tabstopps und die Hauptnavigation hatten einen sichtbaren Fokusrahmen.
- Baden/Eissport ließ sich mit den Pfeiltasten wechseln, die Checkbox mit der Leertaste bedienen. Messstellen und Lizenztexte ließen sich mit Enter öffnen. Die rechtlichen Footer-Links waren auf allen Seiten vorhanden.
- Nach dem Scrollen wurde die Diagrammgrafik geladen. Eine Pfeiltaste wechselte den ausgewählten Winter. Die Tabelle ließ sich mit Enter öffnen und ihr Scrollbereich fokussieren. Sie enthielt die historischen Winterwerte ab 1950/51.
- Ein ungültiger Wohnort führte beim Absenden zum fehlerhaften Feld mit `aria-invalid` und zugeordnetem Fehlertext. Die KI-Freischaltung erhielt beim Erscheinen den Fokus. Leere und falsche Testcodes wurden verständlich erklärt. Ein akzeptierter Testcode wurde nur im `sessionStorage` gehalten, weder im `localStorage` noch in der URL. Kopieren und Abbrechen funktionierten mit Testantworten.
- **72 zusätzliche Darstellungsprüfungen ohne Überlauf:** 48 Ansichten mit 200 Prozent Schriftgröße und 24 mit halbierter CSS-Breite als Reflow-Simulation für 200 Prozent Browserzoom. Letztere verwendeten 160, 384 und 640 CSS-Pixel bei Ausgangsbreiten von 320, 768 und 1280 px. Die Simulation ersetzt keine Bedienprüfung der Zoomfunktion eines konkreten Browsers.
- Alle acht Routen waren direkt aufrufbar und ließen sich neu laden. Navigation sowie Browser-Zurück und -Vor funktionierten. Jede Seite hatte einen passenden Titel und genau eine `h1`. Die unbekannte Adresse lieferte die eigene 404-Seitenkomponente über den SPA-Rewrite.

### Echte API- und technische Abschlussprüfung

| Prüfung | Ergebnis |
| --- | --- |
| KI-Endpunkt, falscher Code im gültigen Format | HTTP 403, verständliche Meldung und `CODE_UNGUELTIG` |
| KI-Endpunkt, leere Nachrichten | HTTP 400, verständliche Fehlermeldung |
| KI-Endpunkt mit GET | HTTP 405, Hinweis auf POST |
| Echte Gemini-Antwort ohne Zugangscode | HTTP 200, fünf Textteile mit insgesamt 445 Byte, erster Teil nach 8,81 s, Ende nach 9,87 s. Die Antwort kam schrittweise an |
| Lokaler Build und Lint | ohne Fehler und Warnungen |
| Automatisierte Tests | 202 erfolgreich |
| Lizenzbericht | aktuell, 45 Laufzeit-Abhängigkeiten mit erlaubten Lizenzen |
| `npm audit --omit=dev --audit-level=high` | keine gemeldeten Schwachstellen |
| GitHub-CI für `8980fb0` | erfolgreich, SBOM-Artefakt vorhanden |
| Vercel-Deploymentstatus | erfolgreich, veröffentlichte Assets bytegleich mit dem geprüften Build |
| `.env` in der Git-Historie | `git log --all -- .env` ist leer |
| Vercel-Build-Log (Production, `7569cd2`) | ohne Fehler, Vite und TypeScript ohne Warnung, eigener Chunk je Seite. Die Meldung `npm warn Unknown env config "cache-dir"` stammt aus der Build-Umgebung von Vercel, nicht aus dem Projekt (README, Deployment) |
| KI-Kontingent auf der Live-URL (07.12.2026) | nach 10 freien Anfragen erscheint das Freischalt-Formular, der echte Zugangscode wird angenommen, ein falscher mit HTTP 403 abgelehnt |
| Ausfall von Redis auf einer geschützten Preview (09.12.2026) | mit absichtlich falscher Redis-Adresse ist die KI ohne Code gesperrt und mit Code nutzbar |

Die beiden echten Gemini-Testanfragen enthielten keine persönlichen Angaben. Die Tabelle zeigt den protokollierten Streamingaufruf. Das freie Tageskontingent wurde nicht absichtlich ausgeschöpft. Die Freischaltung in den axe-Prüfungen verwendet Testcodes, der echte Zugangscode wurde auf der Live-URL getestet (Tabelle).

[Erfolgreicher CI-Lauf mit SBOM](https://github.com/plfpffh/SED502_ESA3/actions/runs/48007967460) · [Lighthouse-Abschlussmessung](lighthouse.md#abschlussmessung-am-09122026)

Die Prüfungen fanden im Chrome-Browser statt. Es wurden im geprüften Umfang keine weiteren Programmfehler festgestellt. Automatisierte axe- und Lighthouse-Ergebnisse belegen keine vollständige WCAG-Konformität.

## Farbkontrast und Tastaturfokus (24.11.2026)

Die Kontrastwerte sind aus den CSS-Farben nach WCAG 2.2 berechnet. Wo zwei Werte stehen, beziehen sie sich auf den Seitenhintergrund und die getönte Fläche, in dieser Reihenfolge. Normaler Text braucht mindestens 4,5:1. Für große Schrift und visuelle Merkmale, die zum Erkennen von Bedienelementen oder Grafiken nötig sind, gilt 3:1.

| Verwendung | Hell vorher → nachher | Dunkel vorher → nachher |
| --- | --- | --- |
| Normaler Text | 14,76 / 13,46 | 14,42 / 12,54 |
| Dezenter Text und Achsenbeschriftungen | 6,46 / 5,89 | 7,15 / 6,21 |
| Akzent für Links, Fokusrahmen und Diagrammlinie | 7,43 / 6,78 | 9,07 / 7,89 |
| Rahmen der Beraterfelder und Diagrammachsen | 1,31 / 1,19 → 4,73 / 4,32 | 1,66 / 1,44 → 5,53 / 4,81 |
| Fehlerrand auf dem Seitenhintergrund | 6,57 → 6,57 | 2,72 → 7,73 |

Alle Tabellenwerte sind Kontrastverhältnisse zu 1. Unveränderte Farben stehen einmal in der Tabelle. Seitenhintergrund und getönte Fläche unterscheiden sich um 1,10:1 im hellen und 1,15:1 im dunklen Design. Die helleren Zierlinien an Karten und Tabellen sowie das Hilfsraster im Diagramm bleiben dezent. Feldgrenzen und Diagrammachsen haben eine eigene, kontrastreichere Farbe.

Bei 320 px war im Browser mit nachgebildeten Messdaten der Fokus auf Sprunglink, Navigation und Filtern sichtbar. Dazu gehörten Auswahlfelder, Radiobutton, Checkbox und Temperaturregler. Im dunklen Design war der Fokus auch auf den Feldern und Buttons des KI-Beraters sichtbar.

Der Fokusrahmen des Klimadiagramms liegt jetzt innerhalb der Grafik. Er war in beiden Farbschemata sichtbar. Die Pfeiltaste wechselte den angezeigten Winter. Die Datentabelle ließ sich per Enter öffnen und per Tab fokussieren.

Die Lighthouse-Ausgangsmessung vom 28.11.2026 steht in [lighthouse.md](lighthouse.md). Der folgende Abschnitt ergänzt sie um eine Prüfung mit axe.

[WCAG 2.2 – Textkontrast](https://www.w3.org/TR/WCAG22/#contrast-minimum) · [Kontrast von Bedienelementen und Grafiken](https://www.w3.org/TR/WCAG22/#non-text-contrast) · [Sichtbarer Fokus](https://www.w3.org/TR/WCAG22/#focus-visible)

## Zwischenprüfung mit axe am 28.11.2026

Geprüft wurde der lokale Produktions-Build von `02781c9`, noch ohne Lizenzseite und ohne die rechtlichen Links in der Fußzeile. Beides ist in der Abschlussprüfung vom 09.12.2026 enthalten, ebenso die Prüfung auf der veröffentlichten App.

### Durchführung

- Chrome 158, Node 26.13.1 und **axe-core 4.14.0**, ausgeführt über Playwright im Browser. Die Prüfung verwendet die axe-API. Die Browser-Erweiterung axe DevTools wurde dabei nicht verwendet.
- WCAG 2.0 A/AA, 2.1 A/AA, 2.2 AA und Best Practices über die Tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` und `best-practice`.
- **320 × 800 und 1280 × 800 px**, jeweils helles und dunkles Farbschema.
- Reproduzierbare, nachgebildete Wasser-, Wetter- und Klimadaten. Die KI-Antworten und Zugangscodes waren Testdaten. Es wurden keine Anfragen an Gemini gesendet.
- Sieben Seiten mit je vier Ansichten ergeben **28 Basisprüfungen**. Die Hauptprüfreihe umfasste mit geöffneten und fehlerhaften Zuständen **60 axe-Prüfungen**. Dazu kommen 28 Prüfungen von Sprunglink und Tab-Reihenfolge sowie die gezielte SVG-Kontrastnachprüfung.

axe prüft gerenderte Inhalte. Deshalb wurden zusätzliche Zustände gezielt geöffnet und erneut geprüft. Das Vorgehen und die verwendeten Regel-Tags beschreibt die [offizielle axe-API-Dokumentation](https://github.com/dequelabs/axe-core/blob/develop/doc/API.md).

### Ergebnis

| Seite | Geprüfte Zustände | axe-Prüfungen | Bestätigte Verstöße |
| --- | --- | ---: | ---: |
| Start `/` | geladene Seite | 4 | 0 |
| Seen `/seen` | Baden, Eissport-Filter, aufgeklappte Messstellen | 12 | 0 |
| Detail `/seen/attersee` | geladene Grafik, aufgeklappte Frosttage-Tabelle, KI-Freischaltung | 12 | 0 |
| KI-Berater `/berater` | geladen, ungültiger Wohnort, leerer und falscher Zugangscode, lange KI-Antwort | 20 | 0 |
| Impressum `/impressum` | Vorabfassung | 4 | 0 |
| Datenschutz `/datenschutz` | Vorabfassung | 4 | 0 |
| Unbekannte Adresse `/unbekannt` | 404-Seitenkomponente | 4 | 0 |

Alle 60 Zustände hatten keine horizontalen Scrollbalken und keine bestätigten axe-Verstöße. Die [maschinenlesbare Ergebnisübersicht dieser Zwischenprüfung](https://github.com/plfpffh/SED502_ESA3/blob/8980fb058847f207415d3c6be964b27abf1ae4c0/doc/axe-ergebnisse.json) enthält die Zustände, Regelanzahlen, Hinweise zur Nachprüfung sowie Tastatur- und Kontrastergebnisse.

### SVG-Kontrast nachgeprüft

Bei den zwölf Detailseiten-Prüfungen meldete axe `color-contrast` als **manuell zu prüfen**. Die Hintergrundfarbe unter den SVG-Achsenbeschriftungen konnte wegen des SVG-Bildelements nicht automatisch bestimmt werden. Der Hinweis blieb in der Ergebnisübersicht erhalten.

Die tatsächlich gerenderten Text- und Hintergrundfarben wurden bei beiden Breiten aus dem Browser gelesen und nach WCAG berechnet.

| Farbschema | Achsenbeschriftung | Hintergrund | Kontrast | Anforderung für kleinen Text |
| --- | --- | --- | ---: | ---: |
| Hell | `#52606d` | `#ffffff` | 6,46:1 | 4,5:1 |
| Dunkel | `#9aa5b1` | `#12181d` | 7,15:1 | 4,5:1 |

Beide Farbschemata erfüllen die Textkontrast-Anforderung. Die gerenderten Diagramme wurden bei 320 px zusätzlich visuell auf lesbare Beschriftung und sichtbaren Fokus geprüft. Dafür war keine Codeänderung erforderlich.

### Tastatur und Bedienung

- Der Sprunglink führte auf allen sieben Seiten in beiden Breiten und Farbschemata zum fokussierten Hauptinhalt.
- Die Tab-Reihenfolge erreichte die vorhandenen Links und aktivierbaren Bedienelemente. Bei den durchlaufenen Tabstopps war der Fokusrahmen gesetzt. Die Reihenfolge ließ sich bis zum Dokumentende durchlaufen.
- In der Seenliste wechselten die Pfeiltasten zwischen Baden und Eissport. Checkboxen, Temperaturregler, Zurücksetzen und die Messstellen-Aufklapper waren bedienbar.
- Im Diagramm wechselte die Pfeiltaste den angezeigten Winter. Die Frosttage-Tabelle ließ sich mit Enter öffnen und ihr Scrollbereich fokussieren.
- Ein ungültiger Wohnort beim Absenden führte zurück zum fehlerhaften Feld. Die Freischaltung wurde mit leerem, formal gültigem falschem und akzeptiertem Testcode geprüft. Lange KI-Texte brachen bei 320 px um.

Diese Zwischenprüfung umfasst automatisierte axe-Prüfungen, rechnerische Kontrastprüfung, visuelle Kontrolle des Diagramms und Browsersteuerung per Tastatur.
