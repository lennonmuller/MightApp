import React from "react";

const fmt = (iso) => { try { return new Date(iso).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short" }); } catch { return ""; } };
const STATUS = { pending: "Por decidir", accepted: "Aceite", declined: "Recusado" };

export default function MyRequests({ sentMights, requestLinks, inbox, onClose, onGo }) {
  return (
    <section className="might-screen" aria-labelledby="req-title">
      <div className="might-kicker">A MINHA ATIVIDADE</div>
      <h1 id="req-title">Os meus pedidos</h1>

      <h2 className="m6-h2">Links de pedido ({requestLinks.length})</h2>
      {requestLinks.length === 0 ? <p className="m5-meta">Ainda não criaste nenhum link. Envia 1 MighT no passo 2 para desbloquear.</p> : (
        <ul className="m-req-list">{requestLinks.map((l) => (
          <li key={l.url}><span className="m-req-url">{l.url}</span><small>{fmt(l.createdAt)}</small></li>
        ))}</ul>
      )}

      <h2 className="m6-h2">MighTs enviados ({sentMights.length})</h2>
      {sentMights.length === 0 ? <p className="m5-meta">Ainda não enviaste nenhum MighT.</p> : (
        <ul className="m-req-list">{sentMights.slice().reverse().map((m) => (
          <li key={m.id}><strong>{m.recipientName} · {m.circle}</strong><span className="m5-meta">{Object.values(m.tags || {}).join(" · ")}</span><small>{fmt(m.createdAt)}</small></li>
        ))}</ul>
      )}

      <h2 className="m6-h2">MighTs recebidos ({inbox.length})</h2>
      {inbox.length === 0 ? <p className="m5-meta">Ainda não recebeste MighTs.</p> : (
        <ul className="m-req-list">{inbox.map((m) => (
          <li key={m.id}><strong>{m.fromName} · {m.circle}</strong><span className="m5-meta">{Object.values(m.tags || {}).join(" · ")}</span><span className={`m-req-status is-${m.status}`}>{STATUS[m.status] ?? m.status}</span></li>
        ))}</ul>
      )}

      <div className="m-actions">
        <button className="might-secondary-button" type="button" onClick={onClose}>← Voltar</button>
        <button className="might-primary-button" type="button" onClick={() => onGo(2)}>Enviar ou pedir MighT</button>
      </div>
    </section>
  );
}
