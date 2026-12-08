import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import type { Drittsoftware } from '../src/typen/lizenzen.ts';
import {
  istLizenzErlaubt,
  laufzeitPakete,
  lizenzUebersicht,
  nichtErlaubtePakete,
  paketName,
  type Lockdatei,
} from '../src/utils/lizenzen.ts';

const PROJEKT = join(import.meta.dirname, '..');

const LOCK: Lockdatei = {
  packages: {
    '': { version: '0.0.0' },
    'node_modules/react': { version: '19.3.0', license: 'MIT' },
    'node_modules/@types/d3-array': { version: '3.2.2', license: 'MIT' },
    'node_modules/vite': { version: '8.3.5', license: 'MIT', dev: true },
    'node_modules/csstype': { version: '3.2.3', license: 'MIT', devOptional: true },
    'node_modules/clsx': { version: '2.1.1', license: 'MIT' },
    'node_modules/a/node_modules/b': { version: '1.0.0', license: 'GPL-3.0-only' },
    'node_modules/lokal': { license: 'MIT', link: true },
  },
};

test('Paketname aus dem Pfad im Lockfile, auch mit Scope und verschachtelt', () => {
  assert.equal(paketName('node_modules/react'), 'react');
  assert.equal(paketName('node_modules/@types/d3-array'), '@types/d3-array');
  assert.equal(paketName('node_modules/a/node_modules/@b/c'), '@b/c');
});

test('Laufzeit-Abhängigkeiten: ohne Projekt, dev, devOptional und Links, sortiert nach Name', () => {
  assert.deepEqual(
    laufzeitPakete(LOCK).map((paket) => paket.name),
    ['@types/d3-array', 'b', 'clsx', 'react'],
  );
  assert.equal(laufzeitPakete(LOCK).find((paket) => paket.name === 'b')?.pfad, 'node_modules/a/node_modules/b');
});

test('Positivliste: einzelne Lizenz, AND und OR', () => {
  assert.equal(istLizenzErlaubt('MIT'), true);
  assert.equal(istLizenzErlaubt('Apache-2.0'), true);
  assert.equal(istLizenzErlaubt('MIT AND ISC AND BSD-3-Clause'), true);
  assert.equal(istLizenzErlaubt('MIT OR GPL-3.0-only'), true);
  assert.equal(istLizenzErlaubt('MIT AND GPL-3.0-only'), false);
  assert.equal(istLizenzErlaubt('GPL-3.0-only'), false);
  assert.equal(istLizenzErlaubt('LGPL-2.1-or-later'), false);
});

test('Positivliste: was nicht sicher erkannt wird, gilt als nicht erlaubt', () => {
  assert.equal(istLizenzErlaubt(null), false);
  assert.equal(istLizenzErlaubt(''), false);
  assert.equal(istLizenzErlaubt('(MIT OR Apache-2.0)'), false);
  assert.equal(istLizenzErlaubt('Apache-2.0 WITH LLVM-exception'), false);
  assert.equal(istLizenzErlaubt('mit'), false);
});

test('nicht erlaubte Pakete und Übersicht je Lizenz', () => {
  const pakete = laufzeitPakete(LOCK);
  assert.deepEqual(nichtErlaubtePakete(pakete).map((paket) => paket.name), ['b']);
  assert.equal(lizenzUebersicht(pakete), 'MIT 3, GPL-3.0-only 1');
});

test('Lizenzbericht passt zum Lockfile: jede Laufzeit-Abhängigkeit genau einmal, alle Lizenzen erlaubt', () => {
  // Läuft ohne node_modules; die Lizenztexte selbst prüft npm run lizenzen:pruefen in der CI
  const lock = JSON.parse(readFileSync(join(PROJEKT, 'package-lock.json'), 'utf8')) as Lockdatei;
  const bericht = JSON.parse(readFileSync(join(PROJEKT, 'src', 'daten', 'lizenzen.json'), 'utf8')) as Drittsoftware[];
  assert.deepEqual(
    bericht.map(({ name, version, lizenz }) => `${name}@${version} ${lizenz}`),
    laufzeitPakete(lock).map(({ name, version, lizenz }) => `${name}@${version} ${lizenz}`),
    'src/daten/lizenzen.json ist veraltet: npm run lizenzen ausführen',
  );
  assert.equal(nichtErlaubtePakete(laufzeitPakete(lock)).length, 0);
  for (const paket of bericht) {
    assert.ok(paket.lizenztext, `${paket.name} hat keinen Lizenztext`);
  }
});
