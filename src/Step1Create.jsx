import React, { useMemo, useState } from "react";
import { MIGHT_TAGS, TAG_DIMENSIONS } from "./tags.pt.js";

const EMPTY_TAGS = { personality: "", power: "", character: "" };

function findTag(dimension, label) {
  return MIGHT_TAGS[dimension].find((tag) => tag.label === label);
}

export default function Step1Create({ onCreate, onContinue, existingMight = null }) {
  const [selected, setSelected] = useState(() => existingMight?.tags ?? EMPTY_TAGS);
  const [created, setCreated] = useState(existingMight);
  const completeCount = Object.values(selected).filter(Boolean).length;

  const chosenTags = useMemo(
    () => TAG_DIMENSIONS.map((dimension) => ({
      ...dimension,
      tag: selected[dimension.key] ? findTag(dimension.key, selected[dimension.key]) : null,
    })),
    [selected],
  );

  function choose(dimension, tag) {
    if (created) return;
    setSelected((current) => ({ ...current, [dimension]: tag.label }));
  }

  function generateMight() {
    if (completeCount !== TAG_DIMENSIONS.length || created) return;
    const might = {
      id: globalThis.crypto?.randomUUID?.() ?? `might-${Date.now()}`,
      createdAt: new Date().toISOString(),
      tags: selected,
      tagline: findTag("personality", selected.personality)?.tagline ?? "O teu talento merece ser visto.",
      source: "official-tagline-library",
    };
    setCreated(might);
    onCreate?.(might);
  }

  function restart() {
    setSelected(EMPTY_TAGS);
    setCreated(null);
  }

  return (
    <section className="might-screen" aria-labelledby="step1-title">
      <div className="might-kicker">PASSO 1 · SELF MIGHT</div>
      <h1 id="step1-title">Como te vês?</h1>
      <p className="might-lead">Escolhe uma palavra por dimensão. Três toques para escolher; depois gera o teu MighT.</p>

      <div className="might-steps-count" aria-live="polite">
        <span className="might-count-number">{completeCount}<span className="might-count-divider">/</span>3</span>
        <span>palavras escolhidas</span>
      </div>

      <div className="might-dimension-list">
        {TAG_DIMENSIONS.map((dimension, index) => (
          <fieldset className={`might-dimension ${selected[dimension.key] ? "is-complete" : ""}`} key={dimension.key}>
            <legend>
              <span className="might-dimension-index" style={{ background: dimension.color }}>{index + 1}</span>
              <span><strong>{dimension.bodyPart}</strong><small>{dimension.label}</small></span>
              {selected[dimension.key] && <span className="might-dimension-value">{selected[dimension.key]}</span>}
            </legend>
            <div className="might-tag-grid">
              {MIGHT_TAGS[dimension.key].map((tag) => {
                const active = selected[dimension.key] === tag.label;
                return (
                  <button
                    type="button"
                    className={`might-tag ${active ? "is-selected" : ""}`}
                    style={active ? { borderColor: dimension.color, backgroundColor: `${dimension.color}12`, color: dimension.color } : undefined}
                    key={tag.label}
                    aria-pressed={active}
                    onClick={() => choose(dimension.key, tag)}
                    disabled={Boolean(created)}
                  >
                    {tag.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      {!created && (
        <>
          <button className="might-primary-button" type="button" disabled={completeCount !== TAG_DIMENSIONS.length} onClick={generateMight}>
            {completeCount === TAG_DIMENSIONS.length ? "Gerar o meu MighT" : "Escolhe 3 palavras para gerar"}
          </button>
          <p className="might-footnote">Podes alterar qualquer escolha antes de gerares a figura.</p>
        </>
      )}

      {created && (
        <div className="might-created" role="status" aria-live="polite">
          <div className="might-figure" aria-label="Figura MighT criada">
            <div className="might-figure-head"><span>✦</span></div>
            <div className="might-figure-body"><span className="might-figure-arm left" /><span className="might-figure-arm right" /></div>
            <div className="might-figure-feet"><i /><i /></div>
          </div>
          <div className="might-created-copy">
            <span className="might-success-label">O TEU SELF MIGHT</span>
            <p className="might-tagline">“{created.tagline}”</p>
            <div className="might-created-tags">
              {chosenTags.map(({ key, tag, color }) => tag && <span style={{ color, borderColor: `${color}55` }} key={key}>{tag.label}</span>)}
            </div>
            <p className="might-subtle">Criado a partir das tags escolhidas e da biblioteca oficial de taglines MighT.</p>
          </div>
          <button className="might-text-button" type="button" onClick={restart}>Refazer as escolhas</button>
        </div>
      )}
      {created && <button className="might-primary-button might-created-continue" type="button" onClick={onContinue}>Continuar para enviar um MighT</button>}
    </section>
  );
}
