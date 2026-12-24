// GedichtRaster, eigene Komponente von E16 (lernapps/apps#1491): ein Gedicht als Raster. Modi: Verse und Strophen
// zählen, Fließtext in Verse teilen, Reimbuchstaben setzen, Reimform bestimmen, sprachliche Bilder markieren und
// benennen. Der Generator baut das Gedicht und kennt deshalb die Lösung.

import {
  einer,
  formVon,
  gesetzt,
  meldung,
  muster,
  reimwort,
  strophe,
  type Form,
  type Gruppe,
  type Vers,
} from "./Reimbaukasten.ts";
import { fuellen, mischen, zufall } from "./Zufall.ts";

export type Modus = "zaehlen" | "teilen" | "reim" | "form" | "bild";
export type Art = "vergleich" | "metapher" | "personifikation";

export interface Satz {
  id: string;
  art: string;
  stufe: number;
  satz: string;
  kern: string;
  grund: string;
}

export interface Props {
  modus: Modus;
  stufe: number;
  gruppen?: Gruppe[] | undefined;
  umbruch?: { id: string; verse: string[] }[] | undefined;
  augen?: { id: string; vers: string; falle: string; rein: string }[] | undefined;
  zaehlverse?: { id: string; art: string; text: string }[] | undefined;
  saetze?: Satz[] | undefined;
  arten?: string[] | undefined;
  texte: { id: string; text: string }[];
}

export interface BildVers {
  text: string;
  art: string;
  /** Erstes und letztes Wort des Bildes, ab 0; ohne Bild leer. */
  kern?: [number, number];
  grund: string;
}

export type Task =
  | { modus: "zaehlen"; strophen: string[][] }
  | { modus: "teilen"; woerter: string[]; marken: number[] }
  | { modus: "reim"; verse: Vers[] }
  | { modus: "form"; verse: Vers[]; form: Form | "keine" }
  | { modus: "bild"; verse: BildVers[]; arten: string[] };

export interface Mark {
  vers: number;
  von: number;
  bis: number;
  art: string;
}

export type Answer =
  | { verse: number; strophen: number }
  | { marken: number[] }
  | { buchstaben: string[] }
  | { buchstaben: string[]; form: string }
  | { bilder: Mark[] };

/** Die Wörter eines Verses, wie sie angetippt werden. */
export const woerter = (text: string): string[] => text.split(/\s+/);

const glatt = (w: string): string => w.replace(/[^\p{L}’]/gu, "");

/** Wo die Wörter von `kern` im Vers stehen. */
export function stelle(satz: string, kern: string): [number, number] | undefined {
  const alle = woerter(satz).map(glatt);
  const teil = woerter(kern).map(glatt);
  const von = alle.findIndex((_, i) => teil.every((w, j) => alle[i + j] === w));
  return kern === "-" || von < 0 ? undefined : [von, von + teil.length - 1];
}

function zaehlen(props: Props, next: () => number): Task {
  const gruppen = mischen(props.gruppen ?? [], next);
  const vorrat = gruppen.flatMap((g) => {
    const [a, b] = mischen(g.verse, next);
    return [[a as string, b as string]];
  });
  const stufe = props.stufe;
  const anzahl = stufe === 1 ? 2 + Math.floor(next() * 2) : 3 + Math.floor(next() * 2);
  const groessen = Array.from({ length: anzahl }, () => (stufe === 1 ? einer([2, 4], next) : einer([2, 3, 4], next)));
  const einzeln = vorrat.flat();
  const sprung = mischen(
    (props.zaehlverse ?? []).filter((z) => z.art === "sprung"),
    next,
  );
  const doppel = mischen(
    (props.zaehlverse ?? []).filter((z) => z.art === "doppel"),
    next,
  );
  const strophen = groessen.map((g, i) => {
    const verse: string[] = [];
    // Ab Stufe 2 läuft in jeder Strophe ab der zweiten ein Satz über zwei Verse.
    if (stufe >= 2 && (i % 2 === 1 || (stufe === 3 && i === 0))) verse.push(...(sprung[i]?.text.split("/") ?? []));
    if (stufe === 3 && i % 2 === 0) verse.push(doppel[i]?.text ?? "");
    while (verse.length < g) verse.push(einzeln.shift() ?? "");
    return verse;
  });
  return {
    modus: "zaehlen",
    strophen: strophen.map((s) => {
      // Jeder Vers ist hier ein eigener Satz; nur ein Satz über zwei Verse bleibt nach dem ersten Vers offen.
      return s.map((v) => {
        const offen = sprung.some((z) => z.text.split("/")[0] === v);
        return offen || /[.!?,]$/.test(v) ? v : `${v}.`;
      });
    }),
  };
}

function teilen(props: Props, next: () => number): Task {
  const gruppen = props.gruppen ?? [];
  const formen: Form[] = props.stufe === 1 ? ["paar"] : props.stufe === 2 ? ["paar", "kreuz"] : ["kreuz", "umarmend"];
  const zahl = props.stufe === 1 ? 1 : 2;
  const benutzt: string[] = [];
  const alle: string[] = [];
  const marken: number[] = [];
  for (let s = 0; s < zahl; s++) {
    const form = einer(formen, next);
    // Ab Stufe 2 laufen in der zweiten Strophe die Sätze über das Versende: Satzgrenzen verraten die Verse nicht.
    const umbruch = s === 1 && props.umbruch ? einer(props.umbruch, next) : undefined;
    const verse = umbruch
      ? umbruch.verse.map((text) => ({ text: text.replace(/[.,!?]/g, ""), gruppe: "" }))
      : strophe(gruppen, form, next, benutzt);
    benutzt.push(...verse.map((v) => v.gruppe));
    verse.forEach((v, i) => {
      // Ohne Großschreibung und Satzzeichen am Versanfang verrät nur der Reim, wo ein Vers endet.
      const text = alle.length === 0 ? v.text : v.text.charAt(0).toLowerCase() + v.text.slice(1);
      const teile = woerter(text);
      alle.push(...teile);
      marken.push(...teile.map((_, j) => (j < teile.length - 1 ? 0 : i === 3 ? 2 : 1)));
    });
  }
  return { modus: "teilen", woerter: alle, marken };
}

function reim(props: Props, next: () => number): Task {
  const gruppen = props.gruppen ?? [];
  if (props.stufe === 3) {
    const augen = props.augen ?? [];
    if (next() < 0.5 && augen.length > 0) {
      const a = einer(augen, next);
      const [g] = mischen(gruppen, next);
      const fremd = einer(g?.verse ?? [], next);
      const verse = mischen(
        [
          { text: a.vers, gruppe: a.id },
          { text: a.rein, gruppe: a.id },
          { text: a.falle, gruppe: `${a.id}-falle` },
          { text: fremd, gruppe: g?.id ?? "" },
        ],
        next,
      );
      return {
        modus: "reim",
        verse: verse.map((v, i) => ({ ...v, text: gesetzt(verse.map((x) => x.text))[i] ?? "" })),
      };
    }
    const form = einer(["paar", "kreuz", "umarmend"] as const, next);
    const verse = strophe(gruppen, form, next);
    const k = 2 + Math.floor(next() * 2);
    const g = gruppen.find((x) => x.id === verse[k]?.gruppe);
    verse[k] = { text: einer(g?.fast ?? [], next), gruppe: `${g?.id}-fast` };
    const texte = gesetzt(verse.map((v) => v.text));
    return { modus: "reim", verse: verse.map((v, i) => ({ ...v, text: texte[i] ?? "" })) };
  }
  const form = props.stufe === 1 ? "paar" : einer(["kreuz", "umarmend"] as const, next);
  const verse = strophe(gruppen, form, next);
  const texte = gesetzt(verse.map((v) => v.text));
  return { modus: "reim", verse: verse.map((v, i) => ({ ...v, text: texte[i] ?? "" })) };
}

function reimform(props: Props, next: () => number): Task {
  // Ab Stufe 2 passt manchmal keine der drei Formen: Nur Vers 2 und 4 reimen sich.
  if (props.stufe >= 2 && next() < 0.25) {
    const [a, b, c] = mischen(props.gruppen ?? [], next) as [Gruppe, Gruppe, Gruppe];
    const [a1, a2] = mischen(a.verse, next) as [string, string];
    const verse = [einer(b.verse, next), a1, einer(c.verse, next), a2];
    const gruppen = [b.id, a.id, c.id, a.id];
    const texte = gesetzt(verse);
    return { modus: "form", form: "keine", verse: texte.map((text, i) => ({ text, gruppe: gruppen[i] ?? "" })) };
  }
  const form = einer(props.stufe === 1 ? (["paar", "kreuz"] as const) : (["paar", "kreuz", "umarmend"] as const), next);
  const verse = strophe(props.gruppen ?? [], form, next);
  const texte = gesetzt(verse.map((v) => v.text));
  return { modus: "form", form, verse: verse.map((v, i) => ({ ...v, text: texte[i] ?? "" })) };
}

function bild(props: Props, next: () => number): Task {
  const arten = props.arten ?? ["vergleich", "metapher"];
  const saetze = props.saetze ?? [];
  const mitBild = mischen(
    saetze.filter((s) => arten.includes(s.art) && s.stufe <= props.stufe),
    next,
  ).sort((a, b) => (props.stufe === 3 ? b.stufe - a.stufe : 0));
  const ohne = mischen(
    saetze.filter((s) => s.art === "keins" && (props.stufe === 1 ? s.stufe === 1 : s.stufe <= props.stufe)),
    next,
  );
  // Die Zahl der Bilder wechselt, damit „alle gefunden“ nicht abgezählt werden kann.
  const zahl =
    props.stufe === 1
      ? 1 + Math.floor(next() * 2)
      : props.stufe === 2
        ? 1 + Math.floor(next() * 3)
        : 2 + Math.floor(next() * 2);
  const bilder = mitBild.slice(0, zahl);
  const verse = mischen([...bilder, ...ohne.slice(0, 4 - bilder.length)], next);
  const texte = gesetzt(verse.map((v) => v.satz));
  return {
    modus: "bild",
    arten,
    verse: verse.map((v, i) => {
      const kern = stelle(v.satz, v.kern);
      return { text: texte[i] ?? "", art: v.art, grund: v.grund, ...(kern && { kern }) };
    }),
  };
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed * 7919 + props.stufe);
  switch (props.modus) {
    case "zaehlen":
      return zaehlen(props, next);
    case "teilen":
      return teilen(props, next);
    case "reim":
      return reim(props, next);
    case "form":
      return reimform(props, next);
    case "bild":
      return bild(props, next);
  }
}

const gleichesMuster = (verse: Vers[], buchstaben: string[] | undefined): boolean =>
  buchstaben?.length === verse.length &&
  buchstaben.every((b) => b !== "") &&
  muster(buchstaben) === muster(verse.map((v) => v.gruppe));

/** Die Marken eines Fließtexts stimmen; das letzte Wort beendet den Text von selbst. */
const markenStimmen = (soll: number[], ist: number[] | undefined): boolean =>
  ist !== undefined && soll.slice(0, -1).every((m, i) => (ist[i] ?? 0) === m);

/**
 * Vor dem Bild zählen Wer und Was noch dazu (bis drei Wörter), danach höchstens eines. Der ganze Vers gilt nur, wenn er
 * höchstens ein Wort länger ist als das Bild.
 */
const zuWeit = (m: Mark, v: BildVers): boolean => {
  if (v.kern === undefined) return false;
  const vorher = v.kern[0] - m.von;
  const nachher = m.bis - v.kern[1];
  const ganz = m.bis - m.von + 1 === woerter(v.text).length;
  return vorher > 3 || nachher > 1 || (ganz && vorher + nachher > 1);
};

const deckt = (m: Mark, v: BildVers): boolean =>
  v.kern !== undefined && m.art === v.art && m.von <= v.kern[0] && m.bis >= v.kern[1] && !zuWeit(m, v);

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined) return false;
  switch (task.modus) {
    case "zaehlen":
      return (
        "verse" in answer && answer.verse === task.strophen.flat().length && answer.strophen === task.strophen.length
      );
    case "teilen":
      return "marken" in answer && markenStimmen(task.marken, answer.marken);
    case "reim":
      return "buchstaben" in answer && gleichesMuster(task.verse, answer.buchstaben);
    case "form":
      return "form" in answer && answer.form === task.form && gleichesMuster(task.verse, answer.buchstaben);
    case "bild": {
      if (!("bilder" in answer)) return false;
      const mitBild = task.verse.filter((v) => v.kern !== undefined);
      return (
        answer.bilder.length === mitBild.length &&
        task.verse.every((v, i) => v.kern === undefined || answer.bilder.some((m) => m.vers === i && deckt(m, v)))
      );
    }
  }
}

export function solution(task: Task): Answer {
  switch (task.modus) {
    case "zaehlen":
      return { verse: task.strophen.flat().length, strophen: task.strophen.length };
    case "teilen":
      return { marken: [...task.marken] };
    case "reim":
      return { buchstaben: muster(task.verse.map((v) => v.gruppe)).split("") };
    case "form":
      return { buchstaben: muster(task.verse.map((v) => v.gruppe)).split(""), form: task.form };
    case "bild":
      return {
        bilder: task.verse.flatMap((v, i) => (v.kern ? [{ vers: i, von: v.kern[0], bis: v.kern[1], art: v.art }] : [])),
      };
  }
}

export function wrong(task: Task): Answer {
  switch (task.modus) {
    case "zaehlen":
      return { verse: task.strophen.flat().length + 1, strophen: task.strophen.length };
    case "teilen":
      return { marken: task.marken.map((m, i) => (i === 0 ? 1 : m)) };
    case "reim":
      return { buchstaben: task.verse.map(() => "a") };
    case "form": {
      const falsch = task.form === "paar" ? "kreuz" : "paar";
      return { buchstaben: muster(task.verse.map((v) => v.gruppe)).split(""), form: falsch };
    }
    case "bild":
      return { bilder: [] };
  }
}

export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined) return undefined;
  const t = (id: string, werte: Record<string, string | number> = {}) => fuellen(meldung(props.texte, id), werte);
  if (task.modus === "zaehlen" && "verse" in answer) {
    if (answer.verse !== task.strophen.flat().length) return t("zaehlen.falschVerse", { zahl: answer.verse });
    if (answer.strophen !== task.strophen.length) return t("zaehlen.falschStrophen", { zahl: answer.strophen });
    return undefined;
  }
  if (task.modus === "teilen" && "marken" in answer) {
    const i = task.marken.findIndex((m, j) => j < task.marken.length - 1 && (answer.marken[j] ?? 0) !== m);
    const strophe = task.marken[i] === 2 && answer.marken[i] === 1;
    return i < 0 ? undefined : t(strophe ? "teilen.strophe" : "teilen.falsch", { wort: task.woerter[i] ?? "" });
  }
  if ((task.modus === "reim" || task.modus === "form") && "buchstaben" in answer) {
    const { verse } = task;
    const b = answer.buchstaben;
    for (let i = 0; i < verse.length; i++) {
      for (let j = i + 1; j < verse.length; j++) {
        const gleich = verse[i]?.gruppe === verse[j]?.gruppe;
        if (gleich !== (b[i] === b[j])) {
          return t(gleich ? "reim.gleich" : "reim.verschieden", {
            a: reimwort(verse[i]?.text ?? ""),
            b: reimwort(verse[j]?.text ?? ""),
          });
        }
      }
    }
    if (task.modus === "form" && "form" in answer && answer.form !== task.form) {
      return t("form.falsch", { muster: muster(b) });
    }
    return undefined;
  }
  if (task.modus === "bild" && "bilder" in answer) {
    for (const m of answer.bilder) {
      const v = task.verse[m.vers];
      if (!v) continue;
      const wort = woerter(v.text)
        .slice(m.von, m.bis + 1)
        .map(glatt)
        .join(" ");
      const werte = { wort, nr: m.vers + 1, grund: v.grund };
      if (v.kern === undefined) return t("bild.zuViel", werte);
      if (m.art !== v.art) return t("bild.art", werte);
      if (zuWeit(m, v)) return t("bild.zuWeit", werte);
      if (!deckt(m, v)) return t("bild.ganz", werte);
    }
    const i = task.verse.findIndex((v, j) => v.kern !== undefined && !answer.bilder.some((m) => m.vers === j));
    if (i >= 0) return t(task.arten.includes("personifikation") ? "bild.fehltPerso" : "bild.fehlt", { nr: i + 1 });
    return undefined;
  }
  return undefined;
}

export const unanswered = (props: Props, _lang?: string): string => {
  const id = {
    zaehlen: "zaehlen.offen",
    teilen: "teilen.offen",
    reim: "reim.offen",
    form: "reim.offen",
    bild: "bild.offen",
  };
  return meldung(props.texte, id[props.modus]);
};

export { formVon };

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const t = (id: string) => meldung(props.texte, id);
  const auftrag = t(`${task.modus}.aufgabe`);
  const liste = (verse: string[]) => verse.map((v, i) => `${i + 1}. ${v}`).join("\n");
  switch (task.modus) {
    case "zaehlen":
      return {
        task: [auftrag, ...task.strophen.map((s) => s.map((v) => `„${v}“`).join("  \n"))].join("\n\n"),
        solution: `${t("zaehlen.verse")}: ${task.strophen.flat().length}, ${t("zaehlen.strophen")}: ${task.strophen.length}`,
      };
    case "teilen": {
      const zeilen: string[] = [""];
      task.woerter.forEach((w, i) => {
        zeilen[zeilen.length - 1] += `${zeilen.at(-1) === "" ? "" : " "}${w}`;
        if (task.marken[i] && i < task.woerter.length - 1) zeilen.push("");
      });
      return { task: `${auftrag}\n\n${task.woerter.join(" ")}`, solution: liste(zeilen) };
    }
    case "reim":
    case "form": {
      const buchstaben = muster(task.verse.map((v) => v.gruppe));
      const form = task.modus === "form" ? `, ${t(`form.${task.form}`)}` : "";
      return {
        task: `${auftrag}\n\n${liste(task.verse.map((v) => v.text))}`,
        solution: `${buchstaben.split("").join(" ")}${form}`,
      };
    }
    case "bild": {
      const loesung = task.verse.flatMap((v, i) =>
        v.kern
          ? [
              `- ${i + 1}: „${woerter(v.text)
                .slice(v.kern[0], v.kern[1] + 1)
                .map(glatt)
                .join(" ")}“, ${t(`bild.${v.art}`)}`,
            ]
          : [],
      );
      return { task: `${auftrag}\n\n${liste(task.verse.map((v) => v.text))}`, solution: loesung.join("\n") };
    }
  }
}

export const about = {
  task: "Ein Gedicht als Raster: Verse und Strophen zählen, Fließtext in Verse teilen, Reimbuchstaben setzen, die Reimform bestimmen oder sprachliche Bilder markieren.",
  answer: "Zahlen, Markierungen oder Buchstaben, dann „Prüfen“.",
  correct: "Die Angaben, aus denen der Generator das Gedicht gebaut hat.",
  mistakes: [
    "Sätze statt Zeilen gezählt.",
    "Fast gleichen Klang oder gleiche Schrift für einen Reim gehalten.",
    "Vergleich und Metapher verwechselt.",
  ],
};
