/**
 * lizenzen.ts – Laufzeit-Abhängigkeiten aus package-lock.json und Prüfung ihrer Lizenzen
 *
 * Reine Logik ohne Dateizugriff, verwendet von scripts/lizenzen.ts (Lizenzbericht und Prüfung in der CI).
 * Laufzeit-Abhängigkeit heißt hier: Eintrag im Lockfile ohne dev: true und ohne devOptional: true. Das ist dieselbe
 * Menge, die npm mit --omit=dev betrachtet (npm audit, npm sbom). devOptional sind z.B. @types/react und csstype:
 * Entwicklungsabhängigkeiten, die zugleich optionale Peer-Abhängigkeit eines Laufzeit-Pakets sind. Sie liefern nur
 * Typen und landen nicht im Bundle.
 *
 * Positivliste (Planung, Konzept Lizenzen und Nutzungsrechte): nur freizügige Lizenzen ohne Copyleft. Unser eigener
 * Code steht unter keiner freien Lizenz, deshalb darf nicht unbemerkt z.B. eine GPL-Abhängigkeit dazukommen.
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 3: Seen im Klimawandel
 * @author   Peter Luckmann
 */

export const ERLAUBTE_LIZENZEN: readonly string[] = ['MIT', 'ISC', 'BSD-2-Clause', 'BSD-3-Clause', 'Apache-2.0', '0BSD'];

/** Der Teil eines Eintrags unter "packages" in package-lock.json (lockfileVersion 3), den wir brauchen. */
export interface LockEintrag {
  version?: string;
  license?: string;
  dev?: boolean;
  devOptional?: boolean;
  link?: boolean;
}

export interface Lockdatei {
  packages: Record<string, LockEintrag>;
}

export interface LaufzeitPaket {
  pfad: string; // Ordner relativ zum Projekt, z.B. 'node_modules/@types/d3-array'
  name: string;
  version: string;
  lizenz: string | null;
}

/** Paketname aus dem Pfad im Lockfile, auch bei verschachtelten Paketen: '…/node_modules/a/node_modules/@b/c' → '@b/c'. */
export function paketName(pfad: string): string {
  return pfad.slice(pfad.lastIndexOf('node_modules/') + 'node_modules/'.length);
}

/** Alle Laufzeit-Abhängigkeiten, sortiert nach Name und Version. Das Projekt selbst ('') und Links zählen nicht. */
export function laufzeitPakete(lock: Lockdatei): LaufzeitPaket[] {
  return Object.entries(lock.packages)
    .filter(
      ([pfad, eintrag]) =>
        pfad.startsWith('node_modules/') && !eintrag.dev && !eintrag.devOptional && !eintrag.link,
    )
    .map(([pfad, eintrag]) => ({
      pfad,
      name: paketName(pfad),
      version: eintrag.version ?? '',
      lizenz: eintrag.license ?? null,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'en') || a.version.localeCompare(b.version, 'en'));
}

/**
 * true, wenn der SPDX-Ausdruck nur Lizenzen der Positivliste verlangt.
 * Unterstützt 'A', 'A AND B' und 'A OR B' (AND bindet stärker). Alles andere (Klammern, WITH-Ausnahmen, fehlende
 * Angabe) gilt als nicht erlaubt und muss von Hand geprüft werden.
 */
export function istLizenzErlaubt(ausdruck: string | null): boolean {
  const text = ausdruck?.trim();
  if (!text || /[()]/.test(text)) return false;
  return text
    .split(/\s+OR\s+/)
    .some((alternative) => alternative.split(/\s+AND\s+/).every((lizenz) => ERLAUBTE_LIZENZEN.includes(lizenz)));
}

/** Laufzeit-Abhängigkeiten, deren Lizenz nicht auf der Positivliste steht. */
export function nichtErlaubtePakete(pakete: LaufzeitPaket[]): LaufzeitPaket[] {
  return pakete.filter((paket) => !istLizenzErlaubt(paket.lizenz));
}

/** Anzahl der Pakete je Lizenz, häufigste zuerst, z.B. 'MIT 35, ISC 11, BSD-3-Clause 1'. */
export function lizenzUebersicht(pakete: LaufzeitPaket[]): string {
  const anzahl = new Map<string, number>();
  for (const { lizenz } of pakete) {
    const name = lizenz ?? 'ohne Angabe';
    anzahl.set(name, (anzahl.get(name) ?? 0) + 1);
  }
  return [...anzahl].sort((a, b) => b[1] - a[1]).map(([name, zahl]) => `${name} ${zahl}`).join(', ');
}
