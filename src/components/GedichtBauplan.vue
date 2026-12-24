<script setup lang="ts">
// GedichtBauplan (E16): je Vers ein Feld, daneben die Wortzahl (Elfchen) oder der Vers des Vorbilds (Parallelgedicht).
// Keine Antwort, kein „Prüfen“, nichts wird gespeichert.
import { computed, ref } from "vue";
import { abweichend, grob, reimprobe, zaehle } from "./GedichtBauplan.ts";
import { meldung } from "./Reimbaukasten.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  /**
   * Elfchen oder Parallelgedicht.
   * @verbatim
   */
  modus: "elfchen" | "parallel";
  /** Die Verse des Vorbilds beim Parallelgedicht. */
  vorbild?: string[];
  texte: { id: string; text: string }[];
}>();

const t = (id: string, werte: Record<string, string | number> = {}) => fuellen(meldung(props.texte, id), werte);
const soll = [1, 2, 3, 4, 1];
const anzahl = computed(() => (props.modus === "elfchen" ? 5 : (props.vorbild?.length ?? 0)));
const titel = ref("");
const verse = ref<string[]>([]);
const stehen = computed(
  () =>
    verse.value.filter((v, i) => (props.modus === "elfchen" ? zaehle(v ?? "") === soll[i] : zaehle(v ?? "") > 0))
      .length,
);
const weg = computed(() => (props.modus === "parallel" ? abweichend(verse.value, props.vorbild ?? []) : []));
const paar = (i: number) => (i % 2 === 0 ? reimprobe(verse.value[i - 2] ?? "", verse.value[i - 1] ?? "") : undefined);
</script>

<template>
  <div class="bauplan">
    <label class="feld">
      {{ t("bauplan.titel") }}
      <input v-model="titel" type="text" />
    </label>
    <ol>
      <li v-for="i in anzahl" :key="i">
        <label class="feld">
          <span>{{ t("bauplan.vers", { nr: i }) }}</span>
          <span v-if="modus === 'elfchen'" class="hinweis">{{ t(`bauplan.z${i}`) }}</span>
          <span v-else class="hinweis">{{ t("bauplan.vorbild", { vers: vorbild?.[i - 1] ?? "" }) }}</span>
          <input v-model="verse[i - 1]" type="text" />
        </label>
        <span class="stand" aria-live="polite">
          <template v-if="modus === 'elfchen'">
            {{ t("bauplan.zahl", { ist: zaehle(verse[i - 1] ?? ""), soll: soll[i - 1] ?? 1 }) }}
            <span v-if="zaehle(verse[i - 1] ?? '') === soll[i - 1]" aria-hidden="true">✓</span>
          </template>
          <template v-else>{{ t(`bauplan.${grob(verse[i - 1] ?? "", vorbild?.[i - 1] ?? "")}`) }}</template>
        </span>
        <p v-if="modus === 'parallel' && paar(i)" class="stand">{{ t("bauplan.reimprobe", paar(i)) }}</p>
      </li>
    </ol>
    <p>{{ t(modus === "elfchen" ? "bauplan.standElf" : "bauplan.stand", { ist: stehen, soll: anzahl }) }}</p>
    <p v-if="weg.length > 0">{{ t("bauplan.verlassen", { nr: weg.join(", ") }) }}</p>
    <p class="hinweis">{{ t("bauplan.hinweis") }}</p>
  </div>
</template>

<style scoped>
.bauplan ol {
  list-style: none;
  margin: 0;
  padding: 0.5rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
}

.bauplan li {
  margin-bottom: 0.75rem;
}

.feld {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

input {
  min-height: 2.75rem;
  padding: 0 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
}

.hinweis,
.stand {
  color: var(--page-muted);
}
</style>
