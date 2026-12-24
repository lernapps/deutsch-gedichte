// GedichtWahl, eigene Komponente von E16 (lernapps/apps#1491): eine Aufgabe, mehrere Angebote, eine Antwort. Modi für
// Reime (fast ein Reim, fehlender Vers, Verse tauschen), für sprachliche Bilder (Art, Gemeinsamkeit, Wirkung, Umbau,
// Personifikation) und die Elfchen-Prüfung. Der Generator baut die Angebote und weiß, welche richtig sind.

import {
  einer,
  FORMEN,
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

export type Modus =
  | "fastreim"
  | "luecke"
  | "tausch"
  | "art"
  | "gemeint"
  | "gemeinsam"
  | "wirkung"
  | "umbau"
  | "persoWirkung"
  | "persoBau"
  | "elfchen";

export interface Bild {
  id: string;
  vergleich: string;
  metapher: string;
  wie2: string;
  meta2: string;
  steigerung: string;
  neben: string;
  gemeinsam: string;
  falsch: string[];
  wirkung: string;
  wirkungFalsch: string[];
  wieFalsch: string;
  sache: string;
  sacheFalsch: string[];
}

export interface Perso {
  id: string;
  nuechtern: string;
  person: string;
  vergleich: string;
  metapher: string;
  sachlich: string;
  wirkung: string;
  probe: string;
  mensch: string;
  stufe: number;
}

export interface Elfchen {
  id: string;
  z1: string[];
  z2: string[];
  z3: string[];
  z4: string[];
  z5: string[];
  f1: string[];
  f2: string[];
  f3: string[];
  f4: string[];
  f5: string[];
}

export interface Props {
  modus: Modus;
  stufe: number;
  gruppen?: Gruppe[] | undefined;
  augen?: { id: string; vers: string; falle: string; falle2: string; rein: string }[] | undefined;
  saetze?: { id: string; art: string; stufe: number; satz: string; grund: string }[] | undefined;
  bilder?: Bild[] | undefined;
  personifikationen?: Perso[] | undefined;
  elfchen?: Elfchen[] | undefined;
  arten?: string[] | undefined;
  texte: { id: string; text: string }[];
}

export interface Task {
  auftrag: string;
  /** Was über den Angeboten steht; eine Lücke ist „____“. */
  zeilen: string[];
  optionen: string[];
  /** Die richtigen Angebote; beim Tauschen können es zwei sein. */
  richtig: number[];
  /** Je Angebot die Rückmeldung, wenn es falsch ist. */
  gruende: string[];
}

export type Answer = number;

type T = (id: string, werte?: Record<string, string | number>) => string;

interface Angebot {
  text: string;
  ok: boolean;
  grund: string;
}

const LUECKE = "____";

/** Mischt die Angebote und baut daraus die Aufgabe. */
function aus(auftrag: string, zeilen: string[], angebote: Angebot[], next: () => number): Task {
  return fest(auftrag, zeilen, mischen(angebote, next));
}

function fest(auftrag: string, zeilen: string[], a: Angebot[]): Task {
  return {
    auftrag,
    zeilen,
    optionen: a.map((x) => x.text),
    richtig: a.flatMap((x, i) => (x.ok ? [i] : [])),
    gruende: a.map((x) => x.grund),
  };
}

const punkt = (s: string): string => (/[.!?]$/.test(s) ? s : `${s}.`);

function fastreim(props: Props, t: T, next: () => number): Task {
  const gruppen = mischen(props.gruppen ?? [], next);
  const [g, ...rest] = gruppen;
  if (!g) throw new Error("Reimgruppen fehlen");
  const augen = props.augen ?? [];
  const paar = props.stufe >= 2 && augen.length > 0 ? einer(augen, next) : undefined;
  const [a, b] = mischen(g.verse, next) as [string, string];
  const vers = paar ? paar.vers : a;
  const gut = paar ? paar.rein : b;
  const nein = (text: string): Angebot => ({
    text,
    ok: false,
    grund: t("fast.falsch", { a: reimwort(vers), b: reimwort(text) }),
  });
  const fremd = rest.slice(0, 1).map((x) => einer(x.verse, next));
  // Zwei Verse, die nur fast klingen, und höchstens ein ganz fremder: Die Wahl braucht das genaue Hören.
  // Ein Vers mit demselben Reimwort wie ein gezeigter wäre ein gleicher, kein falscher Reim.
  const schon = new Set([vers, gut].map((v) => reimwort(v).toLowerCase()));
  const fast = paar
    ? [paar.falle, paar.falle2]
    : mischen(g.fast, next).filter((v) => !schon.has(reimwort(v).toLowerCase()));
  return aus(
    t("fast.aufgabe"),
    [vers],
    [{ text: gut, ok: true, grund: "" }, ...fast.map(nein), ...(paar ? [] : fremd).map(nein)],
    next,
  );
}

function luecke(props: Props, t: T, next: () => number): Task {
  const form: Form = props.stufe === 1 ? "paar" : props.stufe === 2 ? "kreuz" : "umarmend";
  const gruppen = props.gruppen ?? [];
  const verse = strophe(gruppen, form, next);
  // Die Lücke ist der zweite Vers eines Reimpaars, damit der erste schon dasteht.
  const zweite = verse.map((_, i) => i).filter((i) => verse.findIndex((v) => v.gruppe === verse[i]?.gruppe) < i);
  const k = einer(zweite, next);
  const soll = verse[k] as Vers;
  const partner = verse.findIndex((v) => v.gruppe === soll.gruppe);
  const g = gruppen.find((x) => x.id === soll.gruppe) as Gruppe;
  const andere = gruppen.find((x) => x.id === verse.find((v) => v.gruppe !== soll.gruppe)?.gruppe) as Gruppe;
  const frei = (x: Gruppe) => mischen(x.verse, next).find((v) => !verse.some((y) => y.text === v)) ?? "";
  const [dritte] = mischen(
    gruppen.filter((x) => x.id !== g.id && x.id !== andere.id),
    next,
  );
  const texte = gesetzt(verse.map((v) => v.text));
  const nein = (text: string): Angebot => ({
    text,
    ok: false,
    grund: t("luecke.falsch", { nr: partner + 1, luecke: k + 1, b: reimwort(text) }),
  });
  const offen = texte.map((v, i) => (i === k ? LUECKE : v));
  const angebote = [
    { text: soll.text, ok: true, grund: "" },
    nein(frei(andere)),
    nein(einer(g.fast, next)),
    nein(einer((dritte as Gruppe).verse, next)),
  ];
  // Jedes Angebot steht so da, wie es in der Lücke stünde.
  const satzzeichen = k === 3 ? "." : ",";
  return aus(
    t("luecke.aufgabe", { form: t(`form.${form}`) }),
    offen,
    angebote.map((a) => ({ ...a, text: `${a.text}${satzzeichen}` })),
    next,
  );
}

const PAARE: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [1, 3],
  [2, 3],
];

export function getauscht<X>(liste: readonly X[], [i, j]: [number, number]): X[] {
  return liste.map((x, k) => (k === i ? (liste[j] as X) : k === j ? (liste[i] as X) : x));
}

function tausch(props: Props, t: T, next: () => number): Task {
  const [von, ziel] =
    props.stufe === 1
      ? einer(
          [
            ["paar", "kreuz"],
            ["paar", "umarmend"],
            ["umarmend", "paar"],
          ] as const,
          next,
        )
      : (mischen(FORMEN, next).slice(0, 2) as unknown as readonly [Form, Form]);
  const verse = strophe(props.gruppen ?? [], von, next);
  const nach = (p: [number, number]) =>
    getauscht(
      verse.map((v) => v.gruppe),
      p,
    );
  const gut = mischen(
    PAARE.filter((p) => formVon(nach(p)) === ziel),
    next,
  );
  const schlecht = mischen(
    PAARE.filter((p) => formVon(nach(p)) !== ziel),
    next,
  );
  const wahl = [...gut.slice(0, 1), ...schlecht.slice(0, 3)].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return fest(
    t("tausch.aufgabe", { form: t(`form.${ziel}`) }),
    gesetzt(verse.map((v) => v.text)),
    wahl.map((p) => ({
      text: t("tausch.option", { a: p[0] + 1, b: p[1] + 1 }),
      ok: formVon(nach(p)) === ziel,
      grund: t("tausch.falsch", { muster: muster(nach(p)) }),
    })),
  );
}

function art(props: Props, t: T, next: () => number): Task {
  const arten = [...(props.arten ?? ["vergleich", "metapher"]), "keins"];
  const passend = (props.saetze ?? []).filter((s) => arten.includes(s.art) && s.stufe === props.stufe);
  // Erst die Art ziehen, dann den Satz: So ist jede Antwort etwa gleich oft richtig.
  const soll = einer(
    arten.filter((a) => passend.some((s) => s.art === a)),
    next,
  );
  const satz = einer(
    passend.filter((s) => s.art === soll),
    next,
  );
  return fest(
    t("art.aufgabe"),
    [punkt(satz.satz)],
    arten.map((a) => ({
      text: t(`art.${a}`),
      ok: a === soll,
      grund: t(arten.includes("personifikation") ? "art.falschPerso" : "art.falsch", { grund: satz.grund }),
    })),
  );
}

const vierAngebote = (richtig: string, falsch: string[], grund: (x: string) => string): Angebot[] => [
  { text: richtig, ok: true, grund: "" },
  ...falsch.map((x) => ({ text: x, ok: false, grund: grund(x) })),
];

function bildfrage(props: Props, t: T, next: () => number): Task {
  const b = einer(props.bilder ?? [], next);
  // Gemeinsamkeit und Wirkung werden an der Metapher gefragt: Im Vergleich steht die Eigenschaft oft schon im Satz.
  const vergleich = next() < 0.5 && props.modus === "umbau";
  if (props.modus === "umbau") {
    const falsch = vergleich ? [b.wie2, b.steigerung, b.neben] : [b.meta2, b.wieFalsch, b.steigerung];
    return aus(
      t(vergleich ? "umbauM.aufgabe" : "umbauV.aufgabe"),
      [punkt(vergleich ? b.vergleich : b.metapher)],
      vierAngebote(punkt(vergleich ? b.metapher : b.vergleich), falsch.map(punkt), (x) =>
        t(x === punkt(b.wieFalsch) ? "umbau.anderesBild" : "umbau.falsch"),
      ),
      next,
    );
  }
  if (props.modus === "gemeint") {
    return aus(
      t("gemeint.aufgabe"),
      [punkt(b.meta2)],
      vierAngebote(b.sache, b.sacheFalsch, () => t("gemeint.falsch")),
      next,
    );
  }
  const satz = [punkt(vergleich ? b.vergleich : b.metapher)];
  if (props.modus === "gemeinsam") {
    return aus(
      t("gemeinsam.aufgabe"),
      satz,
      vierAngebote(b.gemeinsam, b.falsch, (x) => t("gemeinsam.falsch", { wahl: x })),
      next,
    );
  }
  return aus(
    t("wirkung.aufgabe"),
    satz,
    vierAngebote(b.wirkung, b.wirkungFalsch, () => t("wirkung.falsch")),
    next,
  );
}

const GEFUEHLE = ["sanft", "bedrohlich", "müde", "fröhlich"];

function perso(props: Props, t: T, next: () => number): Task {
  const stufe = props.modus === "persoWirkung" ? Math.min(props.stufe, 2) : 1;
  const p = einer(
    (props.personifikationen ?? []).filter((x) => x.stufe === stufe),
    next,
  );
  if (props.modus === "persoWirkung") {
    return aus(
      t("persoWirkung.aufgabe"),
      [punkt(p.person)],
      GEFUEHLE.map((g) => ({
        text: t(`persoWirkung.${g}`),
        ok: g === p.wirkung,
        grund: t("persoWirkung.falsch", { probe: p.probe }),
      })),
      next,
    );
  }
  return aus(
    t("persoBau.aufgabe"),
    [punkt(p.nuechtern)],
    vierAngebote(punkt(p.person), [p.mensch, p.sachlich, next() < 0.5 ? p.vergleich : p.metapher].map(punkt), () =>
      t("persoBau.falsch"),
    ),
    next,
  );
}

function elfchen(props: Props, t: T, next: () => number): Task {
  const e = einer(props.elfchen ?? [], next);
  const richtig = [e.z1, e.z2, e.z3, e.z4, e.z5].map((z) => einer(z, next));
  const falsche = [e.f1, e.f2, e.f3, e.f4, e.f5];
  // Stufe 1: der Fehler steht in einem kurzen Vers, Stufe 2: in einem langen.
  const stellen = props.stufe === 1 ? [1, 2, 5] : [3, 4, 2];
  const fehler = next() < 0.35 ? 0 : einer(stellen, next);
  const zeilen = richtig.map((z, i) => (i === fehler - 1 ? einer(falsche[i] as string[], next) : z));
  return fest(
    t("elf.aufgabe"),
    zeilen,
    [0, 1, 2, 3, 4, 5].map((nr) => ({
      text: nr === 0 ? t("elf.ja") : t("elf.vers", { nr }),
      ok: nr === fehler,
      grund: nr === 0 ? t("elf.falschJa") : t("elf.falschNein", { nr }),
    })),
  );
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed * 7919 + props.stufe);
  const t: T = (id, werte = {}) => fuellen(meldung(props.texte, id), werte);
  switch (props.modus) {
    case "fastreim":
      return fastreim(props, t, next);
    case "luecke":
      return luecke(props, t, next);
    case "tausch":
      return tausch(props, t, next);
    case "art":
      return art(props, t, next);
    case "gemeint":
    case "gemeinsam":
    case "wirkung":
    case "umbau":
      return bildfrage(props, t, next);
    case "persoWirkung":
    case "persoBau":
      return perso(props, t, next);
    case "elfchen":
      return elfchen(props, t, next);
  }
}

export function check(task: Task, answer: Answer | undefined): boolean {
  return typeof answer === "number" && task.richtig.includes(answer);
}

export const solution = (task: Task): Answer => task.richtig[0] ?? 0;

export const wrong = (task: Task): Answer => task.optionen.findIndex((_, i) => !task.richtig.includes(i));

export function reason(task: Task, answer: Answer | undefined, _props: Props, _lang?: string): string | undefined {
  if (typeof answer !== "number" || task.richtig.includes(answer)) return undefined;
  return task.gruende[answer];
}

export const unanswered = (props: Props, _lang?: string): string => meldung(props.texte, "wahl.offen");

export function describe(task: Task, _props: Props, _lang?: string): { task: string; solution: string } {
  return {
    task: [task.auftrag, "", ...task.zeilen.map((z) => `„${z}“  `), "", ...task.optionen.map((o) => `- ${o}`)].join(
      "\n",
    ),
    solution: task.richtig.map((i) => task.optionen[i]).join(" / "),
  };
}

export const about = {
  task: "Das Kind wählt eines der Angebote: den passenden Vers, den Tausch, die Art des sprachlichen Bildes, die Gemeinsamkeit, die Wirkung oder ob ein Text ein Elfchen ist.",
  answer: "Ein Angebot, dann „Prüfen“.",
  correct: "Das Angebot, das die Probe besteht.",
  mistakes: [
    "Fast gleichen Klang für einen reinen Reim gehalten.",
    "Jedes „wie“ und jedes „als“ für einen Vergleich gehalten.",
    "Einen Menschen, der etwas tut, für eine Personifikation gehalten.",
  ],
};
