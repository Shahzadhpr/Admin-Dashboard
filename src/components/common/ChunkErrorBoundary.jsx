import { Component, useEffect } from "react";
import { useRouteError } from "react-router";
import { isChunkLoadError, recoverFromStaleChunk } from "../../utils/chunkRecovery";

// Persian fallback shown when a lazy chunk cannot load (stale chunk after a
// deploy) or a page throws, so the user never sees a raw English error page.
export function ChunkErrorMessage({ isStaleChunk }) {
  return (
    <div className="container pb-16">
      <div
        role="alert"
        className="rounded-xl border primary-border-color bg-white p-10 text-center shadow-sm"
      >
        <p className="text-lg font-bold text-zinc-800">
          {isStaleChunk
            ? "نسخه‌ی جدید پنل منتشر شده است و این صفحه به‌روز نیست."
            : "در نمایش این صفحه مشکلی پیش آمد."}
        </p>
        <p className="mt-2 text-sm leading-7 text-zinc-500">
          برای ادامه، صفحه را یک بار تازه‌سازی کنید. اگر مشکل برطرف نشد،
          چند لحظه بعد دوباره تلاش کنید.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 cursor-pointer rounded-md px-5 py-2.5 text-sm text-white primary-bg hover:opacity-90"
        >
          تازه‌سازی صفحه
        </button>
      </div>
    </div>
  );
}

// Route errorElement: a stale chunk triggers one guarded auto-refresh; if
// the guard blocks it (failure persists), the Persian message stays.
export function RouteChunkError() {
  const error = useRouteError();
  const isStaleChunk = isChunkLoadError(error);

  useEffect(() => {
    console.error(error);
    if (isStaleChunk) recoverFromStaleChunk();
  }, [error, isStaleChunk]);

  return <ChunkErrorMessage isStaleChunk={isStaleChunk} />;
}

// Boundary for lazy components inside a page (e.g. the home chart), with
// the same one-refresh recovery and Persian fallback.
class ChunkErrorBoundary extends Component {
  state = { hasError: false, isStaleChunk: false };

  static getDerivedStateFromError(error) {
    return { hasError: true, isStaleChunk: isChunkLoadError(error) };
  }

  componentDidCatch(error) {
    console.error(error);
    if (isChunkLoadError(error)) recoverFromStaleChunk();
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return <ChunkErrorMessage isStaleChunk={this.state.isStaleChunk} />;
  }
}

export default ChunkErrorBoundary;
