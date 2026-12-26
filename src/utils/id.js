// crypto.randomUUID is only available in secure contexts; fall back gracefully.
export const createId = () =>
  globalThis.crypto?.randomUUID?.() ??
  `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

// Human-readable id for tables: numeric API ids as-is, sample ids by suffix.
export const displayId = (id) => {
  const match = String(id).match(/(\d+)$/);
  return match ? Number(match[1]).toLocaleString("fa-IR") : String(id);
};
