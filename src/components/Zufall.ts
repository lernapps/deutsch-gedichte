// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen, src/components/Zufall.ts.
// Gemeinsame Hilfen der Übungskomponenten: ein Zufallsgenerator mit Startwert, Mischen und Platzhalter füllen. Rein und
// deterministisch, damit generate(seed, props) für denselben Startwert dieselbe Aufgabe gibt.

/** Ein kleiner Zufallsgenerator mit Startwert (mulberry32): gibt Zahlen in [0, 1). */
export function zufall(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Eine gemischte Kopie von `liste` (Fisher-Yates) mit dem Generator `next`. */
export function mischen<T>(liste: readonly T[], next: () => number): T[] {
  const kopie = [...liste];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    const a = kopie[i] as T;
    kopie[i] = kopie[j] as T;
    kopie[j] = a;
  }
  return kopie;
}

/** Ein Text mit Platzhaltern `{name}`, gefüllt aus `werte`. Unbekannte Platzhalter bleiben stehen. */
export function fuellen(text: string, werte: Record<string, string | number>): string {
  return text.replace(/\{([a-zA-Z]+)\}/g, (ganz, name: string) => (name in werte ? String(werte[name]) : ganz));
}
