import React, { useMemo, useState } from "react";
import { DIM_KEYS, DIM_LABEL, PEOPLE_SCHEMA, ptLabel, similarity, weights } from "./lib/mightModel.js";

export default function Step5Discover({ myTagSets, onNext, onBack }) {
  const [dim, setDim] = useState("todas");
  const mine = useMemo(() => weights(myTagSets), [myTagSets]);
  const list = useMemo(() => {
    const dims = dim === "todas" ? DIM_KEYS : [dim];
    return PEOPLE_SCHEMA.map((p) => {
      const w = weights(p.tagSets);
      const shared = []; let diff = null;
      dims.forEach((d) => {
        Object.keys(w[d]).forEach((k) => { if (mine[d][k]) shared.push(ptLabel(k)); });
        Object.keys({ ...w[d], ...mine[d] }).forEach((k) => {
          const g = Math.abs((w[d][k] || 0) - (mine[d][k] || 0));
          if (!diff || g > diff.g) diff = { g, tag: ptLabel(k), theirs: (w[d][k] || 0) > (mine[d][k] || 0) };
        });
      });
      return { ...p, score: similarity(mine, w, dims), shared: [...new Set(shared)], diff };
    }).sort((a, b) => b.score - a.score);
  }, [mine, dim]);

  return (
    <section className="might-screen">
      <div className="might-kicker">PASSO 05 · DESCOBRIR</div>
      <h1>Pessoas como tu</h1>
      <p className="might-lead">Ordenadas pela semelhança de peso entre o teu MighT e o de 30 pessoas fictícias. Só mostramos o primeiro nome.</p>
      <div className="m5-filters">
        {["todas", ...DIM_KEYS].map((d) => (
          <button key={d} type="button" className={`m5-chip ${dim === d ? "is-on" : ""}`} onClick={() => setDim(d)}>
            {d === "todas" ? "Todas" : DIM_LABEL[d]}
          </button>
        ))}
      </div>
      <ol className="m5-list">
        {list.slice(0, 10).map((p) => (
          <li key={p.id} className="m5-person">
            <div className="m5-head"><strong>{p.name}</strong><span className="m5-score">{Math.round(p.score * 100)}%</span></div>
            <div className="m5-bar"><span style={{ width: `${Math.round(p.score * 100)}%` }} /></div>
            <p className="m5-meta">Em comum: {p.shared.length ? p.shared.join(", ") : "nenhuma tag ainda"}</p>
            {p.diff && <p className="m5-meta">Maior diferença: <b>{p.diff.tag}</b> {p.diff.theirs ? `(mais forte em ${p.name})` : "(mais forte em ti)"}</p>}
          </li>
        ))}
      </ol>
      <div className="m-actions">
        <button className="might-secondary-button" type="button" onClick={onBack}>← Voltar ao cartão</button>
        <button className="might-primary-button" type="button" onClick={onNext}>Ver funções e percursos →</button>
      </div>
    </section>
  );
}
