import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

// Drei-Schichten-Modell aus ESA 1 (README, Abschnitt Architektur): prüft die Importe der Schichten in src/ und api/.
// Erfasst import … from, export … from, import '…' und dynamisches import('…'). hooks/ und context/ sind die Brücke
// und dürfen alle Schichten darunter importieren, deshalb gibt es für sie keine Regel.
const WURZEL = join(import.meta.dirname, '..');
const IMPORT_ZIEL = /(?:\bfrom\s*|\bimport\s*\(?\s*)['"]([^'"]+)['"]/g;

function dateienIn(ordner: string): string[] {
  return readdirSync(join(WURZEL, ordner))
    .filter((datei) => /\.tsx?$/.test(datei))
    .map((datei) => `${ordner}/${datei}`);
}

function importeIn(ordner: string): { datei: string; ziel: string }[] {
  return dateienIn(ordner).flatMap((datei) => {
    const text = readFileSync(join(WURZEL, datei), 'utf8');
    return [...text.matchAll(IMPORT_ZIEL)].map((treffer) => ({ datei, ziel: treffer[1] }));
  });
}

function verstoesse(ordner: string[], verboten: RegExp): string[] {
  return ordner.flatMap(importeIn).filter(({ ziel }) => verboten.test(ziel)).map(({ datei, ziel }) => `${datei} → ${ziel}`);
}

test('Darstellung (seiten, komponenten) greift nicht auf die Datenschicht zu', () => {
  assert.deepEqual(verstoesse(['src/seiten', 'src/komponenten'], /\/(daten|datenquellen)\//), []);
});

test('Darstellung (seiten, komponenten) lädt keine Daten selbst, sondern über Hooks', () => {
  const mitFetch = ['src/seiten', 'src/komponenten']
    .flatMap(dateienIn)
    .filter((datei) => /\bfetch\s*\(/.test(readFileSync(join(WURZEL, datei), 'utf8')));
  assert.deepEqual(mitFetch, []);
});

test('Logik (utils) ist reines TypeScript: kein React, keine Hooks, keine Komponenten, keine Datenschicht', () => {
  assert.deepEqual(verstoesse(['src/utils'], /^react|\/(hooks|komponenten|seiten|context|daten|datenquellen)\//), []);
});

test('Datenschicht (daten, datenquellen, api) kennt weder Darstellung noch Hooks', () => {
  assert.deepEqual(verstoesse(['src/daten', 'src/datenquellen', 'api'], /^react|\/(hooks|komponenten|seiten|context)\//), []);
});

test('die Prüfung erkennt alle Import-Formen', () => {
  const beispiel = `import a from '../daten/a';\n  import { b } from "../daten/b";\nexport * from '../daten/c';\nimport '../daten/d';\nconst e = import('../daten/e');`;
  const ziele = [...beispiel.matchAll(IMPORT_ZIEL)].map((t) => t[1]);
  assert.deepEqual(ziele, ['../daten/a', '../daten/b', '../daten/c', '../daten/d', '../daten/e']);
});
