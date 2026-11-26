import { useEffect, useMemo, useRef, useState } from "react";

/* ───────── Constantes partilhadas (Step4 importa daqui) ───────── */
export const UNLOCK_AT = 3;
export const CIRCLES = ["Família", "Amigos", "Colegas", "Escola", "Comunidade", "Clientes"];
export const DIMS = [
  { key: "personalidade", label: "Cabeça · Personalidade", short: "Personalidade", color: "#E3B7D6" },
  { key: "poder", label: "Braços · Poder", short: "Poder", color: "#A7CDF3" },
  { key: "caracter", label: "Corpo · Carácter", short: "Carácter", color: "#FFE5C7" },
];
export const BRAND = { navy: "#1C1E28", cyan: "#753065", pink: "#144B86", lime: "#A7CDF3", light: "#FFE5C7", grey: "#747780" };

/* Peso = contagem ÷ total na dimensão. Só conta MighTs aceites. */
export function computeAllMight(mights, circle = "Todos") {
  const accepted = mights.filter(
    (m) => m.status === "accepted" && (circle === "Todos" || m.circle === circle)
  );
  const out = {};
  DIMS.forEach(({ key }) => {
    const counts = {};
    accepted.forEach((m) => {
      const t = m.tags?.[key];
      if (t) counts[t] = (counts[t] || 0) + 1;
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    out[key] = Object.entries(counts)
      .map(([tag, count]) => ({ tag, count, weight: total ? count / total : 0 }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
  });
  return { dims: out, count: accepted.length };
}

/* ───────── Dados fictícios (só usados se não passares props) ───────── */
const DEMO_SELF = { personalidade: "Curiosa", poder: "Organizar", caracter: "Íntegra" };
const DEMO_MIGHTS = [
  { id: "m1", fromName: "Marta", circle: "Amigos", status: "pending", tags: { personalidade: "Curiosa", poder: "Comunicar", caracter: "Leal" } },
  { id: "m2", fromName: "João", circle: "Colegas", status: "pending", tags: { personalidade: "Empática", poder: "Organizar", caracter: "Íntegra" } },
  { id: "m3", fromName: "Inês", circle: "Família", status: "pending", tags: { personalidade: "Curiosa", poder: "Organizar", caracter: "Persistente" } },
  { id: "m4", fromName: "Rui", circle: "Escola", status: "pending", tags: { personalidade: "Resiliente", poder: "Programar", caracter: "Íntegra" } },
  { id: "m5", fromName: "Sofia", circle: "Colegas", status: "pending", tags: { personalidade: "Curiosa", poder: "Comunicar", caracter: "Íntegra" } },
];

/* ───────── Componente ─────────
Props (todas opcionais):
  selfMight      { personalidade, poder, caracter }  → tags do Self MighT (passo 1)
  initialMights  [{ id, fromName, circle, status, tags }]  → MighTs recebidos (passo 2)
  onChange(mights)   → chamado sempre que aceitas/recusas (guarda no estado global)
  onNext(mights)     → botão "Descarregar o MighT Card" (passo 4)
*/
export default function Step3Profile({ selfMight = DEMO_SELF, initialMights = DEMO_MIGHTS, onChange, onNext }) {
  const [mights, setMights] = useState(initialMights);
  const [circle, setCircle] = useState("Todos");
  const [burst, setBurst] = useState(false);

  const acceptedCount = mights.filter((m) => m.status === "accepted").length;
  const unlocked = acceptedCount >= UNLOCK_AT;
  const pending = mights.filter((m) => m.status === "pending");
  const wasUnlocked = useRef(unlocked);

  // Animação só na transição bloqueado → desbloqueado
  useEffect(() => {
    if (unlocked && !wasUnlocked.current) {
      setBurst(true);
      const t = setTimeout(() => setBurst(false), 2600);
      wasUnlocked.current = true;
      return () => clearTimeout(t);
    }
    wasUnlocked.current = unlocked;
  }, [unlocked]);

  const setStatus = (id, status) => {
    setMights((prev) => {
      const next = prev.map((m) => (m.id === id ? { ...m, status } : m));
      onChange?.(next);
      return next;
    });
  };

  const all = useMemo(() => computeAllMight(mights, circle), [mights, circle]);
  const circlesWithData = useMemo(
    () => CIRCLES.filter((c) => mights.some((m) => m.status === "accepted" && m.circle === c)),
    [mights]
  );

  return (
    <div style={S.page}>
      <style>{CSS}</style>

      <p style={S.eyebrow}>PASSO 3 · PERFIL E ALL MIGHT</p>
      <h1 style={S.h1}>Agora é uma questão de tempo<span style={{ color: BRAND.cyan }}>.</span></h1>

      {/* Selo de confiança */}
      <div style={S.seal} role="note">
        <span style={S.lock}>🔒</span>
        <div>
          <strong>Privado até aceitares</strong> <span style={{ opacity: 0.5 }}>•</span> Apenas primeiro nome
          <div style={S.sealSub}>Nada fica público sem o teu consentimento.</div>
        </div>
      </div>

      {/* Progresso do desbloqueio */}
      <div style={S.card}>
        <div style={S.rowBetween}>
          <strong>{unlocked ? "All MighT desbloqueado" : "Desbloqueia o teu All MighT"}</strong>
          <span style={S.counter}>{Math.min(acceptedCount, UNLOCK_AT)}/{UNLOCK_AT}</span>
        </div>
        <div style={S.dots}>
          {Array.from({ length: UNLOCK_AT }).map((_, i) => (
            <div key={i} style={{ ...S.dot, ...(i < acceptedCount ? S.dotOn : {}) }}>{i < acceptedCount ? "✓" : i + 1}</div>
          ))}
        </div>
        {!unlocked && (
          <p style={S.muted}>
            Aceita {UNLOCK_AT - acceptedCount} MighT{UNLOCK_AT - acceptedCount > 1 ? "s" : ""} para ver como os outros te veem.
          </p>
        )}
      </div>

      {/* Caixa de entrada */}
      <h2 style={S.h2}>Caixa de entrada {pending.length > 0 && <span style={S.badge}>{pending.length}</span>}</h2>
      {pending.length === 0 && <p style={S.muted}>Sem MighTs por responder. Pede a mais pessoas (passo 2).</p>}
      {pending.map((m) => (
        <div key={m.id} style={S.inbox} className="m-slide">
          <div style={S.rowBetween}>
            <div>
              <strong>{m.fromName}</strong> <span style={S.circleTag}>{m.circle}</span>
            </div>
            <span style={S.privateTag}>🔒 Privado</span>
          </div>
          <p style={S.muted}>enviou-te um MighT. Só vês as tags depois de decidir.</p>
          <div style={S.tagRow}>
            {DIMS.map((d) => (
              <span key={d.key} style={{ ...S.tag, borderColor: d.color }}>{m.tags[d.key]}</span>
            ))}
          </div>
          <div style={S.actions}>
            <button style={S.btnDecline} onClick={() => setStatus(m.id, "declined")} aria-label={`Recusar MighT de ${m.fromName}`}>Recusar</button>
            <button style={S.btnAccept} onClick={() => setStatus(m.id, "accepted")} aria-label={`Aceitar MighT de ${m.fromName}`}>Aceitar</button>
          </div>
        </div>
      ))}

      {/* Resolvidos (com opção de desfazer) */}
      {mights.some((m) => m.status !== "pending") && (
        <div style={S.resolved}>
          {mights.filter((m) => m.status !== "pending").map((m) => (
            <button key={m.id} style={S.resolvedChip} onClick={() => setStatus(m.id, "pending")} title="Desfazer">
              {m.status === "accepted" ? "✓" : "✕"} {m.fromName} <span style={{ opacity: 0.5 }}>↺</span>
            </button>
          ))}
        </div>
      )}

      {/* Perfil */}
      <h2 style={S.h2}>O teu All MighT</h2>
      <div style={{ position: "relative" }}>
        {burst && <Burst />}
        <div style={{ ...S.card, ...(unlocked ? {} : S.locked) }} className={burst ? "m-pop" : ""}>
          {/* Filtro por círculo */}
          <div style={S.filters} role="tablist" aria-label="Filtrar por círculo">
            {["Todos", ...circlesWithData].map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={circle === c}
                onClick={() => setCircle(c)}
                style={{ ...S.filter, ...(circle === c ? S.filterOn : {}) }}
              >
                {c}
              </button>
            ))}
          </div>

          <div style={S.compareHead}>
            <span>Self MighT</span>
            <span>All MighT {all.count > 0 && <em style={S.em}>({all.count})</em>}</span>
          </div>

          {DIMS.map((d) => {
            const self = selfMight?.[d.key];
            const list = all.dims[d.key].slice(0, 3);
            const selfInAll = all.dims[d.key].find((x) => x.tag === self);
            return (
              <div key={d.key} style={S.dimBlock}>
                <div style={{ ...S.dimLabel, color: BRAND.navy }}>
                  <span style={{ ...S.dimDot, background: d.color }} /> {d.label}
                </div>
                <div style={S.compareGrid}>
                  <div>
                    <span style={{ ...S.selfChip, background: d.color }}>{self || "—"}</span>
                    <div style={S.verdict}>
                      {selfInAll
                        ? `${Math.round(selfInAll.weight * 100)}% dos outros concordam`
                        : all.count
                        ? "Os outros viram outra coisa"
                        : ""}
                    </div>
                  </div>
                  <div>
                    {list.length === 0 && <span style={S.muted}>sem dados</span>}
                    {list.map((x) => (
                      <div key={x.tag} style={S.barRow}>
                        <div style={S.barTop}>
                          <span style={{ fontWeight: x.tag === self ? 700 : 500 }}>{x.tag}{x.tag === self && " ★"}</span>
                          <span style={S.pct}>{Math.round(x.weight * 100)}%</span>
                        </div>
                        <div style={S.barBg}>
                          <div style={{ ...S.barFill, width: `${x.weight * 100}%`, background: d.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          {!unlocked && (
            <div style={S.lockOverlay}>
              <div style={{ fontSize: 28 }}>🔒</div>
              <strong>{acceptedCount}/{UNLOCK_AT} MighTs aceites</strong>
              <span style={S.muted}>Aceita mais para desbloquear</span>
            </div>
          )}
        </div>
      </div>

      <button
        style={{ ...S.cta, ...(unlocked ? {} : S.ctaOff) }}
        disabled={!unlocked}
        onClick={() => onNext?.(mights)}
      >
        {unlocked ? "Descarregar o MighT Card →" : `Faltam ${UNLOCK_AT - acceptedCount} MighTs aceites`}
      </button>
    </div>
  );
}

/* Animação de desbloqueio: anéis + confetti em CSS puro */
function Burst() {
  const colors = [BRAND.cyan, BRAND.pink, BRAND.lime];
  return (
    <div style={S.burst} aria-hidden>
      <div className="m-ring" /><div className="m-ring m-ring2" />
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (i / 22) * Math.PI * 2;
        return (
          <span
            key={i}
            className="m-conf"
            style={{
              background: colors[i % 3],
              ["--dx"]: `${Math.cos(a) * (110 + (i % 4) * 30)}px`,
              ["--dy"]: `${Math.sin(a) * (110 + (i % 3) * 30)}px`,
              animationDelay: `${(i % 5) * 40}ms`,
            }}
          />
        );
      })}
      <div className="m-unlock-text">🔓 All MighT desbloqueado!</div>
    </div>
  );
}

/* ───────── Estilos ───────── */
const CSS = `
@keyframes mSlide{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes mPop{0%{transform:scale(.96)}50%{transform:scale(1.03)}100%{transform:scale(1)}}
@keyframes mRing{0%{transform:translate(-50%,-50%) scale(.2);opacity:.9}100%{transform:translate(-50%,-50%) scale(3.2);opacity:0}}
@keyframes mConf{0%{transform:translate(-50%,-50%) scale(1);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.3) rotate(260deg);opacity:0}}
@keyframes mText{0%{opacity:0;transform:translate(-50%,-30%) scale(.8)}20%{opacity:1;transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0}}
.m-slide{animation:mSlide .35s ease both}
.m-pop{animation:mPop .6s ease}
.m-ring{position:absolute;left:50%;top:40%;width:120px;height:120px;border-radius:50%;border:4px solid ${BRAND.cyan};animation:mRing 1.4s ease-out forwards;pointer-events:none}
.m-ring2{border-color:${BRAND.pink};animation-delay:.25s}
.m-conf{position:absolute;left:50%;top:40%;width:9px;height:9px;border-radius:2px;animation:mConf 1.6s ease-out forwards;pointer-events:none}
.m-unlock-text{position:absolute;left:50%;top:40%;background:${BRAND.navy};color:#fff;padding:10px 16px;border-radius:999px;font-weight:700;font-size:15px;white-space:nowrap;animation:mText 2.4s ease forwards;box-shadow:0 8px 24px rgba(15,25,56,.35)}
button{font-family:inherit;cursor:pointer}
button:disabled{cursor:not-allowed}
@media (prefers-reduced-motion:reduce){.m-slide,.m-pop,.m-ring,.m-conf,.m-unlock-text{animation:none!important}}
`;

const S = {
  page: { maxWidth: 480, margin: "0 auto", padding: "20px 16px 40px", fontFamily: '"Mona Sans", system-ui, -apple-system, Segoe UI, sans-serif', color: BRAND.navy, background: "#fff", minHeight: "100vh", boxSizing: "border-box" },
  eyebrow: { fontSize: 11, letterSpacing: 2, fontWeight: 700, color: "#753065", margin: "0 0 4px" },
  h1: { fontSize: 28, lineHeight: 1.1, margin: "0 0 14px", fontWeight: 800 },
  h2: { fontSize: 17, margin: "24px 0 10px", fontWeight: 800, display: "flex", alignItems: "center", gap: 8 },
  seal: { display: "flex", gap: 10, alignItems: "center", background: BRAND.navy, color: "#fff", borderRadius: 14, padding: "12px 14px", fontSize: 14, marginBottom: 14 },
  sealSub: { fontSize: 12, opacity: 0.7, marginTop: 2 },
  lock: { fontSize: 20 },
  card: { position: "relative", background: "#fff", border: "1px solid #E3E6EE", borderRadius: 16, padding: 14, boxShadow: "0 2px 10px rgba(15,25,56,.05)" },
  locked: { filter: "grayscale(.4)", opacity: 0.95 },
  lockOverlay: { position: "absolute", inset: 0, borderRadius: 16, background: "rgba(255,255,255,.82)", backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, textAlign: "center" },
  rowBetween: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 },
  counter: { background: BRAND.light, borderRadius: 999, padding: "2px 10px", fontWeight: 700, fontSize: 13 },
  dots: { display: "flex", gap: 8, margin: "12px 0 4px" },
  dot: { flex: 1, height: 34, borderRadius: 10, background: "#EEF0F5", display: "grid", placeItems: "center", fontWeight: 700, color: "#9AA0B4", transition: "all .3s" },
  dotOn: { background: BRAND.lime, color: BRAND.navy },
  muted: { color: BRAND.grey, fontSize: 13, margin: "6px 0 0" },
  badge: { background: BRAND.pink, color: "#fff", borderRadius: 999, fontSize: 12, padding: "1px 8px" },
  inbox: { border: "1px solid #E3E6EE", borderRadius: 16, padding: 14, marginBottom: 10, background: "#FAFBFD" },
  circleTag: { fontSize: 11, background: BRAND.light, borderRadius: 999, padding: "2px 8px", marginLeft: 6, fontWeight: 600 },
  privateTag: { fontSize: 11, color: BRAND.grey },
  tagRow: { display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0" },
  tag: { border: "2px solid", borderRadius: 999, padding: "3px 10px", fontSize: 13, fontWeight: 600, background: "#fff" },
  actions: { display: "flex", gap: 8 },
  btnAccept: { flex: 2, minHeight: 46, border: 0, borderRadius: 12, background: BRAND.lime, color: BRAND.navy, fontWeight: 800, fontSize: 15 },
  btnDecline: { flex: 1, minHeight: 46, border: "1.5px solid #C9CEDC", borderRadius: 12, background: "#fff", color: BRAND.grey, fontWeight: 700, fontSize: 14 },
  resolved: { display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 },
  resolvedChip: { border: "1px solid #E3E6EE", background: "#fff", borderRadius: 999, padding: "4px 10px", fontSize: 12, color: BRAND.grey },
  filters: { display: "flex", gap: 6, overflowX: "auto", paddingBottom: 8, marginBottom: 8 },
  filter: { flex: "0 0 auto", border: "1.5px solid #D5D9E6", background: "#fff", borderRadius: 999, padding: "6px 12px", fontSize: 13, fontWeight: 600, color: BRAND.navy },
  filterOn: { background: BRAND.navy, color: "#fff", borderColor: BRAND.navy },
  compareHead: { display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 12, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", fontWeight: 700, color: BRAND.grey, marginBottom: 6 },
  em: { fontStyle: "normal", opacity: 0.7 },
  dimBlock: { borderTop: "1px solid #EEF0F5", padding: "12px 0 4px" },
  dimLabel: { fontSize: 13, fontWeight: 700, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 },
  dimDot: { width: 10, height: 10, borderRadius: "50%", display: "inline-block" },
  compareGrid: { display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 12, alignItems: "start" },
  selfChip: { display: "inline-block", borderRadius: 999, padding: "5px 12px", fontWeight: 800, fontSize: 14, color: BRAND.navy },
  verdict: { fontSize: 11, color: BRAND.grey, marginTop: 6, lineHeight: 1.3 },
  barRow: { marginBottom: 8 },
  barTop: { display: "flex", justifyContent: "space-between", fontSize: 13 },
  pct: { color: BRAND.grey, fontVariantNumeric: "tabular-nums" },
  barBg: { height: 8, background: "#EEF0F5", borderRadius: 99, overflow: "hidden", marginTop: 3 },
  barFill: { height: "100%", borderRadius: 99, transition: "width .6s ease" },
  cta: { width: "100%", minHeight: 52, marginTop: 22, border: 0, borderRadius: 14, background: BRAND.navy, color: "#fff", fontWeight: 800, fontSize: 16 },
  ctaOff: { background: "#C9CEDC", color: "#fff" },
  burst: { position: "absolute", inset: 0, zIndex: 5, pointerEvents: "none", overflow: "visible" },
};
