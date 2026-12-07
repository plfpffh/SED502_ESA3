/**
 * lizenzen.ts – Eintrag im Lizenzbericht der Drittsoftware (Seite /lizenzen)
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Peter Luckmann
 */

/** Ein npm-Paket, das die App zur Laufzeit verwendet, mit den Angaben, die seine Lizenz zu nennen verlangt. */
export interface Drittsoftware {
  name: string;
  version: string;
  lizenz: string; // SPDX-Ausdruck aus package-lock.json, z.B. 'MIT' oder 'MIT AND ISC AND BSD-3-Clause'
  lizenztext: string | null; // Inhalt der LICENSE-Datei des Pakets, null wenn das Paket keine mitliefert
  webseite: string | null; // homepage aus der package.json des Pakets
}
