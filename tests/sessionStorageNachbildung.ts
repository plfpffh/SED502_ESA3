/**
 * Nachgebildeter sessionStorage für Tests: vorhanden, fehlt (ältere Umgebungen) oder gesperrt (SecurityError).
 * Node bringt ab Version 25 einen eigenen sessionStorage mit; er wird für den Test ersetzt und danach wiederhergestellt.
 */
export function sessionStorageNachbilden(
  t: { after: (fn: () => void) => void },
  zustand: 'vorhanden' | 'fehlt' | 'gesperrt' = 'vorhanden',
): Map<string, string> {
  const daten = new Map<string, string>();
  const vorher = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage');
  const speicher = {
    getItem: (schluessel: string) => daten.get(schluessel) ?? null,
    setItem: (schluessel: string, wert: string) => { daten.set(schluessel, wert); },
    removeItem: (schluessel: string) => { daten.delete(schluessel); },
  };
  Object.defineProperty(globalThis, 'sessionStorage', {
    configurable: true,
    get: () => {
      if (zustand === 'gesperrt') throw new DOMException('Zugriff verweigert', 'SecurityError');
      return zustand === 'fehlt' ? undefined : speicher;
    },
  });
  t.after(() => {
    if (vorher) Object.defineProperty(globalThis, 'sessionStorage', vorher);
    else delete (globalThis as { sessionStorage?: unknown }).sessionStorage;
  });
  return daten;
}
