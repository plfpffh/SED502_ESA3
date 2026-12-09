# Seen im Klimawandel – Salzburg & Oberösterreich

[![CI](https://github.com/plfpffh/SED502_ESA3/actions/workflows/ci.yml/badge.svg)](https://github.com/plfpffh/SED502_ESA3/actions/workflows/ci.yml)

Gruppenprojekt für die Einsendeaufgabe 3 (Abschlussprojekt) im Modul **SED502 Front-End Development** (Ferdinand Porsche FernFH, WS 2026/27) von **plfpffh** und **cchhrriiss**.

**Live:** <https://sed-502-esa-3-kohl.vercel.app/>

Die App zeigt für 14 Seen im Salzburger Seenland und im Salzkammergut die **aktuelle Wassertemperatur** und ordnet sie mit **Klimadaten seit dem Winter 1950/51** ein. Eine **KI** (Google Gemini) erklärt die Zahlen und empfiehlt, welcher See sich für einen Ausflug in den nächsten sieben Tagen eignet.

**Zielgruppe:** Badegäste und Eissport-Interessierte in Salzburg und Oberösterreich sowie alle, die sehen wollen, wie sich der Klimawandel an den Seen der Region zeigt.

**Ausgangsbasis ESA 3:** Die App aus der Gruppenarbeit ESA 2 (<https://github.com/plfpffh/SED502_ESA2>) mit ihrer vollständigen Commit-Historie. Der Stand der ESA-2-Abgabe ist mit dem Tag [`esa2-abgabe`](https://github.com/plfpffh/SED502_ESA3/tree/esa2-abgabe) markiert. Alle Änderungen aus ESA 3 zeigt der [Vergleich `esa2-abgabe...main`](https://github.com/plfpffh/SED502_ESA3/compare/esa2-abgabe...main).

**Ausgangsbasis ESA 2:** Die statische Seite aus der Einzelarbeit ESA 1 (<https://github.com/plfpffh/SED502_ESA1>). Stammdaten, Datenmodell und Filterlogik wurden zuerst unverändert übernommen (Commit `80e5646`) und danach in eigenen Commits erweitert. So bleibt in der Historie nachvollziehbar, was aus ESA 1 stammt und was neu ist.

## Was die App kann

| Seite | Inhalt |
|---|---|
| **Start** (`/`) | Überblick über die drei Bereiche mit Links |
| **Seen** (`/seen`) | Alle 14 Seen als Karten mit aktueller Wassertemperatur. Filter nach Bundesland und Tiefe, Sortierung, Kennzahlen der Auswahl. Umschalter **Baden / Eissport**: Baden filtert nach Wassertemperatur (Regler 0–30 °C), Eissport nach der aktuellen Kälteserie (siehe unten) |
| **See-Detail** (`/seen/:id`) | Stammdaten, Messwert jeder Messstelle mit Quelle und Zeitpunkt, Frosttage pro Winter seit 1950/51 als Diagramm und Tabelle. Auf Knopfdruck erklärt die KI diese Daten, ergänzt um Eistage, Hitzetage und Kälteserie des letzten Winters |
| **KI-Berater** (`/berater`) | Aktivität (Baden oder Eissport), Ausflugstag und Region wählen. Die KI empfiehlt passende Seen auf Basis der Messwerte und der Wetterprognose für diesen Tag und sagt offen, wenn keiner passt |

**Was „Eislaufen möglich“ bedeutet:** Die App zählt, wie viele Tage am Stück **bis gestern** das Tagesmittel der Lufttemperatur am See unter 0 °C lag (aktuelle Kälteserie). Ab 14 Tagen zeigt sie „Eislaufen klimatisch möglich“. Das ist ausschließlich ein **klimatischer Hinweis und keine Freigabe**. Über Eisdicke oder Freigaben liegen keine Daten vor. Eisflächen nur nach offizieller Freigabe durch die Gemeinde betreten.

**Fehlt ein Messwert**, wird der See nicht ausgeblendet, sondern mit „Wert aktuell nicht vorhanden“ angezeigt und steht am Ende der Liste. Sonst entstünde der Eindruck, er erfülle den Filter nicht.

## Ansichten

![Startseite am Desktop mit Navigation, drei Themenbereichen und Quellenhinweisen, 1280 px](doc/screenshots/app-start-desktop-2026-12-09.png)

![Startseite auf Mobilgeräten mit untereinander angeordneten Themenbereichen und rechtlichen Footer-Links, 320 px](doc/screenshots/app-start-mobil-2026-12-09.png)

## Installation und Start

Voraussetzung: **Node.js 26** (wie auf Vercel und in der CI, siehe `engines` in `package.json`).

```bash
npm install
npm run dev        # App unter http://localhost:5173, inklusive der Proxy-Funktionen in api/
```

Für die KI wird ein eigener, kostenloser Gemini-API-Key aus [Google AI Studio](https://aistudio.google.com/app/apikey) benötigt:

```bash
cp .env.example .env    # danach den Key in .env eintragen; .env wird nie committet
```

Ohne Key läuft die App trotzdem. Nur die KI-Funktionen melden dann „Die KI ist nicht eingerichtet“.

Lokal genügt `GEMINI_API_KEY`. Zugangscode und Redis sind nur auf Vercel nötig: Ohne Redis gibt es beim lokalen Entwickeln kein Tageslimit. Alle Variablen stehen mit Erklärung in [`.env.example`](.env.example) und im Abschnitt [Deployment](#deployment).

Weitere Befehle:

```bash
npm run build             # Lizenzbericht, TypeScript-Prüfung und Produktions-Build
npm run lint              # ESLint
npm test                  # automatisierte Tests
npm run lizenzen          # Lizenzbericht neu erzeugen, nach jeder Änderung an den Abhängigkeiten
npm run lizenzen:pruefen  # nur prüfen, ob der Lizenzbericht aktuell ist (läuft in der CI)
```

## Deployment

Die App läuft auf **Vercel** (Hobby-Plan), verbunden mit diesem GitHub-Repository:

- **Production:** jeder Merge auf `main` → <https://sed-502-esa-3-kohl.vercel.app/>
- **Preview:** jeder Pull Request bekommt eine eigene Vorschau-URL, die Vercel im Pull Request verlinkt. Die Vorschau ist mit Vercel-Login geschützt, damit offene Pull Requests keinen weiteren öffentlichen Zugang zur KI bieten. Code und Darstellung haben wir deshalb im Review lokal mit `npm run dev` geprüft.

Vercel erkennt Vite und führt `npm run build` aus. Die Funktionen in `api/` laufen als Vercel Functions mit Node.js 26.

**Build-Log:** Der Build selbst läuft auf Vercel in den USA (`iad1`). Die Region aus `vercel.json` gilt für die Functions zur Laufzeit. Die Meldung `npm warn Unknown env config "cache-dir"` im Log stammt aus der Build-Umgebung von Vercel, nicht aus dem Projekt: Es gibt keine `.npmrc`, und lokal wie in der CI läuft `npm run build` ohne Warnung.

**[`vercel.json`](vercel.json)**
- `"regions": ["fra1"]`: Die Functions laufen in Frankfurt, nahe bei den Nutzer\*innen und den Landesdiensten.
- **SPA-Rewrite:** Jede Adresse außer `/api/…` liefert `index.html`. Dadurch funktionieren direkter Aufruf und Neuladen von z. B. `/seen/attersee`, React Router übernimmt im Browser. Unbekannte Adressen zeigt die App als eigene 404-Seite.

**Umgebungsvariablen** (Vercel → Settings → Environment Variables, jeweils für Production und Preview)

| Variable | wofür | Pflicht |
|---|---|---|
| `GEMINI_API_KEY` | Zugang zur Gemini API, nur in `api/ki.ts` gelesen | ja |
| `KI_ZUGANGSCODE_SHA512` | SHA-512-Hash des Zugangscodes (128 Hex-Zeichen), siehe [Sicherheit](#sicherheit) | ja |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Upstash Redis für den Zähler des Tageskontingents. Setzt die Upstash-Integration aus dem Vercel Marketplace selbst, ebenso `KV_REST_API_READ_ONLY_TOKEN`, `KV_URL` und `REDIS_URL`, die die App nicht braucht | ja |
| `KI_TAGESLIMIT` | freie KI-Anfragen pro Tag ohne Zugangscode | nein, Standard 10 |
| `GEMINI_MODEL` | anderes Gemini-Modell | nein, Standard in `api/ki.ts` |

Neue oder geänderte Variablen gelten erst nach einem neuen Deployment.

## Responsive Design und Barrierefreiheit

Das Layout ist ab 320 px ausgelegt und verwendet gemeinsame Breakpoints bei 48 und 64 rem. Ein helles und ein dunkles Farbschema, gut sichtbare Fokusrahmen sowie ein Sprunglink erleichtern die Bedienung. Formularfelder sind mit den zugehörigen Fehlertexten verknüpft.

Die Abschlussprüfung vom 09.12.2026 umfasst **108 axe-Prüfungen auf acht Routen** bei 320, 768 und 1280 px im hellen und dunklen Farbschema. Es gab keine bestätigten Verstöße. Weitere 72 Darstellungsprüfungen mit vergrößerter Schrift und simuliertem Zoom-Reflow zeigten keinen horizontalen Überlauf. Sprunglink, Fokus, Formularfehler, Diagramm und Tabelle wurden per automatisierter Tastatursteuerung geprüft. Durchführung, SVG-Kontrastnachprüfung und die Live-Tests von Kontingent, Zugangscode und Redis-Ausfall stehen in [doc/accessibility-audit.md](doc/accessibility-audit.md).

## Performance

Mit `React.lazy` werden die Seiten erst geladen, sobald sie aufgerufen werden. Die Recharts-Diagrammgrafik lädt erst, wenn ihr Bereich sichtbar ist und Klimadaten verfügbar sind. Erklärung und Datentabelle stehen schon vorher bereit.

Während des Ladens bleiben im Grafikbereich 320 px Höhe reserviert. Die Messstellenkarten stehen bereits vor dem Eintreffen der Werte an ihrem Platz. Textreserven verhindern Sprünge durch unterschiedlich lange Ladehinweise und fehlende Werte. Der Hauptinhalt nimmt mindestens eine Bildschirmhöhe ein.

Die Bundle-Größen, die umgesetzten Optimierungen und die Abschlussmessung auf der Live-URL sind in [doc/lighthouse.md](doc/lighthouse.md) dokumentiert. In allen 24 Abschlussläufen beträgt die Layoutverschiebung CLS 0.

## Lighthouse-Abschlussmessung

Die Produktions-App wurde am **09.12.2026** auf vier Seiten jeweils dreimal mobil und am Desktop gemessen. Die Tabelle zeigt die Mediane. Die ESA-3-Vorgabe von mindestens 70 Punkten in beiden Kategorien wird überall erfüllt.

| Seite | Performance mobil | Performance Desktop | Accessibility beide Geräte |
| --- | ---: | ---: | ---: |
| Start | 100 | 100 | 100 |
| Seenliste | 100 | 100 | 100 |
| Attersee | 99 | 100 | 100 |
| KI-Berater | 100 | 100 | 100 |

Messbedingungen, Einzelwerte, LCP, TBT und CLS sowie der Vergleich zur Ausgangsmessung stehen in [doc/lighthouse.md](doc/lighthouse.md). INP wurde in diesen Navigationsmessungen nicht erfasst.

![Attersee mobil, Lighthouse-Lauf 2 vom 09.12.2026 mit Performance 99 und Accessibility 100](doc/screenshots/lighthouse-attersee-mobil-2026-12-09.png)

![Attersee Desktop, Lighthouse-Lauf 2 vom 09.12.2026 mit Performance 100 und Accessibility 100](doc/screenshots/lighthouse-attersee-desktop-2026-12-09.png)

## Technologien

| Technologie | wofür |
|---|---|
| React 19, TypeScript 6, Vite 8 | Grundgerüst der App |
| React Router 8 | Navigation zwischen den Seiten |
| ESLint mit `react-hooks` | prüft u. a. vollständige Abhängigkeits-Arrays von `useEffect` |
| Recharts | Diagramm der Frosttage pro Winter |
| Serverless Functions (`api/`) | Proxys für die Landesdaten und für die KI, damit der API-Key auf dem Server bleibt |
| Node Test Runner (`node --test`) | automatisierte Tests für Logik, Proxys, Datenquellen und KI-Anbindung |
| Vercel | Hosting der App und der Functions, Preview je Pull Request (siehe Deployment) |
| Upstash Redis | gemeinsamer Zähler für das KI-Tageskontingent, angesprochen über die REST-API mit `fetch`, ohne zusätzliches npm-Paket |
| GitHub Actions | CI mit Lint, Tests, Build, Lizenzprüfung, `npm audit` und SBOM |

## APIs und Datenquellen

| Quelle | wofür in der App |
|---|---|
| [Hydris Salzburg](https://www.salzburg.gv.at/wasser/hydro/) | aktuelle Wassertemperatur der Salzburger Seen |
| [Hydrographischer Dienst Oberösterreich](https://hydro.ooe.gv.at/) | aktuelle Wassertemperatur der oberösterreichischen Seen |
| [Open-Meteo Historical Weather](https://open-meteo.com/en/docs/historical-weather-api) | ERA5-Tageswerte der Lufttemperatur: Frosttage-Verlauf auf der Detailseite, Kennzahlen des letzten Winters für die KI-Einschätzung |
| [Open-Meteo Forecast](https://open-meteo.com/en/docs) | Wetterprognose für den KI-Berater und Tagesmittel der letzten 92 Tage für die aktuelle Kälteserie |
| Google Gemini (LLM-API) | KI-Einschätzung auf der Detailseite und KI-Berater, gestreamt |
| [Upstash Redis](https://upstash.com/docs/redis/features/restapi) (REST-API) | Zähler der KI-Anfragen pro Tag, nur serverseitig in `api/_kontingent.ts` |
| Deutschsprachige Wikipedia | Fläche, Tiefe und Seehöhe (Stammdaten aus ESA 1) |

Hydris und der Hydrographische Dienst OÖ sind **keine offiziell dokumentierten APIs**, ihr Format kann sich jederzeit ändern. Geprüft: Salzburg am 28.10.2026 (<https://www.salzburg.gv.at/wasser/hydro/grafiken/data.json>), Oberösterreich am 29.10.2026 (<https://hydro.ooe.gv.at/daten/internet/layers/5/index.json>). Fällt eine Quelle aus, zeigt die App die Werte der anderen weiter an. Welche Messstellen zu welchem See gehören, steht mit Stationsnummer und Koordinaten in [`src/daten/seen.ts`](src/daten/seen.ts).

**Fachbegriffe:** Frosttag = Tagesminimum unter 0 °C, Eistag = Tagesmaximum unter 0 °C, Hitzetag = Tagesmaximum ab 30 °C. Winter = Dezember bis Februar, Hitzetage zählen im Sommer davor (Juni bis August). Alle Kennzahlen berechnet der Code, nie die KI.

## Aufgabenverteilung

### ESA 3

| Person | Beiträge |
| --- | --- |
| plfpffh (Person A) | Vercel-Deployment, Code Splitting der Seiten, Seitentitel, Navigation (mobil) und Sprunglink, KI-Tageskontingent mit Redis und Zugangscode, Lizenzseite, Lizenzprüfung, `npm audit` und SBOM in der CI, eigene Seiten und Komponenten, README Deployment, Sicherheit und Nutzungsrechte |
| cchhrriiss (Person B) | Grundlayout, Kontraste und Fokus, Formularvalidierung und KI-Freischaltung, Impressum und Datenschutz, Datenlizenzrecherche, Performance-Optimierung, Lighthouse und Accessibility-Audit samt Dokumentation, eigene Komponenten |

Jeden Pull Request hat die jeweils andere Person reviewt. Die Endredaktion von README und Dokumentation haben wir gemeinsam gemacht. Die Angaben zum AI-Einsatz und den Rückblick hat jede Person für sich geschrieben.

### Grundlage aus ESA 2

Jede Person hat einen durchgehenden Teil von der Datenquelle bis zur fertigen Seite übernommen, damit beide Beiträge gleichwertig und in der Git-Historie erkennbar sind.

| | plfpffh (Person A) | cchhrriiss (Person B) |
|---|---|---|
| **Daten** | Salzburger Messwerte (`api/hydris-salzburg.ts`, `datenquellen/hydrisSalzburg.ts`) | Oberösterreichische Messwerte (`api/hydro-ooe.ts`, `datenquellen/hydroOoe.ts`), Open-Meteo (`datenquellen/openMeteo.ts`) |
| **Logik** | Filtern, Sortieren, Kennzahlen (`utils/seen.ts`, aus ESA 1), Eissport-Filter, aktuelle Kälteserie | Klimakennzahlen (`utils/klima.ts`), Prompts für Einschätzung und Berater |
| **Seiten** | Seenliste | See-Detail, KI-Berater, Startseite |
| **KI** | Technik: Proxy `api/ki.ts` mit Streaming, `utils/aiStream.ts`, Hook `useAI` | Einsatz: KI-Einschätzung auf der Detailseite, KI-Berater, Antwortanzeige `KiAntwort` |
| **Rahmen** | Projekt-Setup, Router, CI, Dev-Server-Plugin, README-Endredaktion | Reviews |

**Gemeinsam:** Datentypen und Schnittstellen in `src/typen/` (zu Beginn festgelegt), Regeln für die KI (`utils/kiRegeln.ts`), Review jedes Pull Requests durch die jeweils andere Person.

**Wichtigste Dateien:**
- **plfpffh:** Hooks `useFetch`, `useSeeMessungen`, `useSeenAuswahl`, `useKaelteserien`, `useStammdaten`; Komponenten `SeeKarte`, `SeenFilter`, `MindestwertFilter`, `Kennzahlen`, `Ladeanimation`, `FehlerMeldung`, `Navigation`; `utils/fetchJSON.ts`
- **cchhrriiss:** Hooks `useKlimatrend`, `usePrognose`, `useSeeDetail`, `useBeraterDaten`, `useBeraterAnfrage`; Komponenten `KlimaDiagramm`, `Klimatrend`, `SeeInformationen`, `KiAntwort`, `BeraterFormular`, `BeraterDatengrundlage`, `BeraterEmpfehlung`

## Vorgehen in der Gruppe

1. **Gemeinsamer Vertrag zuerst:** Zu Beginn haben wir die Datentypen und Funktionssignaturen gemeinsam festgelegt (`src/typen/`, insbesondere `schnittstellen.ts`). Beide Landesadapter liefern dasselbe Format, die Seiten bauen auf denselben Typen auf. Danach konnte jede Person unabhängig arbeiten. Änderungen am Vertrag haben wir vorher abgesprochen.
2. **Ein Teil pro Person:** jeweils von der Datenquelle über Logik und Hooks bis zur Seite (siehe Aufgabenverteilung).
3. **Pull Requests mit Review:** `main` ist geschützt. Gearbeitet wurde auf eigenen Branches, gemergt nur per Pull Request mit Review durch die andere Person und grüner CI.
4. **Planung im Repository:** Die Planung mit Aufgabenpaketen, Zeitplan und Checkliste lag während der Arbeit im Repository, für ESA 2 in `docs/PLANUNG.md`, für ESA 3 in [`doc/ESA3-Planung.md`](https://github.com/plfpffh/SED502_ESA3/blob/7569cd2/doc/ESA3-Planung.md) (letzter Stand vor der Abgabe). Ihre Ergebnisse sind in diese README eingeflossen, die Dateien selbst bleiben in der Git-Historie erhalten.

## Bewusste Entscheidungen

| Entscheidung | Begründung |
|---|---|
| **Eissport nach Luft-, nicht nach Wassertemperatur** | Ob ein See zufriert, hängt vor allem davon ab, wie lange die Lufttemperatur unter 0 °C bleibt. Unter einer Eisdecke misst die Messstelle oft weiterhin einige Grad über 0 °C. ESA 1 hatte deshalb nur einen Badefilter |
| **Aktuelle Kälteserie statt letzter Winter** (geändert am 03.11.2026) | Geplant war die längste Serie des letzten abgeschlossenen Winters. Wer „10 Tage am Stück unter 0 °C“ liest, erwartet aber die letzten 10 Tage bis heute, wie beim Baden die aktuelle Wassertemperatur. Der lange Verlauf bleibt auf der Detailseite |
| **Fehlende Werte bleiben sichtbar** | Regel aus ESA 1: Ein See ohne Messwert wird nicht ausgeblendet, sonst sähe es aus, als erfülle er den Filter nicht |
| **Kennzahlen rechnet der Code, nicht die KI** | Frost-, Eis- und Hitzetage, Kälteserie und Eignung für Baden oder Eissport sind feste Definitionen. Die KI erklärt sie nur und erfindet keine Werte |
| **Badeeinschätzung wie in ESA 1** | ab 24 °C „warm“, ab 20 °C „angenehm“, ab 16 °C „frisch“, darunter „kalt“. Ab 16 °C gilt ein See im KI-Berater als zum Baden geeignet |
| **Google Gemini als LLM** (28.10.2026) | kostenloses Kontingent. Kompendium Modul 05 empfiehlt Studierenden ohne Budget Google Gemini oder Anthropic |
| **Eigenes CSS statt Tailwind** | Farben, Abstände und das dunkle Farbschema als CSS-Variablen in `index.css` (Kompendium Modul 06). Das kommt ohne zusätzliche Abhängigkeit aus und hält die Klassennamen sprechend (`seenliste`, `filter`). Tailwind ist im Kompendium eine Möglichkeit, keine Vorgabe |
| **API-Key nur auf dem Server** | Abweichung vom Kompendium, siehe Technische Details |
| **Themen aus Modul 06–08 in ESA 3** | ESA 2 belegt die Module 01–05. Responsive Design, Verbesserungen der Barrierefreiheit, Lighthouse und das Deployment auf Vercel wurden in ESA 3 ergänzt. Ausnahmen (CI, Code Splitting) sind unter Technische Details begründet |

## Sicherheit

Die App hat keine Benutzerkonten und speichert keine personenbezogenen Daten. Schützenswert sind vor allem der Gemini-API-Key und das kostenlose Gemini-Kontingent: Ist es aufgebraucht, funktioniert die KI für alle nicht mehr, im ungünstigsten Fall gerade bei der Bewertung.

| Angreifer | Risiko | Maßnahme | Restrisiko |
|---|---|---|---|
| Besucher\*in liest den Code im Browser | API-Key wird bekannt und auf unsere Kosten genutzt | Key nur auf dem Server (`GEMINI_API_KEY` ohne `VITE_`-Präfix, nur in `api/ki.ts` gelesen), siehe [Technische Details](#warum-der-api-key-nicht-im-browser-liegt) | Wer Zugriff auf das Vercel-Projekt hat, sieht den Key. Im Notfall in Google AI Studio einen neuen Key erzeugen |
| Skript oder Person ruft `/api/ki` in einer Schleife auf | Gemini-Kontingent aufgebraucht, KI fällt für alle aus | **Tageskontingent:** 10 freie Anfragen pro Tag (Kalendertag in Wien), gezählt atomar in Upstash Redis, weil Functions keinen gemeinsamen Speicher haben. Danach `429` und nur noch mit Zugangscode. Ist Redis nicht erreichbar, gibt es keine freien Anfragen mehr (*fail closed*), der Zugangscode funktioniert weiter. Ungültige Anfragen zählen nicht | Die ersten 10 Anfragen eines Tages kann jede Person verbrauchen. Das ist gewollt, damit die App ohne Code ausprobiert werden kann. Die Bewertung ist über den Zugangscode abgesichert |
| Person probiert Zugangscodes durch | unbegrenzte KI-Nutzung | Code aus 32 Byte Zufall (256 Bit). Auf dem Server liegt nur sein SHA-512-Hash, verglichen in konstanter Zeit (`timingSafeEqual`). Der Code steht nur im Abgabetext im Online-Campus | Wird der Code weitergegeben, sehen wir das am Verbrauch. Dann neuen Code erzeugen und den Hash in Vercel tauschen |
| Person schickt sehr große Anfragen | hoher Verbrauch pro Anfrage | `api/ki.ts` lehnt mehr als 20 Nachrichten Verlauf oder 20.000 Zeichen ab (`400`/`413`), Antworten höchstens 2048 Tokens. Diese Grenzen setzt der Server, der Browser kann sie nicht ändern | – |
| Person missbraucht die Proxys für die Landesdaten | Server ruft fremde Adressen auf | Die Proxys rufen nur ihre fest eingetragene Quell-URL auf, die Anfrage kann das Ziel nicht ändern | – |
| Person gibt Anweisungen statt Daten in die Freitextfelder ein (Prompt Injection) | KI gibt falsche oder unpassende Antworten | Regeln für die KI in `utils/kiRegeln.ts`. Ob ein See passt, berechnet der Code, nicht die KI. Antworten werden als Text angezeigt, nie als HTML | Die KI kann trotzdem Unsinn schreiben. Antworten sind als KI-generiert gekennzeichnet |
| Fremder Code über eine npm-Abhängigkeit | bekannte Sicherheitslücke oder unpassende Lizenz kommt in die App | `npm ci` installiert exakt den Stand aus `package-lock.json`. Die CI prüft `npm audit` (ab Stufe *high*) und die Lizenzen gegen eine Positivliste und speichert eine SBOM. Redis bewusst ohne npm-Paket | Noch unbekannte Lücken. Sie werden mit dem nächsten CI-Lauf nach ihrer Veröffentlichung sichtbar |
| Versehentlicher Commit eines Geheimnisses | Key oder Code öffentlich im Repository | `.env` steht in `.gitignore`, `.env.example` enthält keine Werte. Der Zugangscode steht nirgends im Repository oder in Vercel | Einmal gepushte Geheimnisse bleiben in der Historie, dann sofort austauschen |
| Ungeprüfte Änderung auf `main` | fehlerhafter oder unsicherer Code geht live | Ruleset: Merge nur per Pull Request mit Review der anderen Person und grünem CI-Check | – |

**Live geprüft (Dezember 2026):** Nach 10 freien Anfragen erscheint das Freischalt-Formular, der Zugangscode wird angenommen, ein falscher Code mit `403` abgelehnt. Den Ausfall von Redis haben wir auf einer Preview mit absichtlich falscher Redis-Adresse geprobt: ohne Code gesperrt, mit Code nutzbar.

Der Zugangscode wird im Browser nur im `sessionStorage` des Tabs gehalten, nie im `localStorage` und nie in der URL. Er geht über HTTPS im Header `X-KI-Zugangscode` an den Server.

**Warum SHA-512 ohne Salt hier reicht:** Ein schneller Hash ist nur sicher, weil der Code 256 Bit Zufall enthält, ihn durchzuprobieren ist aussichtslos. Für ein von Menschen gewähltes Passwort wäre ein langsames Verfahren mit Salt nötig (Argon2, scrypt). Aus demselben Grund braucht es keine Sperre nach Fehlversuchen.

## Einsatz von AI-Tools

### In der Entwicklung

| Person | Tool | wofür | Ergebnis und eigene Prüfung |
|---|---|---|---|
| plfpffh | Claude Code (Anthropic, Claude Opus 5.5, September bis Dezember 2026) | Pair Programming: Review, Refactoring, Ideenaustausch, Abgleich der Umsetzung mit Angabe und Kompendium Modul 01–08, Prüfung der aus ESA 1 und ESA 2 übernommenen Dateien | Doku-Review: Prüfung, ob Planung und Aufgabenverteilung vollständig und ausgewogen sind |
| plfpffh | Claude Code | Prüfung der Angabe-PDFs (ESA 02 und ESA 03) auf versteckte Textstellen, bevor sie mit der KI abgeglichen werden | Keine versteckten Textstellen gefunden. Weißer Text kommt nur als sichtbare Schrift auf farbigem Hintergrund vor (Titelbalken, Tabellenköpfe) |
| plfpffh | Claude Code | Dokumentation: Dateiköpfe, Kommentare und README-Texte | Bewusster Teil der Qualitätssicherung, siehe unten |
| cchhrriiss | Codex (OpenAI, GPT-6.1 Sol Stand Oktober/November/Dezember 2026 und GPT-6.2 Sol Stand November 2026) | Pair Programming (Review, Refactoring, Ideenaustausch, Beispielcode), Beantwortung von technischen Fragen, Fehlersuche, Initiale Erstellung für Tests, Teilweises Updaten vom PLANUNG.md und README.md, Erstellung der Prompts der KI-Einschätzung und des KI-Beraters | Alle generierten Inhalte wurden kritisch geprüft. Generierte Inhalte wurden anschließend manuell überarbeitet und/oder erweitert. |
| cchhrriiss | Codex (OpenAI, GPT-6.2 Sol Stand November 2026) | Die Recherche zu den Datenlizenzen und den Datenschutzrechten wurde KI gestützt gemacht. Die Texte auf der Datenschutz Seite, wurden aus dieser Recherche KI-generiert. | Die Ergebnisse sind in den Dateien datenlizenzen.md und datenschutz-recherche.md enthalten. Texte für Datenschutzseite sind vorhanden. |
| cchhrriiss | Codex (OpenAI, GPT-6.1 Sol Stand November und Dezember 2026) | Prüfungen der Webseite mit Lighthouse, axe-core, Browsersteuerung und API-Tests. Aktualisierung der Prüfberichte und Screenshots. Weiters wurde während der Entwicklung KI-gestützte Accessibility-Audits (noch ohne axe oder WAVE) gemacht, um die laufenden Änderungen zu bewerten. | Die Ergebnisse sind Dokumentiert und manuell geprüft. |

**Konkrete Fälle aus ESA 3 (plfpffh):**
- **Übernommen nach Prüfung:** ein eigenes Skript für den Lizenzbericht (`scripts/lizenzen.ts`) statt `rollup-plugin-license`, weil es dieselbe Liste für die Seite `/lizenzen` und für die Prüfung in der CI liefert. Vorher abgeglichen: Die 45 Pakete stimmen mit den Laufzeit-Abhängigkeiten in `package-lock.json` überein.
- **Angepasst:** Die KI hatte in der Bedrohungsanalyse eine Grenze von 64 kB pro Anfrage genannt. Sie gilt nur im lokalen Dev-Server, nicht auf Vercel, und wurde deshalb gestrichen.
- **Angepasst:** Die KI hat Region und Umgebungen der Redis-Datenbank in die Planung eingetragen, ohne sie zu kennen. Der Satz wurde entfernt und erst nach eigener Kontrolle in Vercel wieder aufgenommen.
- **Angepasst:** Ein Vorschlag der KI war, die Redis-Zugangsdaten unter zwei Namenspaaren zu lesen (`KV_REST_API_*` und `UPSTASH_REDIS_REST_*`). Nach Kontrolle der Variablen, die die Upstash-Integration in Vercel tatsächlich setzt, blieb nur `KV_REST_API_*`. Code, Test und `.env.example` wurden angepasst.
- **Verworfen:** Nach dem Live-Test schlug die KI einen Abbruch-Hinweis für scheinbar abgeschnittene Antworten vor. Die Auffälligkeit war ein Kopierfehler im Testprotokoll, der Vorschlag wurde nicht umgesetzt.

**Warum die Angabe vorab geprüft wird:** Eine Angabe kann Text enthalten, der beim Lesen nicht auffällt, bei maschineller Verarbeitung aber wirkt, etwa weiße Schrift oder Kleinstschrift. Wird die Angabe ungeprüft einer KI zum Abgleich gegeben, könnte sie solche verdeckten Anforderungen umsetzen oder eine Prompt Injection auslösen. Deshalb wird jede Angabe zuerst auf solche Stellen untersucht.

**Warum die Dokumentation von der KI kommt:** Das ist eine bewusste Qualitätssicherung. Zuerst wird geprüft, ob der Rumpf einer Funktion einlöst, was ihr Kopf (Name, Parameter, Rückgabetyp) verspricht. Stimmen beide überein, werden sie mit der generierten Dokumentation verglichen. Erst wenn alle drei zusammenpassen, ist sicher, dass die Funktion tut, was sie soll. Weicht die generierte Beschreibung ab, ist das ein Hinweis auf einen Fehler oder eine missverständliche Benennung.

### In der App

- **Anbieter und Modell:** Google Gemini, Modell `gemini-3.5-flash-lite` im kostenlosen Kontingent (15 Anfragen pro Minute, 500 pro Tag, laut Google AI Studio am 29.10.2026). `gemini-3.6-flash` hätte nur 20 Anfragen pro Tag erlaubt. Beide Modelle hielten in unseren Tests die KI-Regeln ein.
- **Welche Daten an die KI gehen:** Auf der Detailseite die aktuellen Messwerte und die berechneten Klimakennzahlen. Im KI-Berater die Eingaben der Nutzer\*innen, die Messwerte der gewählten Region, die Wetterprognose für den Ausflugstag und beim Eissport die aktuelle Kälteserie. Es werden keine Konten angelegt und keine Eingaben gespeichert. Im kostenlosen Kontingent darf Google die Eingaben zur Verbesserung seiner Produkte verwenden, daher bittet die App, keine persönlichen Daten einzugeben.
- **Tageskontingent:** Der Zähler in Upstash Redis speichert nur eine Zahl pro Tag und Umgebung (Schlüssel `ki:<Umgebung>:<Datum>`, läuft nach 48 Stunden ab). Keine IP-Adressen, keine Eingaben, keine Zugangscodes.
- **Regeln für die KI** (`utils/kiRegeln.ts`): Sie interpretiert nur die mitgelieferten Zahlen, erfindet keine Messwerte oder Studien, schätzt fehlende Werte nicht und erklärt Eis nie für sicher. Bei Eis-Themen nennt sie den Pflichtsatz zur Freigabe durch die Gemeinde.
- **Eignung im KI-Berater:** Ob ein See passt, berechnet der Code, nicht die KI: Baden ab 16 °C Wassertemperatur, Eissport ab 14 Tagen aktueller Kälteserie.
- **Kennzeichnung und Bedienung:** Antworten erscheinen gestreamt und sind als **KI-generiert** gekennzeichnet. Sie lassen sich abbrechen, erneut anfordern und kopieren. Fehler erscheinen als verständliche Meldung, nie als roher Text der API.

## Technische Details

### Architektur: drei Schichten aus ESA 1

ESA 1 hat die Seite in drei strikt getrennte Schichten aufgeteilt (Daten, Logik, Darstellung), damit in ESA 2 Datenquelle und Oberfläche ausgetauscht werden können, ohne die Logik neu zu schreiben. ESA 2 behält diese Trennung bei und ergänzt Hooks als Brücke:

| Schicht | Ordner | Aufgabe | darf importieren |
|---|---|---|---|
| Daten | `daten/`, `datenquellen/`, `api/` | Stammdaten, Adapter, Proxys | nur Typen und `utils/` |
| Logik | `utils/` | reine Funktionen ohne React: Umwandeln, Filtern, Sortieren, Klimakennzahlen, Prompts | Typen |
| Brücke | `hooks/`, `context/` | laden über die Datenquellen, rufen die Logik auf, halten den Zustand | alle Schichten darunter |
| Darstellung | `seiten/`, `komponenten/` | zeigen fertige `SeeAnsicht`-Objekte an, rechnen nicht selbst | `hooks/`, `context/`, `utils/` (Formatierung), Typen |

**Abweichung von ESA 1:** Dort kannte die Logik die Datenschicht. In ESA 2 importiert `utils/` nichts aus der Datenschicht, alle Daten kommen als Parameter. Umgekehrt nutzt der Open-Meteo-Adapter Hilfsfunktionen aus `utils/` (`fetchJSON`, Klimaberechnung, Zwischenspeicher). Die Logik bleibt dadurch ohne Netz und ohne Stammdaten testbar. Die Schnittstelle zwischen Logik und Darstellung sind wie in ESA 1 die Typen in `src/typen/ansicht.ts`. Die Regeln prüft [`tests/schichten.test.ts`](tests/schichten.test.ts) bei jedem Testlauf.

### Warum der API-Key nicht im Browser liegt

Kompendium Modul 05 legt den LLM-Key als `VITE_…`-Variable ab und ruft die API direkt aus dem Browser auf. Alles, was in Vite mit `VITE_` beginnt, wird aber in das ausgelieferte JavaScript eingebaut und ist für jede Person lesbar, die die Seite öffnet. Wer den Key hat, kann auf unsere Kosten Anfragen stellen.

Wir weichen deshalb bewusst ab: Der Key heißt `GEMINI_API_KEY` **ohne** `VITE_`-Präfix, liegt lokal in `.env` (per `.gitignore` ausgeschlossen) und wird ausschließlich in der Serverless-Funktion `api/ki.ts` gelesen. Damit ist die Vorgabe der Angabe erfüllt („sicher in einer .env-Datei verwaltet und nicht im Repository“), und der Key verlässt nie den Server. `api/ki.ts` begrenzt außerdem jede Anfrage (höchstens 20 Nachrichten Verlauf, 20.000 Zeichen, 2048 Tokens pro Antwort), damit der Browser keine teuren Anfragen stellen kann.

### Lokale Ausführung der Serverless Functions

Die Funktionen in `api/` sind im Format von Vercel Serverless Functions geschrieben. Damit `npm run dev` sie ohne Vercel-Konto ausführt, bindet [vite-plugin-api.ts](vite-plugin-api.ts) sie in den Vite-Dev-Server ein: `/api/<name>` ruft `api/<name>.ts` mit Request und Response auf, genau wie auf Vercel. Variablen aus `.env` ohne `VITE_`-Präfix sieht dabei nur der Dev-Server, nie der Browser. Auf Vercel laufen dieselben Dateien unverändert als Vercel Functions (siehe [Deployment](#deployment)).

### Open-Meteo: Kontingent und Zwischenspeicher

Open-Meteo rechnet lange Zeiträume und mehrere Variablen als mehrere Anfragen an (Limit 600 pro Minute und 5.000 pro Stunde) und lehnt zu viele gleichzeitige Anfragen ab. Deshalb:
- Der Frosttage-Verlauf ab 1950 fragt nur das Tagesminimum ab, alle Kennzahlen kommen nur für den letzten Winter. Eine Detailseite kostet so etwa 200 statt knapp 600 Einheiten (gemessen am 03.11.2026).
- Höchstens 4 Anfragen laufen gleichzeitig (Warteschlange `begrenzt` in `openMeteo.ts`).
- Historische Kennzahlen bleiben 24 Stunden im Browser gespeichert, Wetterprognosen höchstens 30 Minuten.
- Ist das Limit trotzdem erreicht, weist die App darauf hin.

### Qualitätssicherung

- **CI:** Bei jedem Push auf `main` und jedem Pull Request prüft GitHub Actions ([`ci.yml`](.github/workflows/ci.yml)) den Code mit `npm ci`, `npm run lint`, `npm test` und `npm run build` (inklusive TypeScript-Prüfung). In ESA 3 dazugekommen: Lizenzprüfung, `npm audit` und eine SBOM als Artefakt des Laufs (siehe Sicherheit und Nutzungsrechte). CI/CD ist Thema von Kompendium Modul 07. Wir haben es schon in ESA 2 eingeführt, damit jeder Pull Request automatisch geprüft wird.
- **Code Splitting:** Seit ESA 2 lädt `React.lazy` die Diagrammgrafik mit Recharts erst auf der Detailseite, wenn ihr Bereich sichtbar wird und Klimadaten vorliegen. In ESA 3 kamen alle Seiten dazu (siehe Performance).
- **Node.js 26** lokal, in der CI und auf Vercel. Mindestens Node 22.18 wäre nötig, weil die Tests TypeScript-Dateien direkt mit `node --test` ausführen.
- **Dokumentation und Code:** Vor der Abgabe wurden alle Dateien darauf geprüft, ob Dateikopf, Funktionsbeschreibung und Code zusammenpassen und ob das Drei-Schichten-Modell eingehalten ist (siehe Einsatz von AI-Tools).

### Erweiterungen in ESA 3

ESA 3 ergänzt das Vercel-Deployment mit serverseitigen Umgebungsvariablen, Responsive Design ab 320 px, Verbesserungen nach WCAG 2.2 und Code Splitting für alle Seiten. Dazu kommen der KI-Zugangsschutz sowie Impressum, Datenschutz und Lizenzen. Die Ergebnisse der Lighthouse- und axe-Prüfungen sind oben verlinkt. Auf die zunächst als Option genannte Landkarte verzichten wir, die Seenliste deckt die Auswahl der Seen bereits ab.

## Persönlicher Rückblick

### Peter Luckmann (Person A)

Am meisten gelernt habe ich, wie viel zwischen „läuft lokal“ und „läuft öffentlich“ liegt. Sobald die App online war, wurde aus einem API-Key eine Kostenfrage und aus einem Formular eine Angriffsfläche. Das Tageskontingent mit Zugangscode, die Bedrohungsanalyse und die Lizenzprüfung in der CI waren für mich die spannendsten Teile, weil sie in keinem Tutorial vorkommen, im Beruf aber selbstverständlich sind.

Die Arbeit mit KI hat mein Vorgehen verändert. Claude Code war ein schneller Pair-Programming-Partner, aber kein verlässlicher. Mehrmals klangen Vorschläge plausibel und waren trotzdem falsch, etwa eine Grenze, die nur lokal galt. Prüfen, bevor man übernimmt, ist dadurch wichtiger geworden, nicht unwichtiger. Dazu gehört auch, sensible Daten bewusst aus dem Chat herauszuhalten: Ein API-Key ist mir über eine Markierung im Editor hineingerutscht und musste sofort getauscht werden.

Die Zusammenarbeit über Pull Requests mit Review hat gut funktioniert, weil wir die Schnittstellen früh festgelegt hatten.

Anders machen würde ich die Planung: kürzer, mit weniger Detail im Voraus und dafür öfter abgeglichen. Barrierefreiheit und mobile Ansicht würde ich von Anfang an mittesten statt nachzurüsten.

### Christoph Hauser (Person B)

In diesem Semester habe ich viel über das Entwickeln von Webanwendungen gelernt. Die Inhalte des Kurses selbst waren auch Großteiles Neuigkeiten für mich. Dazu zählen auch die Programmiersprachen JavaScript, TypeScript. Mit beiden hatte ich zwar schon kurz zu tun. Aber intensiv hatte ich mit denen noch nicht gearbeitet. Ich komme nämlich aus der Entwicklung von Industriellen Steuerungen, wo wir die Programmiersprachen C und IEC 61131-3 verwenden.  
Sehr interessant war für mich war auch das gemeinsame Arbeiten im Team bei ESA 2 und ESA 3. In GitHub arbeiteten wir mit einem professionellen Workflow mit Entwicklungsbranches, Pull Requests und gegenseitigen Reviews. Weiteres verwendeten wir auch eine automatisierte Buildpipeline mit automatisierten Tests.  
Viel gelernt habe ich auch bei der KI-gestützten Softwareentwicklung. Die praxisnahen ESA-Projekte erlaubten mir mit der Verwendung von KI in der Softwareentwicklung zu experimentieren. Einerseits wurde mir dabei die Mächtigkeit dieser Tools zum aktuellen Zeitpunkt umso mehr bewusst andererseits wurden mir auch die neuen Schwierigkeiten aufgezeigt, welche mit solchen Tools entstehen. (beispielsweise das Review von KI-generierten Inhalten).  
Bezüglich Verbesserungen für ein zukünftiges Projekt: Ich würde in Zukunft Responsive Design und Barrierefreiheit schon früher ins Projekt mit einbinden, sodass nicht erst im nachhinein Verbesserungen am bestehenden Code gemacht werden müssen.

## Nutzungsrechte

© 2026 Peter Luckmann, Christoph Hauser. Alle Rechte vorbehalten. Das Repository ist zur Bewertung im Rahmen von SED502 öffentlich einsehbar. Eine Weiterverwendung ist nicht gestattet.

Deshalb gibt es bewusst **keine LICENSE-Datei**. Die Nutzungsbedingungen von GitHub erlauben anderen GitHub-Nutzer\*innen bei öffentlichen Repositories trotzdem, den Code auf GitHub anzusehen und zu forken. Mehr erlaubt das nicht.

**Fremder Code und fremde Daten:** Die App enthält Open-Source-Pakete unter MIT, ISC und BSD-3-Clause. Deren Lizenzen verlangen, dass Copyright-Vermerk und Lizenztext mitgeliefert werden. Das erledigt die Seite [`/lizenzen`](https://sed-502-esa-3-kohl.vercel.app/lizenzen) mit allen Lizenztexten, den Datenquellen samt Namensnennung und dem KI-Anbieter. Der Build erzeugt die Liste der Pakete aus `package-lock.json` (`scripts/lizenzen.ts`). Die CI schlägt fehl, wenn eine Abhängigkeit eine Lizenz außerhalb der Positivliste hat (MIT, ISC, BSD-2-Clause, BSD-3-Clause, Apache-2.0, 0BSD). So kommt keine Copyleft-Lizenz wie die GPL unbemerkt dazu, die für unseren Code eine freie Lizenz verlangen würde.
