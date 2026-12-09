# Lighthouse-Messungen

## Abschlussmessung am 09.12.2026

### Messbedingungen

- **Produktions-URL:** <https://sed-502-esa-3-kohl.vercel.app/>, Stand `8980fb0` nach Merge von PR #15. Alle 17 veröffentlichten JavaScript- und CSS-Dateien wurden mit dem lokalen Produktions-Build per SHA-256 verglichen und sind bytegleich.
- **Zeitraum:** 09.12.2026, 02:12–02:18 JST, entsprechend 08.12.2026, 17:12–17:18 UTC. Die Zeitstempel der Einzelberichte sind in UTC gespeichert.
- **Lighthouse 13.6.0, Chrome 158.0.0.0, Node 26.13.1**, macOS. Dieselben Versionen und Standardprofile wie bei der Ausgangsmessung.
- Navigation über die CLI mit Headless Chrome im Inkognito-Modus. Jeder Lauf verwendet ein frisches Browserprofil und leeren Browser-Speicher. Datenanbieter und CDN können serverseitig zwischenspeichern.
- **Mobil:** 412 × 823 CSS-Pixel, simulierte 150 ms RTT, 1.638,4 kbit/s und vierfache CPU-Verlangsamung. **Desktop:** 1.350 × 940 CSS-Pixel, 40 ms RTT und 10.240 kbit/s ohne CPU-Verlangsamung.
- Vier Routen, jeweils drei Läufe pro Gerät, insgesamt **24 Messungen**. Die Routen und Geräte wurden abwechselnd gemessen. Zwischen zwei Starts der Detailseite liegen mindestens 65 Sekunden, um das Open-Meteo-Kontingent zu schonen. Diese Pause betrifft nur die Messreihe.
- **Echte Wasser-, Wetter- und Klimadaten, keine nachgebildeten Antworten.** Alle erfassten API-Anfragen waren erfolgreich, auch beide Archivabrufe in jedem Detailseiten-Lauf. Keine HTTP-Fehler, Lighthouse-Laufwarnungen oder bestätigten Accessibility-Verstöße. Gemini wurde während der Lighthouse-Messung nicht angefragt.
- Der Grafikbereich der Detailseite liegt zunächst außerhalb des sichtbaren Bereichs. Der Diagrammchunk wurde in keinem Navigationslauf geladen. Grafik und Tabelle wurden anschließend im Funktionstest nach dem Scrollen geprüft, siehe [Accessibility-Audit](accessibility-audit.md#abschlussprüfung-am-09122026).

### Mediane der Abschlussmessung

| Seite | Gerät | Performance | Accessibility | LCP (s) | TBT (ms) | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Start | Mobil | 100 | 100 | 1,24 | 10 | 0,000 |
| Start | Desktop | 100 | 100 | 0,34 | 0 | 0,000 |
| Seenliste | Mobil | 100 | 100 | 1,25 | 36 | 0,000 |
| Seenliste | Desktop | 100 | 100 | 0,34 | 0 | 0,000 |
| Attersee | Mobil | 99 | 100 | 1,40 | 121 | 0,000 |
| Attersee | Desktop | 100 | 100 | 0,34 | 0 | 0,000 |
| KI-Berater | Mobil | 100 | 100 | 1,39 | 22 | 0,000 |
| KI-Berater | Desktop | 100 | 100 | 0,34 | 0 | 0,000 |

Alle acht Kombinationen erfüllen die ESA-3-Vorgabe von mindestens **70 Punkten** in beiden Kategorien. Alle 24 Einzelmessungen liegen darüber. LCP bleibt in allen Läufen unter 2,5 Sekunden, CLS beträgt immer 0. Gegenüber der Ausgangsmessung steigt der Performance-Median der mobilen Detailseite von 93 auf 99 und am Desktop von 75 auf 100.

**INP wurde nicht gemessen.** Dafür wären Interaktionen beziehungsweise Felddaten erforderlich. TBT ist hier der ergänzende Laborwert, kein gemessener INP. Die Ergebnisse sind Navigationsmessungen unter den genannten Bedingungen und keine allgemeine WCAG-Zertifizierung.

### Einzelmessungen der Abschlussmessung

| Seite | Gerät | Lauf | Performance | Accessibility | LCP (s) | TBT (ms) | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Start | Mobil | 1 | 100 | 100 | 1,25 | 10 | 0,000 |
| Start | Mobil | 2 | 100 | 100 | 1,24 | 0 | 0,000 |
| Start | Mobil | 3 | 100 | 100 | 1,24 | 35 | 0,000 |
| Start | Desktop | 1 | 100 | 100 | 0,34 | 0 | 0,000 |
| Start | Desktop | 2 | 100 | 100 | 0,34 | 0 | 0,000 |
| Start | Desktop | 3 | 100 | 100 | 0,34 | 0 | 0,000 |
| Seenliste | Mobil | 1 | 100 | 100 | 1,29 | 39 | 0,000 |
| Seenliste | Mobil | 2 | 100 | 100 | 1,25 | 36 | 0,000 |
| Seenliste | Mobil | 3 | 100 | 100 | 1,25 | 0 | 0,000 |
| Seenliste | Desktop | 1 | 100 | 100 | 0,35 | 0 | 0,000 |
| Seenliste | Desktop | 2 | 100 | 100 | 0,34 | 0 | 0,000 |
| Seenliste | Desktop | 3 | 100 | 100 | 0,34 | 0 | 0,000 |
| Attersee | Mobil | 1 | 99 | 100 | 1,39 | 138 | 0,000 |
| Attersee | Mobil | 2 | 99 | 100 | 1,41 | 121 | 0,000 |
| Attersee | Mobil | 3 | 99 | 100 | 1,40 | 103 | 0,000 |
| Attersee | Desktop | 1 | 100 | 100 | 0,34 | 0 | 0,000 |
| Attersee | Desktop | 2 | 100 | 100 | 0,34 | 0 | 0,000 |
| Attersee | Desktop | 3 | 100 | 100 | 0,36 | 0 | 0,000 |
| KI-Berater | Mobil | 1 | 100 | 100 | 1,39 | 5 | 0,000 |
| KI-Berater | Mobil | 2 | 100 | 100 | 1,39 | 22 | 0,000 |
| KI-Berater | Mobil | 3 | 100 | 100 | 1,30 | 25 | 0,000 |
| KI-Berater | Desktop | 1 | 100 | 100 | 0,34 | 0 | 0,000 |
| KI-Berater | Desktop | 2 | 100 | 100 | 0,34 | 0 | 0,000 |
| KI-Berater | Desktop | 3 | 100 | 100 | 0,34 | 0 | 0,000 |

Die [maschinenlesbaren Ergebnisse](lighthouse-ergebnisse.json) enthalten UTC-Zeitstempel, Messwerte, API-Status, Lighthouse-Version und die SHA-256-Werte der veröffentlichten Build-Dateien. Die vollständigen HTML- und JSON-Berichte wurden temporär außerhalb des Repositorys erzeugt. Die Messanleitung am Ende dieses Dokuments ermöglicht eine Wiederholung.

### Screenshots der Abschlussmessung

Die Screenshots zeigen die originalen Lighthouse-Berichte der Attersee-Seite, jeweils Lauf 2 mit dem Performance-Median. Die Mediane für LCP und TBT können aus einem anderen Lauf stammen.

![Lighthouse Attersee mobil am 09.12.2026, Lauf 2 mit Performance 99 und Accessibility 100](screenshots/lighthouse-attersee-mobil-2026-12-09.png)

![Lighthouse Attersee Desktop am 09.12.2026, Lauf 2 mit Performance 100 und Accessibility 100](screenshots/lighthouse-attersee-desktop-2026-12-09.png)

### Aktueller Produktions-Build

`npm run build` und `npm run lint` laufen ohne Fehler oder Warnungen. Alle **202 Tests** bestehen. Die Lizenzprüfung ist erfolgreich. Haupt-JavaScript: 271,30 kB, gzip 86,31 kB. Diagrammgrafik: 352,03 kB, gzip 102,29 kB. Detailseite: 10,97 kB, gzip 4,01 kB. Stylesheet: 9,30 kB, gzip 2,62 kB.

Die folgenden Abschnitte halten die Ausgangsmessung und die während der Entwicklung vorgenommenen Optimierungen fest.

## Ausgangsmessung und Optimierungen

### Messbedingungen

- Datum **28.11.2026**, Beginn der Läufe von **10:24 bis 10:30 JST** (01:24 bis 01:30 UTC).
- Produktion unter <https://sed-502-esa-3-kohl.vercel.app/>. Lokaler Ausgangsstand `a4f452a`, Merge von PR #6. Die Namen und unkomprimierten Größen der geprüften Haupt-JS-, CSS- und Diagrammdateien stimmen mit dem lokalen Build überein.
- **Lighthouse 13.6.0**, **Chrome 158.0.0.0**, **Node 26.13.1**, macOS. Die installierten Werkzeuge liegen außerhalb des Repositorys.
- Navigation über die Lighthouse-CLI mit Headless Chrome im Inkognito-Modus. Jeder Lauf startet mit einem frischen Browserprofil und zurückgesetztem Browser-Speicher. Dies automatisiert die Messreihe aus Abschnitt 6 der Planung. Das CDN und die Datenanbieter können zwischen Läufen weiterhin serverseitig zwischenspeichern.
- Mobil mit **412 × 823 CSS-Pixeln**, simuliertem Netzwerk mit 150 ms RTT und 1.638,4 kbit/s sowie vierfacher CPU-Verlangsamung. Desktop mit **1.350 × 940 CSS-Pixeln**, 40 ms RTT und 10.240 kbit/s ohne CPU-Verlangsamung. Dies sind die Standardprofile dieser Lighthouse-Version.
- Je Seite und Gerät **drei Läufe nacheinander**, insgesamt 24. Gemessen wurden Performance und Accessibility. Für jede Tabellenspalte wird der Median ihrer drei Werte separat berechnet.
- Echte Mess-, Wetter- und Klimadaten. In den aufgezeichneten Netzwerkanfragen traten keine HTTP-Fehler auf. Auf der Detailseite wurden in allen sechs Läufen die historischen Daten und der Diagrammchunk geladen. Die KI wurde nicht angefordert.
- Gemessen wird der erste Seitenaufruf. LCP beschreibt die Zeit bis zum größten sichtbaren Inhalt, CLS die Layoutverschiebung und TBT blockierte Zeit im Hauptthread. **INP erfordert Interaktionen und wurde in dieser Navigationsmessung nicht erfasst.**

### Mediane

| Seite | Gerät | Performance | Accessibility | LCP (s) | TBT (ms) | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Start | Mobil | 95 | 100 | 1,26 | 0 | 0,131 |
| Start | Desktop | 100 | 100 | 0,33 | 0 | 0,000 |
| Seenliste | Mobil | 95 | 100 | 1,24 | 20 | 0,139 |
| Seenliste | Desktop | 100 | 100 | 0,33 | 0 | 0,054 |
| Attersee | Mobil | 93 | 100 | 0,76 | 167 | 0,139 |
| Attersee | Desktop | 75 | 100 | 8,06 | 0 | 0,031 |
| KI-Berater | Mobil | 99 | 100 | 1,38 | 0 | 0,070 |
| KI-Berater | Desktop | 100 | 100 | 0,34 | 0 | 0,005 |

Alle acht Kombinationen erreichen beim Median die ESA-3-Vorgabe von mindestens 70 Punkten für Performance und Accessibility. Zum Zeitpunkt der Ausgangsmessung standen der gesonderte Accessibility-Audit und die abschließende Tastaturprüfung noch aus. Der aktuelle Stand ist im Accessibility-Audit dokumentiert.

### Einzelmessungen

| Seite | Gerät | Lauf | Performance | Accessibility | LCP (s) | TBT (ms) | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Start | Mobil | 1 | 95 | 100 | 1,54 | 0 | 0,131 |
| Start | Mobil | 2 | 100 | 100 | 1,26 | 3 | 0,000 |
| Start | Mobil | 3 | 95 | 100 | 1,23 | 0 | 0,131 |
| Start | Desktop | 1 | 100 | 100 | 0,33 | 0 | 0,000 |
| Start | Desktop | 2 | 100 | 100 | 0,33 | 0 | 0,000 |
| Start | Desktop | 3 | 100 | 100 | 0,33 | 0 | 0,000 |
| Seenliste | Mobil | 1 | 100 | 100 | 1,46 | 81 | 0,000 |
| Seenliste | Mobil | 2 | 95 | 100 | 1,24 | 0 | 0,139 |
| Seenliste | Mobil | 3 | 95 | 100 | 1,23 | 20 | 0,139 |
| Seenliste | Desktop | 1 | 100 | 100 | 0,35 | 0 | 0,054 |
| Seenliste | Desktop | 2 | 100 | 100 | 0,33 | 0 | 0,054 |
| Seenliste | Desktop | 3 | 100 | 100 | 0,33 | 0 | 0,054 |
| Attersee | Mobil | 1 | 93 | 100 | 0,76 | 167 | 0,139 |
| Attersee | Mobil | 2 | 93 | 100 | 0,76 | 143 | 0,139 |
| Attersee | Mobil | 3 | 97 | 100 | 1,25 | 186 | 0,000 |
| Attersee | Desktop | 1 | 75 | 100 | 8,06 | 0 | 0,031 |
| Attersee | Desktop | 2 | 75 | 100 | 8,91 | 0 | 0,031 |
| Attersee | Desktop | 3 | 100 | 100 | 0,34 | 0 | 0,056 |
| KI-Berater | Mobil | 1 | 99 | 100 | 1,38 | 0 | 0,070 |
| KI-Berater | Mobil | 2 | 99 | 100 | 1,38 | 0 | 0,070 |
| KI-Berater | Mobil | 3 | 99 | 100 | 1,39 | 0 | 0,070 |
| KI-Berater | Desktop | 1 | 100 | 100 | 0,34 | 0 | 0,005 |
| KI-Berater | Desktop | 2 | 100 | 100 | 0,33 | 0 | 0,005 |
| KI-Berater | Desktop | 3 | 92 | 100 | 1,39 | 0 | 0,005 |

### Performance

#### Bundle-Größen vor der Optimierung

`npm run build` läuft mit Node 26 fehlerfrei. Größen aus der Vite-Ausgabe in dezimalen kB. Der Diagrammchunk enthält die Diagrammkomponente und ihre gebündelten Abhängigkeiten.

| Datei | Unkomprimiert (kB) | Gzip (kB) |
| --- | ---: | ---: |
| `index-CE1cGc2m.js` | 270,75 | 86,19 |
| `KlimaDiagramm-RM8FW0dY.js` | 353,62 | 102,88 |
| `index-DAtvLo-w.css` | 8,03 | 2,37 |

Die Diagrammdatei wird auf der Detailseite bereits separat geladen, sobald die Klimadaten vorliegen. Eine Prüfung, ob das Diagramm sichtbar ist, fehlt noch.

#### Befunde für den nächsten Optimierungsschritt

1. **Später Inhalt auf der Desktop-Detailseite.** Die drei Performance-Scores lauten 75, 75 und 100. Der Median des LCP beträgt 8,06 Sekunden. In den beiden langsameren Läufen nennt Lighthouse den erst nach den Klimadaten eingeblendeten Erklärungstext unter dem Diagramm als LCP-Element. Die starke Schwankung bleibt in den Einzelwerten sichtbar.
2. **Layoutsprünge beim Nachladen.** Auf Startseite und Seenliste liegen die mobilen CLS-Mediane bei 0,131 und 0,139. Lighthouse zeigt dabei die verschobene Fußzeile als betroffenes Element. Auf der Desktop-Detailseite verschiebt sich beim Einblenden des Diagramms außerdem die KI-Sektion. Im nächsten Schritt sind die Platzhalter für Seiteninhalt und Diagramm auf ausreichende Höhe zu prüfen.
3. **Diagramm und JavaScript.** Der Diagrammchunk wird auch mobil ohne Benutzerinteraktion angefordert. Wie geplant soll er erst bei Sichtbarkeit geladen werden. Lighthouse schätzt im Desktop-Detailbericht von Lauf 2 rund 82 kB an während der Messung ungenutztem JavaScript. Die Schätzung ist vor einer Änderung gegen die benötigten Funktionen zu prüfen.

Die Ausgangsmessung hält diese Befunde fest. Die nächste Messreihe ergänzt die tatsächlich umgesetzten Maßnahmen und die Größen nach der Optimierung.

#### Umgesetzte Optimierungen am 28.11.2026

- `Klimatrend` beobachtet den 320 px hohen Grafikbereich mit `IntersectionObserver`. Erst wenn er sichtbar ist und Frosttage vorliegen, wird die Grafik per `React.lazy` geladen. Nach der ersten Sichtbarkeit wird der Observer getrennt. Ohne Browserunterstützung wird die Grafik bei vorhandenen Daten direkt geladen.
- Bildunterschrift, Erklärung, Quellenlink und Datentabelle liegen jetzt im bereits geladenen `Klimatrend`. Die Tabelle ist unabhängig vom Grafikchunk bedienbar. Der Grafikbereich bleibt auch während des Datenabrufs und des Nachladens der Grafik 320 px hoch.
- Der Hauptinhalt hat mindestens eine Bildschirmhöhe (`100svh`). Dadurch liegt die Fußzeile während des Ladens einer Seite bereits unterhalb des ersten Bildschirms. Bei kurzen Seiten entsteht entsprechend mehr Platz vor der Fußzeile.

Die Klimadaten werden weiterhin beim Aufruf der Detailseite abgerufen. Die Verzögerung betrifft das Laden und Rendern der Diagrammgrafik.

| Bundle | Vorher (kB) | Nachher (kB) | Gzip vorher / nachher (kB) |
| --- | ---: | ---: | ---: |
| Haupt-JavaScript | 270,75 | 270,75 | 86,19 / 86,19 |
| Diagrammgrafik | 353,62 | 352,03 | 102,88 / 102,29 |
| See-Detailseite | 8,01 | 10,11 | 3,20 / 3,89 |
| Stylesheet | 8,03 | 8,05 | 2,37 / 2,38 |

Die größere Detailseite enthält nun den Rahmen und die Tabelle. Bei einem zunächst außerhalb des Bildschirms liegenden Diagramm entfällt bis zum Scrollen der Abruf des rund 102 kB großen gzip-komprimierten Grafikchunks.

**Lokale Prüfung mit dem Produktions-Build und nachgebildeten API-Antworten.** Bei 320 px wurde vor dem Scrollen kein Grafikchunk angefordert. Nach dem Scrollen wurde die Grafik geladen. Bei 320 px und 1280 px blieb die Position der nachfolgenden KI-Sektion beim Eintreffen der Klimadaten stabil. Die Grafik war mit Pfeiltasten bedienbar und die Tabelle ließ sich per Enter öffnen und per Tab fokussieren. Ohne `IntersectionObserver` sowie nach einem fehlgeschlagenen Abruf mit anschließendem Wiederholen wurde die Grafik ebenfalls angezeigt. Es gab keine horizontalen Scrollbalken oder JavaScript-Fehler.

`npm run build`, `npm run lint` und alle 196 vorhandenen Tests sind erfolgreich. Die oben dokumentierten Lighthouse-Scores gehören weiterhin zur Ausgangsmessung auf Produktion. Eine erneute Live-Messung folgt nach dem Deployment dieser Änderungen.

#### Nachbesserung nach der lokalen Vorabmessung am 08.12.2026

Auf der mobilen Attersee-Seite ergab die temporäre Vorabmessung CLS 0,211. Der kurze Ladehinweis für die Wassertemperaturen wurde durch die Messstellenkarten ersetzt und verschob dabei den Klimatrend nach unten.

Die Messstellenkarten werden jetzt bereits während des Ladens angezeigt. Unsichtbare, für Screenreader ausgeblendete Referenztexte reservieren Platz für Ladehinweis, Messwerte und fehlende Zeitpunkte. Die Werte werden anschließend in denselben Bereich eingesetzt. Bei 24 Browserprüfungen mit 320, 412, 768 und 1280 px, normaler und doppelter Schriftgröße sowie vorhandenen, fehlenden und gemischten Messwerten blieb die Position des Klimatrends unverändert.

Bei den wiederholten Desktop-Vorabmessungen antwortete Open-Meteo mit HTTP 429. Die Kontrollmessungen verwenden deshalb mindestens 65 Sekunden Abstand zwischen den Starts der Detailseiten-Läufe. Der vorhandene historische Browsercache wird bei einem regulären Wiederbesuch genutzt. Frische Lighthouse-Profile fragen die Daten erneut ab. Open-Meteo zählt lange Abfragezeiträume als mehrere API-Aufrufe und begrenzt das kostenlose Kontingent. Der Testabstand berücksichtigt diese Belastung. [Open-Meteo-Abrechnung und Limits](https://open-meteo.com/en/pricing)

Die lokalen Kontrollberichte liegen temporär außerhalb des Repositorys. Die Scores der ursprünglichen Produktionsmessung bleiben in diesem Dokument als Ausgangswerte erhalten. Die Abschlussmessung erfolgt nach dem Deployment.

### Screenshots

Die Screenshots zeigen jeweils Lauf 2 der Attersee-Detailseite mit den beiden Kategorie-Scores. Beide Läufe haben den jeweiligen Performance-Median. LCP, TBT und CLS in der Mediantabelle können aus anderen Läufen stammen.

![Lighthouse Attersee mobil am 28.11.2026, Lauf 2 mit Performance 93 und Accessibility 100](screenshots/lighthouse-attersee-mobil-2026-11-28.png)

![Lighthouse Attersee Desktop am 28.11.2026, Lauf 2 mit Performance 75 und Accessibility 100](screenshots/lighthouse-attersee-desktop-2026-11-28.png)

### Messung wiederholen

Für einen einzelnen mobilen Lauf kann die CLI mit derselben Version ausgeführt werden. Der Befehl benötigt installiertes Chrome. Für Desktop zusätzlich `--preset=desktop` anfügen. Für jede der vier Routen `/`, `/seen`, `/seen/attersee` und `/berater` je drei Läufe pro Gerät durchführen.

```bash
npx --yes lighthouse@13.6.0 https://sed-502-esa-3-kohl.vercel.app/seen/attersee \
  --only-categories=performance,accessibility \
  --chrome-flags="--headless --incognito --no-first-run" \
  --output=html --output=json --output-path=/tmp/esa3-attersee-mobil-1 \
  --no-enable-error-reporting
```

Die CLI und die Bedienung über Chrome DevTools beschreibt die [offizielle Lighthouse-Anleitung](https://developer.chrome.com/docs/lighthouse/overview). Bei späteren Vergleichsmessungen dieselbe Lighthouse-Version, dieselben Profile und dieselbe Produktions-URL verwenden und Änderungen der Messumgebung festhalten.
