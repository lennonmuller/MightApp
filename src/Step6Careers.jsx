import React, { useMemo } from "react";
import { FAMILIES, ROLES } from "./data/roles.js";
import { DIM_KEYS, ptLabel, weights } from "./lib/mightModel.js";

const STAGE = { 1: "Agora", 2: "Próximo", 3: "Desafio" };

export default function Step6Careers({ myTagSets, onRestart }) {
  const mine = useMemo(() => weights(myTagSets), [myTagSets]);
  const ranked = useMemo(() => FAMILIES.map((f) => {
    let score = 0; const hits = [];
    DIM_KEYS.forEach((d) => {
      const libDim = { personalidade: "personality", poder: "power", caracter: "character" }[d];
      (f.tags[libDim] || []).forEach((t) => { if (mine[d][t]) { score += mine[d][t]; hits.push(ptLabel(t)); } });
    });
    return { ...f, score: score / 3, hits };
  }).sort((a, b) => b.score - a.score), [mine]);

  const top = ranked[0];
  const path = ROLES.filter((r) => r.family === top.id).sort((a, b) => a.level - b.level);
  // Frase "IA": template local (aiService do Dev4 pode substituir esta função)
  const why = top.hits.length
    ? `As tuas tags ${top.hits.slice(0, 3).join(", ")} aparecem muito em pessoas que trabalham em ${top.name}. Por isso este percurso pode encaixar em ti.`
    : `Ainda há poucos MighTs aceites. Aceita mais para afinar a sugestão em ${top.name}.`;

  return (
    <section className="might-screen">
      <div className="might-kicker">PASSO 06 · FUNÇÕES E PERCURSOS</div>
      <h1>{top.name}</h1>
      <p className="m6-warning" role="note">Apenas hipóteses baseadas em perfis semelhantes. Não é uma avaliação.</p>
      <ol className="m6-path">
        {path.map((r) => (
          <li key={r.id} className={`m6-step lvl-${r.level}`}><span>{STAGE[r.level]}</span><strong>{r.title}</strong></li>
        ))}
      </ol>
      <div className="m6-why"><div className="might-kicker">PORQUE É QUE ISTO ENCAIXA EM TI</div><p>{why}</p></div>
      <h2 className="m6-h2">Outras famílias possíveis</h2>
      <ul className="m6-alt">
        {ranked.slice(1, 4).map((f) => <li key={f.id}><span>{f.name}</span><b>{Math.round(f.score * 100)}%</b></li>)}
      </ul>
      <button className="might-secondary-button" type="button" onClick={onRestart}>Voltar ao início</button>
    </section>
  );
}
