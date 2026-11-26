// Persistência por conta (demo): localStorage do browser, chave por email.
// Em produção isto passa para a API + PostgreSQL.
import { useEffect, useState } from "react";

export function usePersisted(email, key, initial) {
  const storageKey = `might-data:${email}:${key}`;
  const [value, setValue] = useState(() => {
    try { const raw = localStorage.getItem(storageKey); return raw ? JSON.parse(raw) : initial; } catch { return initial; }
  });
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(value)); } catch { /* sem storage */ }
  }, [storageKey, value]);
  return [value, setValue];
}
