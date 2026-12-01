import assert from 'node:assert/strict';
import { test } from 'node:test';
import { leseZugangscode, loescheZugangscode, speichereZugangscode } from '../src/utils/zugangscode.ts';
import { sessionStorageNachbilden } from './sessionStorageNachbildung.ts';

test('Zugangscode speichern, lesen und löschen (nur sessionStorage)', (t) => {
  const daten = sessionStorageNachbilden(t);
  assert.equal(leseZugangscode(), null);
  speichereZugangscode('  abc-123  ');
  assert.equal(leseZugangscode(), 'abc-123');
  assert.equal(daten.size, 1);
  loescheZugangscode();
  assert.equal(leseZugangscode(), null);
});

test('sessionStorage fehlt: kein Absturz, kein Code', (t) => {
  sessionStorageNachbilden(t, 'fehlt');
  speichereZugangscode('abc');
  assert.equal(leseZugangscode(), null);
  loescheZugangscode();
});

test('sessionStorage gesperrt (SecurityError): kein Absturz, kein Code', (t) => {
  sessionStorageNachbilden(t, 'gesperrt');
  speichereZugangscode('abc');
  assert.equal(leseZugangscode(), null);
  loescheZugangscode();
});
