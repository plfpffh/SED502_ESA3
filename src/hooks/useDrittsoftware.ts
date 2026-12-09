/**
 * useDrittsoftware.ts – Zugriff der Seite /lizenzen auf den Lizenzbericht
 *
 * Drei-Schichten-Modell wie bei useStammdaten: Die Seite importiert nichts aus der Datenschicht. Der Lizenzbericht
 * src/daten/lizenzen.json wird von scripts/lizenzen.ts aus package-lock.json und node_modules erzeugt.
 * Die Zuweisung an Drittsoftware[] lässt TypeScript prüfen, dass die JSON-Datei zum Typ passt. Wie useStammdaten
 * braucht der Hook keinen React-State, weil sich die Daten zur Laufzeit nicht ändern. Er ist trotzdem ein Hook, damit
 * die Darstellung nur über hooks/ an die Datenschicht kommt.
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Peter Luckmann
 */

import lizenzbericht from '../daten/lizenzen.json';
import type { Drittsoftware } from '../typen/lizenzen';

const drittsoftware: Drittsoftware[] = lizenzbericht;

/** Alle Laufzeit-Abhängigkeiten mit Version, Lizenz und Lizenztext, sortiert nach Name. */
export function useDrittsoftware(): Drittsoftware[] {
  return drittsoftware;
}
