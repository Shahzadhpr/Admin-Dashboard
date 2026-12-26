// Loading skeleton / Persian error state for API-backed sections.
export function ApiLoading({ rows = 5 }) {
  return (
    <div aria-busy="true" aria-label="در حال دریافت اطلاعات از سرور" className="space-y-3 py-2">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="h-14 animate-pulse rounded-xl bg-zinc-200/70" />
      ))}
    </div>
  );
}

export function ApiError({ message, onRetry }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-8 text-center">
      <p className="text-sm font-semibold text-red-600">دریافت اطلاعات از سرور ناموفق بود</p>
      <p className="text-sm text-red-500">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="min-h-11 cursor-pointer rounded-md bg-red-500 px-5 text-sm text-white transition-all duration-150 hover:opacity-90"
      >
        تلاش دوباره
      </button>
    </div>
  );
}

// Non-blocking warning: sample data is showing because the API failed.
export function ApiWarning({ message, onRetry }) {
  return (
    <div role="alert" className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
      <p className="text-sm text-amber-700">
        ارتباط با سرور برقرار نشد؛ داده‌های نمونه نمایش داده می‌شوند. {message}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="min-h-11 cursor-pointer rounded-md bg-amber-500 px-4 text-sm text-white transition-all duration-150 hover:opacity-90"
      >
        تلاش دوباره
      </button>
    </div>
  );
}
