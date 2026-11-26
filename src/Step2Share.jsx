import React, { useMemo, useState } from "react";
import { MIGHT_TAGS, SOCIAL_CIRCLES, TAG_DIMENSIONS } from "./tags.pt.js";

const EMPTY_TAGS = { personality: "", power: "", character: "" };

function makeRequestLink() {
  const token = globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 12);
  const base = typeof window !== "undefined" ? `${window.location.origin}${window.location.pathname}` : "";
  return `${base}?invite=${encodeURIComponent(token)}`;
}

export default function Step2Share({ sentMights = [], onSendMight, requestLink = "", onCreateRequestLink }) {
  const [recipient, setRecipient] = useState("");
  const [circle, setCircle] = useState("");
  const [tags, setTags] = useState(EMPTY_TAGS);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [localLink, setLocalLink] = useState("");
  const [copied, setCopied] = useState(false);
  const visibleLink = requestLink || localLink;
  const readyToSend = recipient.trim() && circle && Object.values(tags).every(Boolean) && !sending;
  const hasSent = sentMights.length > 0;

  const tagChoices = useMemo(() => TAG_DIMENSIONS.map((dimension) => ({
    ...dimension,
    options: MIGHT_TAGS[dimension.key],
  })), []);

  async function handleSend(event) {
    event.preventDefault();
    setError("");
    if (!recipient.trim() || !circle || Object.values(tags).some((tag) => !tag)) {
      setError("Preenche o nome, o círculo e uma tag por dimensão.");
      return;
    }
    if (!onSendMight) {
      setError("O envio ainda não está ligado ao estado central da aplicação.");
      return;
    }
    setSending(true);
    try {
      await onSendMight({
        id: globalThis.crypto?.randomUUID?.() ?? `sent-${Date.now()}`,
        recipientName: recipient.trim(),
        circle,
        tags,
        createdAt: new Date().toISOString(),
        status: "sent",
      });
      setRecipient("");
      setCircle("");
      setTags(EMPTY_TAGS);
    } catch (sendError) {
      setError(sendError?.message || "Não foi possível registar o envio. Tenta novamente.");
    } finally {
      setSending(false);
    }
  }

  async function handleRequestLink() {
    setError("");
    if (!hasSent) return;
    try {
      const link = (await onCreateRequestLink?.()) || makeRequestLink();
      setLocalLink(link);
      setCopied(false);
    } catch (linkError) {
      setError(linkError?.message || "Não foi possível gerar o link agora.");
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(visibleLink);
      setCopied(true);
    } catch {
      const input = document.querySelector(".might-request-link");
      input?.focus();
      input?.select();
      setCopied(false);
      setError("Copia o link selecionado. O navegador não deu acesso à área de transferência.");
    }
  }

  return (
    <section className="might-screen" aria-labelledby="step2-title">
      <div className="might-kicker">PASSO 2 · PARTILHAR</div>
      <h1 id="step2-title">Para receber, começa por dar.</h1>
      <p className="might-lead">Reconhece alguém que conheças bem. Um nome, um círculo e três palavras.</p>

      <div className="might-split-labels" aria-label="Enviar primeiro, pedir depois">
        <span className="is-current"><b>2A</b> Enviar MighT</span>
        <span className={hasSent ? "is-unlocked" : "is-locked"}><b>2B</b> Pedir MighT</span>
      </div>

      <form className="might-send-form" onSubmit={handleSend}>
        <label className="might-field-label" htmlFor="might-recipient">Quem queres reconhecer?</label>
        <input id="might-recipient" className="might-input" value={recipient} onChange={(event) => setRecipient(event.target.value)} placeholder="Primeiro nome" maxLength={40} autoComplete="given-name" />

        <label className="might-field-label" htmlFor="might-circle">De que círculo social?</label>
        <select id="might-circle" className="might-input" value={circle} onChange={(event) => setCircle(event.target.value)}>
          <option value="">Escolhe um círculo</option>
          {SOCIAL_CIRCLES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>

        {tagChoices.map((dimension) => (
          <label className="might-field-label might-tag-field" key={dimension.key}>
            <span>{dimension.label}<small> · escolhe 1</small></span>
            <select className="might-input" value={tags[dimension.key]} onChange={(event) => setTags((current) => ({ ...current, [dimension.key]: event.target.value }))}>
              <option value="">Seleciona uma palavra</option>
              {dimension.options.map((tag) => <option key={tag.label} value={tag.label}>{tag.label}</option>)}
            </select>
          </label>
        ))}

        <button className="might-primary-button" type="submit" disabled={!readyToSend}>
          {sending ? "A guardar…" : "Enviar 1 MighT"}
        </button>
        {error && <p className="might-error" role="alert">{error}</p>}
      </form>

      <div className={`might-request-gate ${hasSent ? "is-open" : "is-closed"}`}>
        <div className="might-gate-icon" aria-hidden="true">{hasSent ? "✓" : "2B"}</div>
        <div className="might-gate-content">
          <strong>{hasSent ? "Agora podes pedir MighTs" : "O pedido desbloqueia depois do primeiro envio"}</strong>
          <p>{hasSent ? `Já enviaste ${sentMights.length} MighT${sentMights.length === 1 ? "" : "s"}. Cria um link para convidares alguém a reconhecer-te.` : "Escolhe uma pessoa e envia-lhe primeiro um MighT. Assim que o registo estiver feito, o botão de pedido fica disponível."}</p>
          <button className="might-secondary-button" type="button" disabled={!hasSent} onClick={handleRequestLink}>Gerar link para pedir MighT</button>
          {!hasSent && <small className="might-gate-hint">Envia 1 MighT para desbloquear · requisito do desafio</small>}
          {visibleLink && (
            <div className="might-link-result">
              <label htmlFor="might-invite-link">O teu link de convite</label>
              <div className="might-link-row">
                <input id="might-invite-link" className="might-input might-request-link" readOnly value={visibleLink} />
                <button className="might-copy-button" type="button" onClick={handleCopy}>{copied ? "Copiado" : "Copiar"}</button>
              </div>
              <small>Partilha apenas com pessoas que queiras convidar. O link é uma simulação local até o Dev 4 ligar o serviço de convites.</small>
            </div>
          )}
        </div>
      </div>

      {hasSent && (
        <div className="might-sent-summary" role="status" aria-live="polite">
          <strong>MighTs enviados nesta sessão: {sentMights.length}</strong>
          <ul>{sentMights.slice(-3).reverse().map((sent, index) => <li key={sent.id || `${sent.recipientName}-${index}`}>{sent.recipientName} · {sent.circle}</li>)}</ul>
        </div>
      )}
    </section>
  );
}
