/**
 * Lizenzen.tsx – Seite „Lizenzen und Datenquellen“
 *
 * Aufbau nach dem Konzept „Lizenzen und Nutzungsrechte“ der Planung: Nutzungsrechte am eigenen Code, Drittsoftware
 * aus dem Lizenzbericht, Datenquellen mit Namensnennung und KI-Anbieter. Die Texte zu den Datenquellen stammen aus
 * der Recherche in doc/datenlizenzen.md (Stand 24.11.2026). Bei den Landesdiensten bleiben die belegte Herkunft der
 * Live-Werte und die Lizenz getrennt, wie dort empfohlen.
 * Die Lizenztexte der Pakete stehen aufklappbar in <details>, damit die Liste übersichtlich bleibt.
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Peter Luckmann
 */

import { Link } from 'react-router';
import { useDrittsoftware } from '../hooks/useDrittsoftware';
import { useSeitentitel } from '../hooks/useSeitentitel';

const CC_BY = 'https://creativecommons.org/licenses/by/4.0/deed.de';

const WIKIPEDIA_ARTIKEL: { see: string; url: string }[] = [
  { see: 'Attersee', url: 'https://de.wikipedia.org/wiki/Attersee_(See)' },
  { see: 'Traunsee', url: 'https://de.wikipedia.org/wiki/Traunsee' },
  { see: 'Mondsee', url: 'https://de.wikipedia.org/wiki/Mondsee_(See)' },
  { see: 'Wolfgangsee', url: 'https://de.wikipedia.org/wiki/Wolfgangsee' },
  { see: 'Hallstätter See', url: 'https://de.wikipedia.org/wiki/Hallst%C3%A4tter_See' },
  { see: 'Wallersee', url: 'https://de.wikipedia.org/wiki/Wallersee' },
  { see: 'Obertrumer See', url: 'https://de.wikipedia.org/wiki/Obertrumer_See' },
  { see: 'Zeller See', url: 'https://de.wikipedia.org/wiki/Zeller_See_(Salzburg)' },
  { see: 'Mattsee', url: 'https://de.wikipedia.org/wiki/Mattsee_(See)' },
  { see: 'Irrsee', url: 'https://de.wikipedia.org/wiki/Irrsee' },
  { see: 'Fuschlsee', url: 'https://de.wikipedia.org/wiki/Fuschlsee' },
  { see: 'Grabensee', url: 'https://de.wikipedia.org/wiki/Grabensee_(%C3%96sterreich)' },
  { see: 'Almsee', url: 'https://de.wikipedia.org/wiki/Almsee' },
  { see: 'Holzöstersee', url: 'https://de.wikipedia.org/wiki/Holz%C3%B6stersee' },
];

export default function Lizenzen(): React.JSX.Element {
  useSeitentitel('Lizenzen');
  const pakete = useDrittsoftware();

  return (
    <div className="lizenzen">
      <h1>Lizenzen und Datenquellen</h1>

      <section>
        <h2>Nutzungsrechte</h2>
        <p>© 2026 Peter Luckmann, Christoph Hauser. Alle Rechte vorbehalten.</p>
        <p>
          Das Repository ist zur Bewertung im Rahmen von SED502 öffentlich einsehbar. Eine Weiterverwendung ist
          nicht gestattet.
        </p>
      </section>

      <section>
        <h2>Drittsoftware</h2>
        <p>
          Die App enthält {pakete.length} Open-Source-Pakete. Ihre Lizenzen erlauben die Nutzung und verlangen,
          dass Copyright-Vermerk und Lizenztext mitgeliefert werden. Die Liste entsteht beim Build aus den
          installierten Paketen und umfasst alles, was im ausgelieferten Code steckt.
        </p>
        <ul className="lizenzen__pakete">
          {pakete.map((paket) => (
            <li key={`${paket.name}@${paket.version}`}>
              <details>
                <summary>
                  {paket.name} {paket.version} <span className="lizenzen__lizenz">({paket.lizenz})</span>
                </summary>
                {paket.webseite && (
                  <p>
                    <a href={paket.webseite}>Webseite von {paket.name}</a>
                  </p>
                )}
                {paket.lizenztext ? (
                  <pre className="lizenzen__text">{paket.lizenztext}</pre>
                ) : (
                  <p>Das Paket enthält keinen eigenen Lizenztext.</p>
                )}
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Datenquellen</h2>

        <h3>Wetter- und Klimadaten</h3>
        <p>
          Wetter- und Klimadaten von <a href="https://open-meteo.com/">Open-Meteo.com</a> unter{' '}
          <a href={CC_BY}>CC BY 4.0</a>. Die App wählt Tageswerte aus und berechnet daraus Kälteserien, Frosttage
          und historische Kennzahlen.
        </p>
        <p>
          Erstellt mit Informationen des Copernicus Climate Change Service (2026). Quelle der historischen
          Lufttemperaturen ist{' '}
          <a href="https://doi.org/10.24381/cds.adbb2d47">ERA5 hourly data on single levels from 1940 to present</a>,
          bezogen über Open-Meteo, unter <a href={CC_BY}>CC BY 4.0</a>. Weder die Europäische Kommission noch ECMWF
          sind für die Nutzung dieser Copernicus-Informationen oder Daten verantwortlich.
        </p>

        <h3>Wassertemperaturen Oberösterreich</h3>
        <p>
          Wassertemperaturen vom <a href="https://hydro.ooe.gv.at/">Hydrographischen Dienst Oberösterreich</a>.
          Auswahl der Messstellen und Mittelwerte durch das Studienprojekt.
        </p>
        <p>
          Das Land Oberösterreich veröffentlicht die Wassertemperaturen als Open Data unter{' '}
          <a href={CC_BY}>CC BY 4.0</a> (Datenquelle: Land Oberösterreich –{' '}
          <a href="https://data.ooe.gv.at">data.ooe.gv.at</a>). Die App liest die aktuellen Werte aus dem
          Hydro-Portal. Für diesen Abruf ist keine eigene Lizenz ausgewiesen.
        </p>

        <h3>Wassertemperaturen Salzburg</h3>
        <p>
          Wassertemperaturen über <a href="https://www.salzburg.gv.at/wasser/hydro/">Hydris Salzburg</a>,
          Hydrographischer Dienst des Landes Salzburg und Betreiber der jeweiligen Messstelle.
        </p>
        <p>Für den Abruf der aktuellen Werte ist keine offene Lizenz ausgewiesen.</p>

        <h3>Stammdaten der Seen</h3>
        <p>
          Die Angaben zu Fläche, maximaler Tiefe und Seehöhe beruhen auf den verlinkten Artikeln der
          deutschsprachigen Wikipedia, abgerufen am 25.09.2026.
        </p>
        <ul className="lizenzen__artikel">
          {WIKIPEDIA_ARTIKEL.map(({ see, url }) => (
            <li key={see}>
              <a href={url}>{see}</a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>KI-Anbieter</h2>
        <p>
          Die Empfehlungen im KI-Berater und die KI-Einschätzungen auf den Seeseiten erzeugt Google Gemini über die
          Gemini API. Wir nutzen das kostenlose Kontingent. Dafür gelten die{' '}
          <a href="https://aistudio.google.com/docs/terms">Zusatzbedingungen der Gemini API</a>. Die Texte entstehen
          automatisch und können Fehler enthalten.
        </p>
        <p>
          Welche Daten dabei an Google gehen, steht in der <Link to="/datenschutz">Datenschutzerklärung</Link>.
        </p>
      </section>
    </div>
  );
}
