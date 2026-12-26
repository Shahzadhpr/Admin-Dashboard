// Recovery for stale lazy chunks: after a new deploy, an already-open tab
// can request a chunk file that no longer exists ("Failed to fetch
// dynamically imported module"). One controlled auto-refresh fetches the
// fresh index and chunks; a sessionStorage timestamp guards against reload
// loops when the failure persists (then a Persian message is shown instead).

const RELOAD_KEY = "dashboard-chunk-reload-at";
const REDIRECT_KEY = "dashboard-chunk-redirect";
const RELOAD_GUARD_MS = 60_000;

const CHUNK_ERROR_PATTERN =
  /failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed|chunkloaderror|loading chunk [\w-]+ failed/i;

export const isChunkLoadError = (error) =>
  Boolean(error) &&
  (error.name === "ChunkLoadError" ||
    CHUNK_ERROR_PATTERN.test(String(error.message ?? error)));

/**
 * Reloads the page once to pick up fresh chunks. Returns true when a reload
 * was triggered, false when the guard blocked it (a reload already happened
 * within the last minute, so refreshing again would loop).
 */
export const recoverFromStaleChunk = (redirectPath) => {
  try {
    const lastReloadAt = Number(sessionStorage.getItem(RELOAD_KEY)) || 0;
    if (Date.now() - lastReloadAt < RELOAD_GUARD_MS) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
    // The pending navigation has not committed yet, so a plain reload would
    // land back on the previous page; remember the destination instead.
    if (redirectPath) sessionStorage.setItem(REDIRECT_KEY, redirectPath);
  } catch {
    // sessionStorage unavailable (e.g. blocked): still try one refresh,
    // the error boundary remains as the fallback if it keeps failing.
  }
  window.location.reload();
  return true;
};

/** Returns and clears the destination saved before a recovery reload. */
export const consumeChunkRedirect = () => {
  try {
    const redirectPath = sessionStorage.getItem(REDIRECT_KEY);
    sessionStorage.removeItem(REDIRECT_KEY);
    return redirectPath;
  } catch {
    return null;
  }
};
