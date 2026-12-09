/**
 * BeraterFormular.tsx – kontrolliertes Formular des KI-Beraters (Kompendium Modul 04, Abschnitt 6)
 *
 * Der Wunsch liegt als State in der Seite, das Formular zeigt ihn an und meldet Änderungen über onAendern.
 * Wann ein Fehler sichtbar wird, regelt useFeldPruefung. Die Felder selbst sind
 * BeraterTagAuswahl (Ausflugstag) und BeraterTextfeld (Wohnort, Zusatzangaben).
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 2: Seen im Klimawandel
 * @author   Christoph Hauser
 */

import type { FormEvent } from 'react';
import { flushSync } from 'react-dom';
import BeraterTagAuswahl from './BeraterTagAuswahl';
import BeraterTextfeld from './BeraterTextfeld';
import { useFeldPruefung } from '../hooks/useFeldPruefung';
import { BERATER_EINGABEFELDER, pruefeBeraterEingaben, type BeraterEingabefeld, type BeraterWunsch } from '../utils/kiBerater';
import { prognoseTage } from '../utils/prognose';

interface BeraterFormularProps {
  wunsch: BeraterWunsch;
  isGesperrt: boolean; // während die KI antwortet
  kannAbsenden: boolean;
  hinweise: string[];
  fehler: string | null;
  onAendern: (wunsch: BeraterWunsch) => void;
  onAbsenden: () => void;
}

export default function BeraterFormular({
  wunsch, isGesperrt, kannAbsenden, hinweise, fehler, onAendern, onAbsenden,
}: BeraterFormularProps): React.JSX.Element {
  const { geprueft, feldVerlassen, alleMarkieren } = useFeldPruefung<BeraterEingabefeld>();
  const tage = prognoseTage();
  const eingabefehler = pruefeBeraterEingaben(wunsch, tage);
  const datumFehler = geprueft.datum ? eingabefehler.datum : undefined;
  const wohnortFehler = geprueft.wohnort ? eingabefehler.wohnort : undefined;
  const zusatzFehler = geprueft.zusaetzlicheAngaben ? eingabefehler.zusaetzlicheAngaben : undefined;

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const fehlerBeimAbsenden = pruefeBeraterEingaben(wunsch, prognoseTage());
    const erstesFeld = BERATER_EINGABEFELDER.find((feld) => fehlerBeimAbsenden[feld]);
    if (erstesFeld) {
      const feld = event.currentTarget.elements.namedItem(erstesFeld);
      // Erst fokussieren, wenn der Fehler am Feld angezeigt und für Screenreader verknüpft ist.
      flushSync(() => {
        alleMarkieren(BERATER_EINGABEFELDER);
      });
      if (feld instanceof HTMLElement) feld.focus();
      return;
    }
    if (kannAbsenden && !isGesperrt) onAbsenden();
  };

  return (
    <form className="berater-form" noValidate onSubmit={handleSubmit}>
      <fieldset disabled={isGesperrt}>
        <legend>Dein Ausflug</legend>
        <fieldset className="berater__aktivitaet">
          <legend>Aktivität</legend>
          <label><input type="radio" name="aktivitaet" checked={wunsch.aktivitaet === 'baden'} onChange={() => onAendern({ ...wunsch, aktivitaet: 'baden' })} /> Baden</label>
          <label><input type="radio" name="aktivitaet" checked={wunsch.aktivitaet === 'eissport'} onChange={() => onAendern({ ...wunsch, aktivitaet: 'eissport' })} /> Eissport</label>
        </fieldset>
        <div className="berater-form__raster">
          <BeraterTagAuswahl
            tage={tage} wert={wunsch.datum} fehler={datumFehler}
            onAendern={(datum) => onAendern({ ...wunsch, datum })} onVerlassen={() => feldVerlassen('datum')}
          />
          <label htmlFor="berater-region">Region
            <select id="berater-region" value={wunsch.bundesland} onChange={(event) => onAendern({ ...wunsch, bundesland: event.target.value as BeraterWunsch['bundesland'] })}>
              <option value="alle">Salzburg und Oberösterreich</option>
              <option value="Salzburg">Salzburg</option>
              <option value="Oberösterreich">Oberösterreich</option>
            </select>
          </label>
        </div>
        <BeraterTextfeld
          id="berater-wohnort" name="wohnort" label="Wohnort (optional, nur Ortsname)"
          hinweis="Der Wohnort dient nur als Kontext. Es werden keine Entfernungen und Fahrzeiten ermittelt."
          hinweisId="wohnort-hinweis" fehlerId="wohnort-fehler" fehler={wohnortFehler} wert={wunsch.wohnort}
          onAendern={(wohnort) => onAendern({ ...wunsch, wohnort })} onVerlassen={() => feldVerlassen('wohnort')}
        />
        <BeraterTextfeld
          id="berater-zusatz" name="zusaetzlicheAngaben" label="Zusätzliche Angaben:" mehrzeilig
          hinweis="Optional (max. 500 Zeichen)"
          hinweisId="zusatz-hinweis" fehlerId="zusatz-fehler" fehler={zusatzFehler} wert={wunsch.zusaetzlicheAngaben}
          onAendern={(zusaetzlicheAngaben) => onAendern({ ...wunsch, zusaetzlicheAngaben })}
          onVerlassen={() => feldVerlassen('zusaetzlicheAngaben')}
        />
        <p className="berater__hinweis">Bitte keine persönlichen Daten eingeben.</p>
        {fehler && <p role="alert">{fehler}</p>}
        {hinweise.map((hinweis) => <p key={hinweis}>{hinweis}</p>)}
        <button
          type="submit"
          disabled={!kannAbsenden}
          // Wenn die Maustaste gedrückt ist soll der Fokus gehalten werden. Sonst kann eine Fehlermeldung den Button vor dem Klicken verschieben.
          onMouseDown={(event) => event.preventDefault()}
        >
          Empfehlung anfordern
        </button>
      </fieldset>
    </form>
  );
}
