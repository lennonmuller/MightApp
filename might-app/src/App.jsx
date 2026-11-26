import React, { useState } from "react";
import Step1Create from "./Step1Create.jsx";
import Step2Share from "./Step2Share.jsx";
import Step3Profile from "./Step3Profile.jsx";
import Step4Card from "./Step4Card.jsx";
import Step5Discover from "./Step5Discover.jsx";
import Step6Careers from "./Step6Careers.jsx";
import Login from "./Login.jsx";
import MyRequests from "./MyRequests.jsx";
import { usePersisted } from "./lib/store.js";
import { demoMights, toSchema } from "./lib/mightModel.js";
import "./might.css";

const FLOW = [
  { id: 1, label: "Criar", title: "Cria o teu MighT" },
  { id: 2, label: "Partilhar", title: "Envia e pede MighTs" },
  { id: 3, label: "Perfil", title: "Desbloqueia o perfil" },
  { id: 4, label: "Cartão", title: "Descarrega o MighT Card" },
  { id: 5, label: "Descobrir", title: "Descobre pessoas como tu" },
  { id: 6, label: "Carreiras", title: "Funções e percursos" },
];

/**
 * Dev 1 integration contract: pass the Dev 4 context value as `mightContext`.
 * See dev1/INTEGRATION.md for required fields. Without it, this shell uses
 * temporary in-memory state so Steps 1 and 2 can be exercised independently.
 */
export default function App(props) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("might-user") || "null"); } catch { return null; } });
  function login(u) { try { localStorage.setItem("might-user", JSON.stringify(u)); } catch { /* sem storage */ } setUser(u); }
  function logout() { try { localStorage.removeItem("might-user"); } catch { /* sem storage */ } setUser(null); }
  if (!user) return <Login onLogin={login} />;
  return <MightFlow {...props} user={user} onLogout={logout} />;
}

function MightFlow({ mightContext = null, user, onLogout }) {
  const [step, setStep] = usePersisted(user.email, "step", 1);
  const [localSelfMight, setLocalSelfMight] = usePersisted(user.email, "selfMight", null);
  const [localSentMights, setLocalSentMights] = usePersisted(user.email, "sentMights", []);
  const [localRequestLink, setLocalRequestLink] = usePersisted(user.email, "requestLink", "");
  const [requestLinks, setRequestLinks] = usePersisted(user.email, "requestLinks", []);
  const [showRequests, setShowRequests] = useState(false);
  const [shellNotice, setShellNotice] = useState("");
  // Caixa de entrada (passo 3) no schema do Dev4: { id, fromName, circle, status, tags:{personalidade,poder,caracter} }
  const [inbox, setInbox] = usePersisted(user.email, "inbox", []);
  const [inboxVersion, setInboxVersion] = useState(0);

  function injectDemo() {
    // Botão Mágico (Dev4): 3 MighTs pendentes "da sala"
    setInbox((cur) => [...cur, ...demoMights(3)]);
    setInboxVersion((v) => v + 1);
  }

  const selfMight = mightContext?.selfMight ?? localSelfMight;
  const sentMights = mightContext?.sentMights ?? localSentMights;
  const requestLink = mightContext?.requestLink ?? localRequestLink;
  const selfSchema = selfMight ? toSchema(selfMight.tags) : undefined;
  const myTagSets = [selfSchema, ...inbox.filter((m) => m.status === "accepted").map((m) => m.tags)].filter(Boolean);

  function createSelfMight(might) {
    if (mightContext?.createSelfMight) {
      mightContext.createSelfMight(might);
    } else {
      setLocalSelfMight(might);
    }
    setShellNotice("");
  }

  function sendMight(might) {
    if (mightContext?.sendMight) {
      return mightContext.sendMight(might);
    }
    setLocalSentMights((current) => [...current, might]);
    return Promise.resolve(might);
  }

  function createRequestLink() {
    if (mightContext?.createRequestLink) return mightContext.createRequestLink();
    const token = globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 12);
    const base = typeof window !== "undefined" ? `${window.location.origin}${window.location.pathname}` : "";
    const link = `${base}?invite=${encodeURIComponent(token)}`;
    setLocalRequestLink(link);
    setRequestLinks((cur) => [{ url: link, createdAt: new Date().toISOString() }, ...cur]);
    return link;
  }

  function goToStep(nextStep) {
    if (nextStep >= 2 && !selfMight) {
      setShellNotice("Cria primeiro o teu Self MighT para continuar.");
      setStep(1);
      return;
    }
    setShellNotice("");
    setShowRequests(false);
    setStep(nextStep);
  }

  return (
    <main className="might-app">
      <header className="might-topbar">
        <a className="might-brand" href="#inicio" onClick={(event) => { event.preventDefault(); goToStep(1); }} aria-label="MighT, início">
          <span className="might-brand-mark">M</span>
          <span>MighT</span>
        </a>
        <span className="might-saved" title={user.email}>Olá, {user.name}</span>
        <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button type="button" className="might-demo-button" onClick={injectDemo} title="Simular 3 MighTs da sala">+3 MighTs</button>
          <button type="button" className="might-demo-button" onClick={() => setShowRequests(true)}>Pedidos</button>
          <button type="button" className="might-logout" onClick={onLogout} title={`Sair (${user.email})`}>Sair</button>
        </span>
      </header>

      <section className="might-progress" aria-label={`Passo ${step} de 6`}>
        <div className="might-progress-meta"><span>O teu percurso</span><strong>0{step} <span>/ 06</span></strong></div>
        <div className="might-progress-track"><span style={{ width: `${(step / FLOW.length) * 100}%` }} /></div>
      </section>

      {shellNotice && <p className="might-shell-notice" role="status">{shellNotice}</p>}

      {showRequests && (
        <MyRequests sentMights={sentMights} requestLinks={requestLinks} inbox={inbox} onClose={() => setShowRequests(false)} onGo={goToStep} />
      )}
      {!showRequests && (<>
      {step === 1 && <Step1Create onCreate={createSelfMight} onContinue={() => goToStep(2)} existingMight={selfMight} />}
      {step === 2 && (
        <Step2Share
          sentMights={sentMights}
          onSendMight={sendMight}
          requestLink={requestLink}
          onCreateRequestLink={createRequestLink}
        />
      )}
      {step === 2 && sentMights.length > 0 && (
        <div className="might-screen" style={{ paddingTop: 0 }}>
          <button className="might-primary-button" type="button" onClick={() => goToStep(3)}>Ver MighTs recebidos →</button>
        </div>
      )}
      {step === 3 && (
        <div className="might-step-embed">
          {inbox.length === 0 && (
            <div className="might-screen" style={{ paddingBottom: 0 }}>
              <p className="might-lead">Ainda não recebeste MighTs. Para a demo, simula 3 MighTs enviados pela sala.</p>
              <button className="might-primary-button" type="button" onClick={injectDemo}>Simular 3 MighTs da sala</button>
            </div>
          )}
          <Step3Profile
            key={inboxVersion}
            selfMight={selfSchema}
            initialMights={inbox}
            onChange={setInbox}
            onNext={() => goToStep(4)}
          />
        </div>
      )}
      {step === 4 && (
        <div className="might-step-embed">
          <Step4Card
            profile={{ name: user.name, tagline: selfMight?.tagline ?? "", figureSrc: null }}
            mights={inbox}
            onBack={() => goToStep(3)}
            onNext={() => goToStep(5)}
          />
        </div>
      )}
      {step === 5 && <Step5Discover myTagSets={myTagSets} onBack={() => goToStep(4)} onNext={() => goToStep(6)} />}
      {step === 6 && <Step6Careers myTagSets={myTagSets} onRestart={() => goToStep(1)} />}

      </>)}
      <nav className="might-bottom-nav" aria-label="Navegação dos seis passos">
        {FLOW.map((item) => {
          const locked = item.id >= 2 && !selfMight;
          return (
            <button
              type="button"
              key={item.id}
              className={`might-nav-item ${step === item.id ? "is-active" : ""} ${item.id < step ? "is-done" : ""}`}
              aria-current={step === item.id ? "step" : undefined}
              aria-label={`Passo ${item.id}: ${item.title}${locked ? ", bloqueado até criares o teu MighT" : ""}`}
              disabled={locked}
              onClick={() => goToStep(item.id)}
            >
              <span className="might-nav-number">{item.id < step ? "✓" : item.id}</span>
              <span className="might-nav-label">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </main>
  );
}
