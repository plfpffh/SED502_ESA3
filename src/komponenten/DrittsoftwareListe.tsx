/**
 * DrittsoftwareListe.tsx – Abschnitt „Drittsoftware“ der Seite /lizenzen
 *
 * Zeigt jedes Paket aus dem Lizenzbericht mit Version und Lizenz. Link zur Webseite und Lizenztext stehen
 * aufklappbar in <details>, damit die Liste übersichtlich bleibt.
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Peter Luckmann
 */

import type { Drittsoftware } from '../typen/lizenzen';

interface DrittsoftwareListeProps {
  pakete: Drittsoftware[];
}

export default function DrittsoftwareListe({ pakete }: DrittsoftwareListeProps): React.JSX.Element {
  return (
    <section>
      <h2>Drittsoftware</h2>
      <p>
        Die App enthält {pakete.length} Open-Source-Pakete. Ihre Lizenzen erlauben die Nutzung und verlangen, dass
        Copyright-Vermerk und Lizenztext mitgeliefert werden. Die Liste entsteht beim Build aus den installierten
        Paketen und umfasst alles, was im ausgelieferten Code steckt.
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
  );
}
