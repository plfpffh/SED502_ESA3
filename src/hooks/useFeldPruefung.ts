/**
 * useFeldPruefung.ts – merkt sich, welche Formularfelder schon geprüft werden dürfen
 *
 * Ein Fehler erscheint erst, wenn das Feld verlassen wurde (feldVerlassen) oder beim Absenden alle Felder
 * markiert werden (alleMarkieren). So wird niemand schon beim ersten Tippen auf Fehler hingewiesen.
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Christoph Hauser, Peter Luckmann
 */

import { useState } from 'react';

export function useFeldPruefung<Feld extends string>(): {
  geprueft: Partial<Record<Feld, boolean>>;
  feldVerlassen: (feld: Feld) => void;
  alleMarkieren: (felder: readonly Feld[]) => void;
} {
  const [geprueft, setGeprueft] = useState<Partial<Record<Feld, boolean>>>({});

  const feldVerlassen = (feld: Feld): void => {
    setGeprueft((bisher) => ({ ...bisher, [feld]: true }));
  };

  const alleMarkieren = (felder: readonly Feld[]): void => {
    setGeprueft(Object.fromEntries(felder.map((feld) => [feld, true])) as Partial<Record<Feld, boolean>>);
  };

  return { geprueft, feldVerlassen, alleMarkieren };
}
