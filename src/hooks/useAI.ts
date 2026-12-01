/**
 * useAI.ts – Verlauf, Streaming-Zustand und Fehler eines KI-Chats (Kompendium Modul 05, Abschnitt 4.1)
 *
 * Wie im Kompendium, mit drei Ergänzungen (README: Einsatz von AI-Tools, In der App):
 *  - abbrechen() beendet eine laufende Antwort (AbortController), der bisher empfangene Text bleibt stehen
 *  - jede Nachricht hat eine stabile id als React-Listenkey
 *  - Fehler werden mit beschreibeKiFehler() in verständliche Meldungen übersetzt
 *  - ESA 3: fehlerKennung meldet, ob /api/ki wegen Tageslimit oder Zugangscode abgelehnt hat
 * Verwendet in SeeDetail und in useBeraterAnfrage (KI-Berater), beides von Christoph Hauser (Person B).
 *
 * @project  FERNFH SED502 Frontend Development WS 2026/27 ESA 2: Seen im Klimawandel
 * @author   Peter Luckmann
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import type { KiKennung, Nachricht } from '../typen/ai';
import type { UseAI } from '../typen/schnittstellen';
import { baueVerlauf, beschreibeKiFehler, chatStream, KiAblehnung } from '../utils/aiStream';

export const useAI: UseAI = (optionen = {}) => {
  const { systemPrompt, maxNachrichten = 20 } = optionen;

  const [nachrichten, setNachrichten] = useState<Nachricht[]>([]);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [fehler, setFehler] = useState<string | null>(null);
  const [fehlerKennung, setFehlerKennung] = useState<KiKennung | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  // Seite verlassen: laufende Antwort abbrechen
  useEffect(() => () => controllerRef.current?.abort(), []);

  const sendeNachricht = useCallback(
    async (inhalt: string): Promise<void> => {
      if (!inhalt.trim() || isStreaming) return;

      const frage: Nachricht = { id: crypto.randomUUID(), role: 'user', content: inhalt.trim() };
      const antwortId = crypto.randomUUID();
      const verlauf = baueVerlauf([...nachrichten, frage], systemPrompt, maxNachrichten);

      // leere Antwort vorbereiten, in die der Stream schreibt
      setNachrichten((alt) => [...alt, frage, { id: antwortId, role: 'assistant', content: '' }]);
      setFehler(null);
      setFehlerKennung(null);
      setIsStreaming(true);

      const controller = new AbortController();
      controllerRef.current = controller;
      // eine Antwort ohne Text (Abbruch vor dem ersten Chunk, Fehler) wird entfernt, ein Teil der Antwort bleibt
      const beenden = (): void => {
        setNachrichten((alt) => alt.filter((n) => n.id !== antwortId || n.content !== ''));
        setIsStreaming(false);
      };

      await chatStream(
        verlauf,
        (text) =>
          setNachrichten((alt) => alt.map((n) => (n.id === antwortId ? { ...n, content: n.content + text } : n))),
        beenden,
        (err) => {
          setFehler(beschreibeKiFehler(err));
          setFehlerKennung(err instanceof KiAblehnung ? err.kennung : null);
          beenden();
        },
        controller.signal,
      );
      if (controllerRef.current === controller) controllerRef.current = null;
    },
    [nachrichten, isStreaming, systemPrompt, maxNachrichten],
  );

  const abbrechen = useCallback((): void => {
    controllerRef.current?.abort();
  }, []);

  const zuruecksetzen = useCallback((): void => {
    controllerRef.current?.abort();
    setNachrichten([]);
    setFehler(null);
    setFehlerKennung(null);
    setIsStreaming(false);
  }, []);

  return { nachrichten, isStreaming, fehler, fehlerKennung, sendeNachricht, abbrechen, zuruecksetzen };
};
