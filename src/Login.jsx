import React, { useState } from "react";

// Login de demonstração. Sem backend: a conta fica guardada só neste browser (localStorage).
// Para produção trocar por auth real (ex. NextAuth + PostgreSQL).
const KEY = "might-accounts";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } };
const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* sem storage */ } };

export default function Login({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    setError("");
    const mail = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(mail)) return setError("Escreve um email válido.");
    if (password.length < 6) return setError("A palavra-passe precisa de 6 caracteres ou mais.");
    const accounts = load();
    if (mode === "signup") {
      if (!name.trim()) return setError("Escreve o teu primeiro nome.");
      if (accounts[mail]) return setError("Já existe uma conta com este email. Entra em vez de criar.");
      accounts[mail] = { name: name.trim().split(" ")[0], password };
      save(accounts);
      return onLogin({ email: mail, name: accounts[mail].name });
    }
    const acc = accounts[mail];
    if (!acc || acc.password !== password) return setError("Email ou palavra-passe errados.");
    onLogin({ email: mail, name: acc.name });
  }

  return (
    <main className="might-app might-login">
      <div className="might-login-hero">
        <span className="might-brand-mark might-login-mark">M</span>
        <h1>MighT</h1>
        <p>Descobre o teu potencial através de quem te conhece.</p>
      </div>
      <form className="might-screen might-login-form" onSubmit={submit} noValidate>
        <div className="might-login-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? "is-on" : ""} onClick={() => { setMode("login"); setError(""); }}>Entrar</button>
          <button type="button" role="tab" aria-selected={mode === "signup"} className={mode === "signup" ? "is-on" : ""} onClick={() => { setMode("signup"); setError(""); }}>Criar conta</button>
        </div>
        {mode === "signup" && (
          <>
            <label className="might-label" htmlFor="login-name">Primeiro nome</label>
            <input id="login-name" className="might-input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" placeholder="Ana" />
          </>
        )}
        <label className="might-label" htmlFor="login-email">Email</label>
        <input id="login-email" className="might-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="ana@exemplo.pt" />
        <label className="might-label" htmlFor="login-password">Palavra-passe</label>
        <input id="login-password" className="might-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="Mínimo 6 caracteres" />
        {error && <p className="might-login-error" role="alert">{error}</p>}
        <button className="might-primary-button" type="submit">{mode === "login" ? "Entrar" : "Criar conta e começar"}</button>
        <p className="might-footnote">Só o teu primeiro nome é mostrado a outras pessoas. Os MighTs que recebes ficam privados até aceitares.</p>
      </form>
    </main>
  );
}
