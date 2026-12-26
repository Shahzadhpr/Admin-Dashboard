// Generic page skeleton shown while a lazy route chunk loads, shaped like
// the destination pages (title bar + stat cards + table rows) so navigation
// never looks frozen and the layout does not jump when the page arrives.
function PageSkeleton() {
  return (
    <div className="container pb-16" role="status" aria-busy="true">
      <span className="sr-only">در حال بارگذاری صفحه…</span>

      <div aria-hidden="true" className="animate-pulse">
        {/* Title bar + action button */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="h-8 w-48 rounded-md bg-zinc-200" />
          <div className="h-9 w-28 rounded-md bg-zinc-200" />
        </div>

        {/* Stat cards */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="rounded-xl border primary-border-color bg-white p-4 shadow-sm"
            >
              <div className="h-4 w-20 rounded bg-zinc-200" />
              <div className="mt-3 h-7 w-14 rounded bg-zinc-200" />
            </div>
          ))}
        </div>

        {/* Table card */}
        <div className="mt-6 rounded-xl border primary-border-color bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="h-6 w-28 rounded bg-zinc-200" />
            <div className="h-10 w-56 max-w-full rounded-lg bg-zinc-200" />
          </div>

          <div className="mt-6 space-y-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="size-9 shrink-0 rounded-full bg-zinc-200" />
                <div className="h-4 w-32 max-w-[40%] rounded bg-zinc-200" />
                <div className="h-4 w-24 max-w-[30%] rounded bg-zinc-200" />
                <div className="ms-auto h-6 w-16 shrink-0 rounded-full bg-zinc-200" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PageSkeleton;
