/**
 * ai.ts – Nachrichten im Verlauf eines KI-Chats (Kompendium Modul 05)
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 2: Seen im Klimawandel
 * @author   Christoph Hauser
 */

export type Rolle = 'system' | 'user' | 'assistant';

/** Nachricht im lokalen Verlauf. An die LLM-API gehen nur role und content. */
export interface Nachricht {
  id: string; // stabiler React-Listenkey
  role: Rolle;
  content: string;
}

/**
 * Kennung, mit der /api/ki eine Anfrage wegen Tageslimit oder Zugangscode ablehnt (ESA 3, api/_kontingent.ts).
 * Einzige Definition: Server und Browser verwenden denselben Typ.
 */
export type KiKennung = 'KONTINGENT_AUFGEBRAUCHT' | 'CODE_UNGUELTIG' | 'NUR_MIT_ZUGANGSCODE';
