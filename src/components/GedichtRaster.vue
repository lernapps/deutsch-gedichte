<script setup lang="ts">
// GedichtRaster (E16): das Gedicht als Raster. Die Komponente ist nur die Eingabe; nichts ist vorgewählt.
import { computed, ref, watch } from "vue";
import { generate, woerter, type Answer, type Mark } from "./GedichtRaster.ts";
import { meldung } from "./Reimbaukasten.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  /**
   * Was das Kind tut.
   * @verbatim
   */
  modus: "zaehlen" | "teilen" | "reim" | "form" | "bild";
  /** 1 leicht bis 3 schwer. */
  stufe: number;
  /** Reimgruppen des Reimbaukastens. */
  gruppen?: { id: string; verse: string[]; fast: string[] }[];
  /** Strophen, deren Sätze über das Versende laufen. */
  umbruch?: { id: string; verse: string[] }[];
  augen?: { id: string; vers: string; falle: string; rein: string }[];
  zaehlverse?: { id: string; art: string; text: string }[];
  saetze?: { id: string; art: string; stufe: number; satz: string; kern: string; grund: string }[];
  /**
   * Die Etiketten im Modus bild.
   * @verbatim
   */
  arten?: string[];
  texte: { id: string; text: string }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

// Ab Stufe 2 kann eine Strophe auch keine der drei Formen haben.
const formen = computed(() => ["paar", "kreuz", "umarmend", ...(props.stufe >= 2 ? ["keine"] : [])]);

const task = computed(() => generate(props.seed, props));
const t = (id: string, werte: Record<string, string | number> = {}) => fuellen(meldung(props.texte, id), werte);

const verse = ref("");
const strophen = ref("");
const marken = ref<number[]>([]);
const buchstaben = ref<string[]>([]);
const form = ref("");
const bilder = ref<Mark[]>([]);
const anfang = ref<{ vers: number; wort: number }>();
const ende = ref<number>();

watch(
  () => props.seed,
  () => {
    verse.value = "";
    strophen.value = "";
    marken.value = [];
    buchstaben.value = [];
    form.value = "";
    bilder.value = [];
    anfang.value = undefined;
  },
);

function zaehlen(): void {
  const v = Number(verse.value);
  const s = Number(strophen.value);
  emit("answer", v >= 1 && s >= 1 ? { verse: v, strophen: s } : undefined);
}

function teilen(i: number): void {
  const neu = task.value.modus === "teilen" ? task.value.woerter.map((_, j) => marken.value[j] ?? 0) : [];
  neu[i] = ((neu[i] ?? 0) + 1) % 3;
  marken.value = neu;
  emit("answer", neu.some((m) => m > 0) ? { marken: neu } : undefined);
}

function reimen(): void {
  const tk = task.value;
  if (tk.modus !== "reim" && tk.modus !== "form") return;
  const b = tk.verse.map((_, i) => buchstaben.value[i] ?? "");
  if (b.some((x) => x === "") || (tk.modus === "form" && form.value === "")) return emit("answer", undefined);
  emit("answer", tk.modus === "form" ? { buchstaben: b, form: form.value } : { buchstaben: b });
}

function setze(i: number, e: Event): void {
  const neu = [...buchstaben.value];
  neu[i] = (e.target as HTMLSelectElement).value;
  buchstaben.value = neu;
  reimen();
}

function waehleForm(f: string): void {
  form.value = f;
  reimen();
}

function tippe(vers: number, wort: number): void {
  if (anfang.value?.vers === vers && ende.value === undefined) {
    const a = anfang.value.wort;
    anfang.value = { vers, wort: Math.min(a, wort) };
    ende.value = Math.max(a, wort);
    return;
  }
  anfang.value = { vers, wort };
  ende.value = undefined;
}

const gewaehlt = (vers: number, wort: number): boolean => {
  const a = anfang.value;
  return !!a && a.vers === vers && wort >= a.wort && wort <= (ende.value ?? a.wort);
};

const markiert = (vers: number, wort: number): Mark | undefined =>
  bilder.value.find((m) => m.vers === vers && wort >= m.von && wort <= m.bis);

function etikett(art: string): void {
  const a = anfang.value;
  if (!a) return;
  const m = { vers: a.vers, von: a.wort, bis: ende.value ?? a.wort, art };
  bilder.value = [...bilder.value.filter((x) => x.vers !== m.vers || x.bis < m.von || x.von > m.bis), m];
  anfang.value = undefined;
  ende.value = undefined;
  emit("answer", { bilder: bilder.value });
}

function entferne(m: Mark): void {
  bilder.value = bilder.value.filter((x) => x !== m);
  emit("answer", bilder.value.length > 0 ? { bilder: bilder.value } : undefined);
}

const stueck = (m: Mark): string =>
  task.value.modus === "bild"
    ? woerter(task.value.verse[m.vers]?.text ?? "")
        .slice(m.von, m.bis + 1)
        .join(" ")
    : "";

const paare = ["a", "b", "c", "d"];
</script>

<template>
  <div class="raster">
    <p>{{ t(`${task.modus}.aufgabe`) }}</p>

    <template v-if="task.modus === 'zaehlen'">
      <div class="blatt">
        <p v-for="(s, i) in task.strophen" :key="`${seed}-${i}`" class="block">
          <span v-for="(v, j) in s" :key="j" class="zeile">{{ v }}</span>
        </p>
      </div>
      <div class="reihe">
        <label class="zahl">
          {{ t("zaehlen.verse") }}
          <input v-model="verse" type="number" min="1" inputmode="numeric" @input="zaehlen" />
        </label>
        <label class="zahl">
          {{ t("zaehlen.strophen") }}
          <input v-model="strophen" type="number" min="1" inputmode="numeric" @input="zaehlen" />
        </label>
      </div>
    </template>

    <template v-else-if="task.modus === 'teilen'">
      <p class="fluss">
        <button
          v-for="(w, i) in task.woerter"
          :key="`${seed}-${i}`"
          type="button"
          class="wort"
          :class="{ ende: marken[i] === 1, strophe: marken[i] === 2 }"
          :aria-label="marken[i] ? `${w}, ${t(marken[i] === 2 ? 'teilen.strophe' : 'teilen.ende')}` : w"
          @click="teilen(i)"
        >
          {{ w }}<span v-if="marken[i] === 1" aria-hidden="true"> /</span
          ><span v-if="marken[i] === 2" aria-hidden="true"> //</span>
        </button>
      </p>
    </template>

    <template v-else-if="task.modus === 'reim' || task.modus === 'form'">
      <ol class="strophe">
        <li v-for="(v, i) in task.verse" :key="`${seed}-${i}`" class="vers">
          <span class="nr" aria-hidden="true">{{ i + 1 }}</span>
          <span class="text">{{ v.text }}</span>
          <select :aria-label="t('reim.feld', { nr: i + 1 })" :value="buchstaben[i] ?? ''" @change="setze(i, $event)">
            <option value="">–</option>
            <option v-for="b in paare" :key="b" :value="b">{{ b }}</option>
          </select>
        </li>
      </ol>
      <fieldset v-if="task.modus === 'form'" class="wahl">
        <legend>{{ t("form.frage") }}</legend>
        <label v-for="f in formen" :key="f" class="angebot">
          <input type="radio" :name="`form-${seed}-${stufe}`" :checked="form === f" @change="waehleForm(f)" />
          {{ t(`form.${f}`) }}
        </label>
      </fieldset>
    </template>

    <template v-else>
      <ol class="strophe">
        <li v-for="(v, i) in task.verse" :key="`${seed}-${i}`" class="vers">
          <span class="nr" aria-hidden="true">{{ i + 1 }}</span>
          <span class="text">
            <button
              v-for="(w, j) in woerter(v.text)"
              :key="j"
              type="button"
              class="wort"
              :class="{ an: gewaehlt(i, j), fest: markiert(i, j) }"
              :aria-pressed="gewaehlt(i, j)"
              @click="tippe(i, j)"
            >
              {{ w }}
            </button>
          </span>
        </li>
      </ol>
      <div class="reihe">
        <button v-for="a in task.arten" :key="a" type="button" class="etikett" :disabled="!anfang" @click="etikett(a)">
          {{ t(`bild.${a}`) }}
        </button>
      </div>
      <ul v-if="bilder.length" class="marken">
        <li v-for="m in bilder" :key="`${m.vers}-${m.von}`">
          {{ t("bild.markiert", { nr: m.vers + 1, wort: stueck(m), art: t(`bild.${m.art}`) }) }}
          <button type="button" class="etikett" @click="entferne(m)">{{ t("bild.entfernen") }}</button>
        </li>
      </ul>
    </template>
  </div>
</template>

<style scoped>
.blatt,
.fluss,
.strophe {
  padding: 0.5rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
}

.block {
  margin: 0 0 1rem;
}

.block:last-child {
  margin: 0;
}

.zeile {
  display: block;
  padding-left: 1.5rem;
  text-indent: -1.5rem;
}

.strophe {
  list-style: none;
}

.vers {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 2.75rem;
}

.nr {
  color: var(--page-muted);
}

.text {
  flex: 1 1 0;
  min-width: 0;
}

.reihe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}

.zahl {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

input[type="number"] {
  width: 5rem;
}

input[type="number"],
select,
.etikett {
  min-height: 2.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
  padding: 0 0.5rem;
}

.etikett:disabled {
  color: var(--page-muted);
}

.wort {
  min-height: 2.75rem;
  min-width: 1.5rem;
  margin: 0.1rem 0.1rem 0.1rem 0;
  padding: 0 0.25rem;
  border: 1px solid transparent;
  border-radius: 0.3rem;
  background: none;
  color: var(--page-text);
  font: inherit;
}

.wort.an {
  border: 2px solid var(--page-accent);
}

.wort.fest {
  text-decoration: underline 3px var(--page-accent);
}

.wort.ende,
.wort.strophe {
  border: 2px solid var(--page-accent);
  font-weight: 700;
}

.wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
}

.angebot {
  display: flex;
  gap: 0.35rem;
  align-items: center;
  min-height: 2.75rem;
}
</style>
