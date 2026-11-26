// Ponte entre os dados dos devs (Integração).
// Schema oficial (Dev4): tags = { personalidade, poder, caracter } com labels PT.
// Dev1 usa chaves EN (personality/power/character); Dev3 usa ids EN da Word Library.
import { TAGS } from "../data/tagLibrary.js";
import { PEOPLE } from "../data/people.js";

export const DIM_KEYS = ["personalidade", "poder", "caracter"];
export const DIM_LABEL = { personalidade: "Personalidade", poder: "Poder", caracter: "Carácter" };
const LIB_DIM = { personalidade: "personality", poder: "power", caracter: "character" };

const byId = Object.fromEntries(TAGS.map((t) => [t.id, t]));
const ptToId = Object.fromEntries(TAGS.map((t) => [`${t.dimension}:${t.pt}`, t.id]));

export const ptLabel = (id) => byId[id]?.pt ?? id;
export const toId = (dim, pt) => ptToId[`${LIB_DIM[dim]}:${pt}`] ?? pt;

/** Dev1 {personality, power, character} → schema Dev4 */
export const toSchema = (t = {}) => ({ personalidade: t.personality ?? "", poder: t.power ?? "", caracter: t.character ?? "" });

/** Peso = contagem da tag ÷ total de tags na dimensão (briefing pág. 14). Recebe listas de tags schema. */
export function weights(tagSets) {
  const out = {};
  DIM_KEYS.forEach((d) => {
    const counts = {};
    tagSets.forEach((t) => { const id = toId(d, t?.[d]); if (id) counts[id] = (counts[id] || 0) + 1; });
    const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
    out[d] = Object.fromEntries(Object.entries(counts).map(([k, v]) => [k, v / total]));
  });
  return out;
}

/** Semelhança = % de peso sobreposto (soma dos mínimos), média das dimensões escolhidas. */
export function similarity(wa, wb, dims = DIM_KEYS) {
  const per = dims.map((d) => {
    const keys = new Set([...Object.keys(wa[d]), ...Object.keys(wb[d])]);
    let s = 0; keys.forEach((k) => { s += Math.min(wa[d][k] || 0, wb[d][k] || 0); });
    return s;
  });
  return per.reduce((a, b) => a + b, 0) / dims.length;
}

export const PEOPLE_SCHEMA = PEOPLE.map((p) => ({
  ...p,
  tagSets: p.mights.map((m) => ({ personalidade: ptLabel(m.personality), poder: ptLabel(m.power), caracter: ptLabel(m.character) })),
}));

/** MighTs de demonstração (Botão Mágico do Dev4): 3 MighTs pendentes vindos das pessoas fictícias. */
let demoSeq = 0;
export function demoMights(n = 3) {
  return Array.from({ length: n }, () => {
    const p = PEOPLE_SCHEMA[Math.floor(Math.random() * PEOPLE_SCHEMA.length)];
    const i = Math.floor(Math.random() * p.tagSets.length);
    demoSeq += 1;
    return { id: `demo-${Date.now()}-${demoSeq}`, fromName: p.name, circle: p.mights[i].circle, status: "pending", tags: p.tagSets[i] };
  });
}
