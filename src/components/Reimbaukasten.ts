// Reimbaukasten (E16, lernapps/apps#1491): baut aus kuratierten Reimgruppen Strophen, deren Reime er kennt. Ein Vers
// reimt sich rein auf alle Verse seiner Gruppe und auf keinen Vers einer anderen Gruppe. Rein und deterministisch.

import { mischen } from "./Zufall.ts";

export interface Gruppe {
  id: string;
  /** Verse, die untereinander rein reimen, ohne Satzzeichen am Ende. */
  verse: string[];
  /** Verse, deren Ende nur fast so klingt wie die der Gruppe. */
  fast: string[];
}

export type Form = "paar" | "kreuz" | "umarmend";

export const FORMEN: readonly Form[] = ["paar", "kreuz", "umarmend"];

/** Das Muster jeder Reimform, je Vers die Nummer des Reimpaars. */
export const MUSTER: Record<Form, readonly number[]> = {
  paar: [0, 0, 1, 1],
  kreuz: [0, 1, 0, 1],
  umarmend: [0, 1, 1, 0],
};

export interface Vers {
  text: string;
  gruppe: string;
}

/** Ein Text aus den Meldungen nach seiner id; fehlt sie, die id selbst. */
export function meldung(texte: { id: string; text: string }[], id: string): string {
  return texte.find((t) => t.id === id)?.text ?? id;
}

/** Das Reimwort: das letzte Wort eines Verses, ohne Satzzeichen. */
export function reimwort(text: string): string {
  return (text.match(/\p{L}+/gu) ?? []).at(-1) ?? "";
}

/** Die Buchstaben zu einer Folge von Klängen: gleicher Klang, gleicher Buchstabe, in der Reihenfolge des Auftretens. */
export function muster(klaenge: readonly (string | number)[]): string {
  const gesehen: (string | number)[] = [];
  return klaenge
    .map((k) => {
      if (!gesehen.includes(k)) gesehen.push(k);
      return "abcdefgh"[gesehen.indexOf(k)];
    })
    .join("");
}

export function formVon(klaenge: readonly (string | number)[]): Form | undefined {
  const m = muster(klaenge);
  return FORMEN.find((f) => muster(MUSTER[f]) === m);
}

export function einer<T>(liste: readonly T[], next: () => number): T {
  return liste[Math.floor(next() * liste.length)] as T;
}

/** Vier Verse in der Reimform `form`, aus zwei verschiedenen Gruppen. */
export function strophe(gruppen: readonly Gruppe[], form: Form, next: () => number, ohne: string[] = []): Vers[] {
  const zwei = mischen(
    gruppen.filter((g) => !ohne.includes(g.id)),
    next,
  ).slice(0, 2);
  const vorrat = zwei.map((g) => mischen(g.verse, next));
  return MUSTER[form].map((paar) => ({
    text: vorrat[paar]?.shift() ?? "",
    gruppe: zwei[paar]?.id ?? "",
  }));
}

/** Setzt die Satzzeichen: Komma nach jedem Vers, Punkt nach dem letzten. */
export function gesetzt(verse: readonly string[]): string[] {
  return verse.map((v, i) => (/[.!?,]$/.test(v) ? v : `${v}${i === verse.length - 1 ? "." : ","}`));
}
