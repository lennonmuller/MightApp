import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image"; // npm i html-to-image
import { BRAND, DIMS, computeAllMight } from "./Step3Profile";

/* Formatos reais de exportação (px) */
const FORMATS = {
  portrait: { label: "Retrato", w: 1080, h: 1350 },
  linkedin: { label: "LinkedIn", w: 1200, h: 627 },
};

const DEMO_PROFILE = {
  name: "Ana",
  tagline: "Curiosa por natureza, organiza o caos e leva a equipa consigo.",
  figureSrc: null, // URL/dataURL da figura da Designer; null = figura de reserva
};
const DEMO_MIGHTS = [
  { id: "a", circle: "Amigos", status: "accepted", tags: { personalidade: "Curiosa", poder: "Comunicar", caracter: "Leal" } },
  { id: "b", circle: "Colegas", status: "accepted", tags: { personalidade: "Empática", poder: "Organizar", caracter: "Íntegra" } },
  { id: "c", circle: "Família", status: "accepted", tags: { personalidade: "Curiosa", poder: "Organizar", caracter: "Persistente" } },
];

/*
Props:
  profile { name, tagline, figureSrc }   → da Designer / passo 1
  mights  [..]                           → os mesmos MighTs do Step3 (só os aceites contam)
  onBack()                               → voltar ao passo 3
  onNext()                               → ir para o passo 5 (Descobrir)
*/
export default function Step4Card({ profile = DEMO_PROFILE, mights = DEMO_MIGHTS, onBack, onNext }) {
  const [format, setFormat] = useState("portrait");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const cardRef = useRef(null);
  const boxRef = useRef(null);
  const [scale, setScale] = useState(0.3);

  const f = FORMATS[format];
  const all = useMemo(() => computeAllMight(mights), [mights]);
  const circles = useMemo(
    () => [...new Set(mights.filter((m) => m.status === "accepted").map((m) => m.circle))],
    [mights]
  );

  // Escala o cartão (tamanho real) para caber no ecrã do telemóvel
  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / f.w);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [f.w]);

  const download = async () => {
    if (!cardRef.current) return;
    setBusy(true);
    setMsg("");
    try {
      if (document.fonts?.ready) await document.fonts.ready;
      const dataUrl = await toPng(cardRef.current, {
        width: f.w,
        height: f.h,
        pixelRatio: 1,
        cacheBust: true,
        style: { transform: "none", margin: 0 }, // anula o scale do preview
      });
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `might-card-${(profile.name || "eu").toLowerCase()}-${format}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setMsg("✓ PNG descarregado");
    } catch (e) {
      console.error(e);
      setMsg("Não foi possível gerar o PNG. Tenta outra vez.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={S.page}>
      <p style={S.eyebrow}>PASSO 4 · MIGHT CARD</p>
      <h1 style={S.h1}>Tu, pelos olhos dos outros<span style={{ color: BRAND.cyan }}>.</span></h1>

      <div style={S.toggle} role="tablist" aria-label="Formato do cartão">
        {Object.entries(FORMATS).map(([k, v]) => (
          <button
            key={k}
            role="tab"
            aria-selected={format === k}
            onClick={() => setFormat(k)}
            style={{ ...S.tab, ...(format === k ? S.tabOn : {}) }}
          >
            {v.label}
            <small style={{ display: "block", fontWeight: 500, opacity: 0.7 }}>{v.w}×{v.h}</small>
          </button>
        ))}
      </div>

      {/* Preview escalado; o nó real (cardRef) tem sempre o tamanho de exportação */}
      <div ref={boxRef} style={{ ...S.previewBox, height: f.h * scale }}>
        <div style={{ width: f.w, height: f.h, transform: `scale(${scale})`, transformOrigin: "top left" }}>
          <div ref={cardRef} style={{ width: f.w, height: f.h }}>
            {format === "portrait"
              ? <CardPortrait profile={profile} all={all} circles={circles} />
              : <CardLinkedIn profile={profile} all={all} circles={circles} />}
          </div>
        </div>
      </div>

      <button style={S.cta} onClick={download} disabled={busy}>
        {busy ? "A gerar…" : "⬇ Descarregar PNG"}
      </button>
      <div role="status" style={S.msg}>{msg}</div>

      <div style={S.nav}>
        {onBack && <button style={S.ghost} onClick={onBack}>← Voltar</button>}
        {onNext && <button style={S.next} onClick={onNext}>Descobrir pessoas como tu →</button>}
      </div>
    </div>
  );
}

/* ───────── Cartões (desenhados em px reais) ───────── */
const topTags = (all, key, n = 3) => all.dims[key].slice(0, n);

function TagChips({ list, color, size }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: size * 0.4 }}>
      {list.length === 0 && <span style={{ fontSize: size, color: "#8A91A8" }}>—</span>}
      {list.map((x) => (
        <span key={x.tag} style={{ background: color, color: BRAND.navy, fontWeight: 800, fontSize: size, padding: `${size * 0.3}px ${size * 0.8}px`, borderRadius: 999 }}>
          {x.tag} <span style={{ opacity: 0.6, fontWeight: 600 }}>{Math.round(x.weight * 100)}%</span>
        </span>
      ))}
    </div>
  );
}

function Figure({ src, size }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: BRAND.light, display: "grid", placeItems: "center", flex: "0 0 auto" }}>
      {src ? (
        <img src={src} alt="" crossOrigin="anonymous" style={{ width: "82%", height: "82%", objectFit: "contain", filter: "drop-shadow(0 12px 18px rgba(15,25,56,.3))" }} />
      ) : (
        <svg viewBox="0 0 100 110" style={{ width: "62%", height: "62%" }}>
          <path d="M50 4c20 0 34 14 34 32 6 4 10 12 10 22 0 18-6 30-12 40-4 6-8 8-14 8H32c-6 0-10-2-14-8C12 88 6 76 6 58c0-10 4-18 10-22C16 18 30 4 50 4z" fill="#1E4FA3" stroke="#fff" strokeWidth="4" />
          <path d="M50 52c-9-9-22-1-22 9 0 10 22 22 22 22s22-12 22-22c0-10-13-18-22-9z" fill={BRAND.pink} />
          <circle cx="50" cy="12" r="5" fill="none" stroke={BRAND.lime} strokeWidth="3" />
        </svg>
      )}
    </div>
  );
}

function Brand({ size }) {
  return (
    <div style={{ fontWeight: 900, fontSize: size, letterSpacing: size * 0.05, color: BRAND.navy }}>
      Migh<span style={{ color: BRAND.cyan }}>T</span>
    </div>
  );
}

const cardBase = { boxSizing: "border-box", background: "#fff", fontFamily: '"Mona Sans", system-ui, -apple-system, Segoe UI, sans-serif', color: BRAND.navy, position: "relative", overflow: "hidden", width: "100%", height: "100%" };

function CardPortrait({ profile, all, circles }) {
  return (
    <div style={{ ...cardBase, padding: 80, display: "flex", flexDirection: "column" }}>
      <div style={{ position: "absolute", right: -220, top: -220, width: 620, height: 620, borderRadius: "50%", background: BRAND.light }} />
      <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Brand size={54} />
        <span style={{ fontSize: 26, fontWeight: 700, color: BRAND.grey }}>{all.count} MighTs aceites</span>
      </div>
      <div style={{ position: "relative", display: "flex", gap: 44, alignItems: "center", marginTop: 50 }}>
        <Figure src={profile.figureSrc} size={340} />
        <div>
          <div style={{ fontSize: 84, fontWeight: 900, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 34, lineHeight: 1.3, marginTop: 18, color: BRAND.grey }}>“{profile.tagline}”</div>
        </div>
      </div>
      <div style={{ position: "relative", marginTop: 60, display: "flex", flexDirection: "column", gap: 34 }}>
        {DIMS.map((d) => (
          <div key={d.key}>
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", marginBottom: 14, color: BRAND.grey }}>{d.label}</div>
            <TagChips list={topTags(all, d.key)} color={d.color} size={34} />
          </div>
        ))}
      </div>
      <div style={{ marginTop: "auto", position: "relative" }}>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 3, color: BRAND.grey, marginBottom: 12 }}>VISTO POR</div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {circles.map((c) => (
            <span key={c} style={{ border: `3px solid ${BRAND.navy}`, borderRadius: 999, padding: "6px 22px", fontSize: 26, fontWeight: 700 }}>{c}</span>
          ))}
        </div>
        <div style={{ marginTop: 30, fontSize: 22, letterSpacing: 4, fontWeight: 800 }}>HACK TALENT DEBT.</div>
      </div>
    </div>
  );
}

function CardLinkedIn({ profile, all, circles }) {
  return (
    <div style={{ ...cardBase, padding: 56, display: "flex", gap: 48, alignItems: "center" }}>
      <div style={{ position: "absolute", left: -180, top: -180, width: 560, height: 560, borderRadius: "50%", background: BRAND.light }} />
      <div style={{ position: "relative" }}><Figure src={profile.figureSrc} size={340} /></div>
      <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Brand size={36} />
          <span style={{ fontSize: 20, fontWeight: 700, color: BRAND.grey }}>{all.count} MighTs · {circles.join(" · ")}</span>
        </div>
        <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1 }}>{profile.name}</div>
        <div style={{ fontSize: 26, color: BRAND.grey, lineHeight: 1.3 }}>“{profile.tagline}”</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 6 }}>
          {DIMS.map((d) => (
            <div key={d.key} style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ width: 150, fontSize: 18, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", color: BRAND.grey }}>{d.short}</span>
              <TagChips list={topTags(all, d.key, 2)} color={d.color} size={24} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────── Estilos da página ───────── */
const S = {
  page: { maxWidth: 480, margin: "0 auto", padding: "20px 16px 40px", fontFamily: '"Mona Sans", system-ui, -apple-system, Segoe UI, sans-serif', color: BRAND.navy, background: "#fff", minHeight: "100vh", boxSizing: "border-box" },
  eyebrow: { fontSize: 11, letterSpacing: 2, fontWeight: 700, color: "#0E8A9E", margin: "0 0 4px" },
  h1: { fontSize: 28, lineHeight: 1.1, margin: "0 0 16px", fontWeight: 800 },
  toggle: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 },
  tab: { minHeight: 52, border: "1.5px solid #D5D9E6", background: "#fff", borderRadius: 12, fontWeight: 700, fontSize: 15, color: BRAND.navy, fontFamily: "inherit", cursor: "pointer" },
  tabOn: { background: BRAND.navy, color: "#fff", borderColor: BRAND.navy },
  previewBox: { width: "100%", overflow: "hidden", borderRadius: 14, border: "1px solid #E3E6EE", boxShadow: "0 8px 28px rgba(15,25,56,.14)", background: "#fff" },
  cta: { width: "100%", minHeight: 54, marginTop: 18, border: 0, borderRadius: 14, background: BRAND.lime, color: BRAND.navy, fontWeight: 800, fontSize: 16, fontFamily: "inherit", cursor: "pointer" },
  msg: { minHeight: 22, textAlign: "center", fontSize: 13, color: BRAND.grey, marginTop: 8 },
  nav: { display: "flex", gap: 8, marginTop: 10 },
  ghost: { flex: 1, minHeight: 48, border: "1.5px solid #C9CEDC", background: "#fff", borderRadius: 12, fontWeight: 700, color: BRAND.grey, fontFamily: "inherit", cursor: "pointer" },
  next: { flex: 2, minHeight: 48, border: 0, background: BRAND.navy, color: "#fff", borderRadius: 12, fontWeight: 800, fontFamily: "inherit", cursor: "pointer" },
};
