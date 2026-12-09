/**
 * BeraterTagAuswahl.tsx – Pflichtfeld Ausflugstag des KI-Beraters
 *
 * Zur Auswahl stehen die Tage der Wetterprognose. Liegt der gespeicherte Tag nicht mehr darin, ist „Bitte auswählen“
 * gesetzt. Der Fehler ist per aria-describedby mit dem Feld verknüpft und wird über aria-live angesagt.
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Christoph Hauser, Peter Luckmann
 */

import { formatierePrognosetag } from '../utils/format';

interface BeraterTagAuswahlProps {
  tage: string[];
  wert: string;
  fehler: string | undefined;
  onAendern: (tag: string) => void;
  onVerlassen: () => void;
}

export default function BeraterTagAuswahl({ tage, wert, fehler, onAendern, onVerlassen }: BeraterTagAuswahlProps): React.JSX.Element {
  return (
    <div>
      <label htmlFor="berater-tag">
        <span>Ausflugstag <span aria-hidden="true">*</span><span className="unsichtbar"> (Pflichtfeld)</span></span>
        <select
          id="berater-tag"
          name="datum"
          value={tage.includes(wert) ? wert : ''}
          required
          aria-required="true"
          aria-invalid={Boolean(fehler)}
          aria-describedby={fehler ? 'berater-tag-fehler' : undefined}
          onChange={(event) => onAendern(event.target.value)}
          onBlur={onVerlassen}
        >
          <option value="" disabled>Bitte auswählen</option>
          {tage.map((tag) => <option key={tag} value={tag}>{formatierePrognosetag(tag)}</option>)}
        </select>
      </label>
      <p id="berater-tag-fehler" className="berater__feldfehler" aria-live="polite">{fehler}</p>
    </div>
  );
}
