/**
 * lizenzen.ts – Lizenzbericht der Drittsoftware erzeugen und prüfen
 *
 *   node scripts/lizenzen.ts            schreibt src/daten/lizenzen.json (läuft auch bei npm run build)
 *   node scripts/lizenzen.ts --pruefen  ändert nichts, schlägt fehl, wenn die Datei nicht mehr zum Lockfile passt (CI)
 *
 * Beide Varianten schlagen fehl, wenn eine Laufzeit-Abhängigkeit eine Lizenz außerhalb der Positivliste hat.
 * Die MIT-, ISC- und BSD-Lizenzen verlangen, Copyright-Vermerk und Lizenztext mitzuliefern. Die Seite /lizenzen
 * zeigt dazu den Inhalt dieser Datei an. Bewusst ein eigenes Skript statt eines npm-Pakets: keine neue
 * Abhängigkeit, und dieselbe Logik (src/utils/lizenzen.ts) erzeugt den Bericht und prüft die Lizenzen.
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Peter Luckmann
 */

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Drittsoftware } from '../src/typen/lizenzen.ts';
import {
  ERLAUBTE_LIZENZEN,
  type LaufzeitPaket,
  type Lockdatei,
  laufzeitPakete,
  lizenzUebersicht,
  nichtErlaubtePakete,
} from '../src/utils/lizenzen.ts';

const PROJEKT = join(import.meta.dirname, '..');
const ZIEL = join(PROJEKT, 'src', 'daten', 'lizenzen.json');
const ZIEL_ANZEIGE = 'src/daten/lizenzen.json';

/** Inhalt aller LICENSE-/LICENCE-Dateien im Paketordner, mit einheitlichen Zeilenenden; null, wenn es keine gibt. */
function leseLizenztext(ordner: string): string | null {
  const dateien = readdirSync(ordner)
    .filter((datei) => /^licen[cs]e/i.test(datei))
    .sort();
  if (dateien.length === 0) return null;
  return dateien.map((datei) => readFileSync(join(ordner, datei), 'utf8').replace(/\r\n?/g, '\n').trim()).join('\n\n');
}

/** homepage aus der package.json des Pakets, null wenn keine angegeben ist. */
function leseWebseite(ordner: string): string | null {
  const paket: unknown = JSON.parse(readFileSync(join(ordner, 'package.json'), 'utf8'));
  const homepage = paket !== null && typeof paket === 'object' && 'homepage' in paket ? paket.homepage : undefined;
  return typeof homepage === 'string' ? homepage : null;
}

function bericht(pakete: LaufzeitPaket[]): Drittsoftware[] {
  return pakete.map((paket) => {
    const ordner = join(PROJEKT, paket.pfad);
    if (!existsSync(ordner)) {
      throw new Error(`${paket.pfad} fehlt. Zuerst npm ci bzw. npm install ausführen.`);
    }
    return {
      name: paket.name,
      version: paket.version,
      lizenz: paket.lizenz ?? '',
      lizenztext: leseLizenztext(ordner),
      webseite: leseWebseite(ordner),
    };
  });
}

function main(): void {
  const pruefen = process.argv.includes('--pruefen');
  const lock = JSON.parse(readFileSync(join(PROJEKT, 'package-lock.json'), 'utf8')) as Lockdatei;
  const pakete = laufzeitPakete(lock);

  console.log(`${pakete.length} Laufzeit-Abhängigkeiten: ${lizenzUebersicht(pakete)}`);

  const verboten = nichtErlaubtePakete(pakete);
  if (verboten.length > 0) {
    console.error(`Lizenz nicht auf der Positivliste (${ERLAUBTE_LIZENZEN.join(', ')}):`);
    for (const paket of verboten) console.error(`  ${paket.name}@${paket.version}: ${paket.lizenz ?? 'ohne Angabe'}`);
    process.exitCode = 1;
    return;
  }

  const inhalt = `${JSON.stringify(bericht(pakete), null, 2)}\n`;

  if (pruefen) {
    const bisher = existsSync(ZIEL) ? readFileSync(ZIEL, 'utf8') : '';
    if (bisher !== inhalt) {
      console.error(`${ZIEL_ANZEIGE} passt nicht zu package-lock.json. Mit npm run lizenzen neu erzeugen und committen.`);
      process.exitCode = 1;
      return;
    }
    console.log(`${ZIEL_ANZEIGE} ist aktuell, alle Lizenzen sind erlaubt.`);
    return;
  }

  writeFileSync(ZIEL, inhalt);
  console.log(`${ZIEL_ANZEIGE} geschrieben.`);
}

main();
