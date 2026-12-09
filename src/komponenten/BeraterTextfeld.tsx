/**
 * BeraterTextfeld.tsx – optionales Textfeld des KI-Beraters mit Hinweis und Fehlermeldung
 *
 * Hinweis und Fehler sind per aria-describedby mit dem Feld verknüpft, aria-invalid markiert ein fehlerhaftes Feld.
 * Der Fehlertext steht in einer aria-live-Region, damit Screenreader ihn ansagen, sobald er erscheint.
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Christoph Hauser, Peter Luckmann
 */

interface BeraterTextfeldProps {
  id: string;
  name: string;
  label: string;
  hinweis: string;
  hinweisId: string;
  fehlerId: string;
  fehler: string | undefined;
  wert: string;
  mehrzeilig?: boolean;
  onAendern: (wert: string) => void;
  onVerlassen: () => void;
}

export default function BeraterTextfeld({
  id, name, label, hinweis, hinweisId, fehlerId, fehler, wert, mehrzeilig = false, onAendern, onVerlassen,
}: BeraterTextfeldProps): React.JSX.Element {
  const feldAttribute = {
    id,
    name,
    value: wert,
    'aria-invalid': Boolean(fehler),
    'aria-describedby': fehler ? `${hinweisId} ${fehlerId}` : hinweisId,
    onBlur: onVerlassen,
  };

  return (
    <div>
      <label htmlFor={id}>{label}
        {mehrzeilig ? (
          <textarea {...feldAttribute} rows={3} onChange={(event) => onAendern(event.target.value)} />
        ) : (
          <input {...feldAttribute} type="text" autoComplete="off" onChange={(event) => onAendern(event.target.value)} />
        )}
      </label>
      <p id={hinweisId} className="berater__hinweis">{hinweis}</p>
      <p id={fehlerId} className="berater__feldfehler" aria-live="polite">{fehler}</p>
    </div>
  );
}
