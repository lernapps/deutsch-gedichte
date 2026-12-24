// GedichtBauplan (E16): das leere Raster als Bauplan. Reine Schreibhilfe: Sie zählt Wörter je Vers, gibt keine Note
// und speichert nichts. Reim und Bild prüft das Kind mit der Checkliste.

export const zaehle = (text: string): number => text.split(/\s+/).filter((w) => /\p{L}|\d/u.test(w)).length;

export type Stand = "leer" | "passt" | "kurz" | "lang";

/** Parallelgedicht: ein Vers passt ungefähr, wenn er höchstens drei Wörter vom Vorbild abweicht. */
export function grob(vers: string, vorbild: string): Stand {
  const ist = zaehle(vers);
  if (ist === 0) return "leer";
  const soll = zaehle(vorbild);
  return ist > soll + 3 ? "lang" : ist < soll - 3 ? "kurz" : "passt";
}

const endwort = (vers: string): string => (vers.match(/[\p{L}\p{N}’]+/gu) ?? []).at(-1) ?? "";

/** Die Reimwörter eines Versepaars, wenn beide Verse dastehen. Ob sie sich reimen, hört das Kind selbst. */
export function reimprobe(erster: string, zweiter: string): { a: string; b: string } | undefined {
  const a = endwort(erster);
  const b = endwort(zweiter);
  return a && b ? { a, b } : undefined;
}

/** Die Versnummern, an denen die Länge das Vorbild verlässt. */
export const abweichend = (verse: string[], vorbild: string[]): number[] =>
  vorbild.flatMap((v, i) => (["kurz", "lang"].includes(grob(verse[i] ?? "", v)) ? [i + 1] : []));
