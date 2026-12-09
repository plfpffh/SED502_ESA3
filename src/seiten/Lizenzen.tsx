/**
 * Lizenzen.tsx – Seite „Lizenzen und Datenquellen“
 *
 * Aufbau wie in der README, Abschnitt Nutzungsrechte: Nutzungsrechte am eigenen Code, Drittsoftware aus dem
 * Lizenzbericht (DrittsoftwareListe), Datenquellen mit Namensnennung (Datenquellen) und KI-Anbieter.
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Peter Luckmann
 */

import { Link } from 'react-router';
import Datenquellen from '../komponenten/Datenquellen';
import DrittsoftwareListe from '../komponenten/DrittsoftwareListe';
import { useDrittsoftware } from '../hooks/useDrittsoftware';
import { useSeitentitel } from '../hooks/useSeitentitel';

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

      <DrittsoftwareListe pakete={pakete} />
      <Datenquellen />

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
