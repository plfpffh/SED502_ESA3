/**
 * zugangscode.ts – Zugangscode für die KI im sessionStorage des Browsers
 *
 * Das Freischalt-Formular (KiFreischaltung, Person B) speichert den Code, aiStream schickt ihn im Header
 * X-KI-Zugangscode mit. Gespeichert wird nur im sessionStorage: Er wird beim Schließen des Tabs gelöscht, nie im
 * localStorage und nie in der URL (Planung, Konzept KI-Kontingent). Ist der Speicher gesperrt (z.B. privater Modus
 * mit strengen Einstellungen), funktioniert die App trotzdem, der Code muss dann bei jeder Anfrage neu eingegeben werden.
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Peter Luckmann
 */

const SCHLUESSEL = 'seen-im-klimawandel:ki-zugangscode';

/** sessionStorage, oder null, wenn es ihn nicht gibt (Tests in Node) oder der Zugriff gesperrt ist. */
function speicher(): Storage | null {
  try {
    return typeof sessionStorage === 'undefined' ? null : sessionStorage;
  } catch {
    return null; // der Zugriff selbst kann eine SecurityError werfen
  }
}

/** Gespeicherter Code, null wenn keiner gespeichert ist. */
export function leseZugangscode(): string | null {
  try {
    return speicher()?.getItem(SCHLUESSEL) || null;
  } catch {
    return null;
  }
}

/** Speichert den Code für diesen Tab (Leerzeichen am Rand werden entfernt). */
export function speichereZugangscode(code: string): void {
  try {
    speicher()?.setItem(SCHLUESSEL, code.trim());
  } catch {
    // Speicher voll oder gesperrt: dann gilt der Code nur für die aktuelle Anfrage nicht weiter
  }
}

/** Entfernt den Code, z.B. wenn der Server ihn als ungültig ablehnt. */
export function loescheZugangscode(): void {
  try {
    speicher()?.removeItem(SCHLUESSEL);
  } catch {
    // gesperrter Speicher: es ist ohnehin nichts gespeichert
  }
}
