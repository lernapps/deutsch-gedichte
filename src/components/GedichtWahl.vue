<script setup lang="ts">
// GedichtWahl (E16): Zeilen oben, darunter die Angebote. Nichts ist vorgewählt; die Komponente ist nur die Eingabe.
import { computed, ref, watch } from "vue";
import { generate, type Answer } from "./GedichtWahl.ts";

const props = defineProps<{
  /**
   * Die Art der Aufgabe.
   * @verbatim
   */
  modus:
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
  /** 1 leicht bis 3 schwer. */
  stufe: number;
  gruppen?: { id: string; verse: string[]; fast: string[] }[];
  augen?: { id: string; vers: string; falle: string; falle2: string; rein: string }[];
  saetze?: { id: string; art: string; stufe: number; satz: string; grund: string }[];
  bilder?: {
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
  }[];
  personifikationen?: {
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
  }[];
  elfchen?: {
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
  }[];
  /**
   * Die Arten im Modus art.
   * @verbatim
   */
  arten?: string[];
  texte: { id: string; text: string }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const gewaehlt = ref<number>();

watch(
  () => props.seed,
  () => (gewaehlt.value = undefined),
);

function waehle(i: number): void {
  gewaehlt.value = i;
  emit("answer", i);
}
</script>

<template>
  <div class="wahl">
    <p>{{ task.auftrag }}</p>
    <p class="blatt">
      <span v-for="(z, i) in task.zeilen" :key="`${seed}-${i}`" class="zeile">{{ z }}</span>
    </p>
    <ul>
      <li v-for="(o, i) in task.optionen" :key="`${seed}-${i}`">
        <label class="angebot" :class="{ an: gewaehlt === i }">
          <input type="radio" :name="`${modus}-${stufe}-${seed}`" :checked="gewaehlt === i" @change="waehle(i)" />
          {{ o }}
        </label>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.blatt {
  padding: 0.5rem 0.75rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
}

.zeile {
  display: block;
  padding-left: 1.5rem;
  text-indent: -1.5rem;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}

.angebot {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.25rem 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
}

.angebot.an {
  border: 2px solid var(--page-accent);
}
</style>
