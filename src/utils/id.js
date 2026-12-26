// crypto.randomUUID is only available in secure contexts; fall back gracefully.
export const createId = () =>
  globalThis.crypto?.randomUUID?.() ??
  `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
