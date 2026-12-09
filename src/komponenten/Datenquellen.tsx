/**
 * Datenquellen.tsx – Abschnitt „Datenquellen“ der Seite /lizenzen
 *
 * Namensnennung und Lizenz je Quelle: Open-Meteo mit ERA5, Hydrographischer Dienst Oberösterreich, Hydris Salzburg
 * und die Wikipedia-Artikel der Stammdaten. Die Texte stammen aus der Recherche in doc/datenlizenzen.md
 * (Stand 24.11.2026). Bei den Landesdiensten bleiben die belegte Herkunft der Live-Werte und die Lizenz getrennt,
 * wie dort empfohlen.
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Peter Luckmann
 */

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

export default function Datenquellen(): React.JSX.Element {
  return (
    <section>
      <h2>Datenquellen</h2>

      <h3>Wetter- und Klimadaten</h3>
      <p>
        Wetter- und Klimadaten von <a href="https://open-meteo.com/">Open-Meteo.com</a> unter{' '}
        <a href={CC_BY}>CC BY 4.0</a>. Die App wählt Tageswerte aus und berechnet daraus Kälteserien, Frosttage und
        historische Kennzahlen.
      </p>
      <p>
        Erstellt mit Informationen des Copernicus Climate Change Service (2026). Quelle der historischen
        Lufttemperaturen ist{' '}
        <a href="https://doi.org/10.24381/cds.adbb2d47">ERA5 hourly data on single levels from 1940 to present</a>,
        bezogen über Open-Meteo, unter <a href={CC_BY}>CC BY 4.0</a>. Weder die Europäische Kommission noch ECMWF sind
        für die Nutzung dieser Copernicus-Informationen oder Daten verantwortlich.
      </p>

      <h3>Wassertemperaturen Oberösterreich</h3>
      <p>
        Wassertemperaturen vom <a href="https://hydro.ooe.gv.at/">Hydrographischen Dienst Oberösterreich</a>. Auswahl
        der Messstellen und Mittelwerte durch das Studienprojekt.
      </p>
      <p>
        Das Land Oberösterreich veröffentlicht die Wassertemperaturen als Open Data unter <a href={CC_BY}>CC BY 4.0</a>{' '}
        (Datenquelle: Land Oberösterreich – <a href="https://data.ooe.gv.at">data.ooe.gv.at</a>). Die App liest die
        aktuellen Werte aus dem Hydro-Portal. Für diesen Abruf ist keine eigene Lizenz ausgewiesen.
      </p>

      <h3>Wassertemperaturen Salzburg</h3>
      <p>
        Wassertemperaturen über <a href="https://www.salzburg.gv.at/wasser/hydro/">Hydris Salzburg</a>, Hydrographischer
        Dienst des Landes Salzburg und Betreiber der jeweiligen Messstelle.
      </p>
      <p>Für den Abruf der aktuellen Werte ist keine offene Lizenz ausgewiesen.</p>

      <h3>Stammdaten der Seen</h3>
      <p>
        Die Angaben zu Fläche, maximaler Tiefe und Seehöhe beruhen auf den verlinkten Artikeln der deutschsprachigen
        Wikipedia, abgerufen am 25.09.2026.
      </p>
      <ul className="lizenzen__artikel">
        {WIKIPEDIA_ARTIKEL.map(({ see, url }) => (
          <li key={see}>
            <a href={url}>{see}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
