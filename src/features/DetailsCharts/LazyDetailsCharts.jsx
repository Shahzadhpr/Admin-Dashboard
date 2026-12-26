import { lazy, Suspense, useEffect, useRef, useState } from "react";
import ChunkErrorBoundary from "../../components/common/ChunkErrorBoundary";

// Recharts is the heaviest part of the home page, so the chart chunk is only
// downloaded when its card approaches the viewport. Until then a placeholder
// with the exact card height holds the layout (no shift when it loads).
const DetailsCharts = lazy(() => import("./DetailsCharts"));

function ChartPlaceholder() {
  return (
    <div
      className="bg-white rounded-xl border-2 primary-border-color py-6 px-4 sm:ps-10 my-6 shadow-sm"
      role="status"
      aria-busy="true"
    >
      <span className="sr-only">در حال بارگذاری نمودار…</span>
      <p className="font-IRANSansX text-zinc-900 font-bold text-lg" aria-hidden="true">
        آمار کلی داشبورد
      </p>
      <div className="w-full h-[300px] sm:h-[400px]" aria-hidden="true">
        <div className="size-full animate-pulse rounded-lg bg-zinc-100" />
      </div>
    </div>
  );
}

function LazyDetailsCharts({ counts }) {
  const [isNearViewport, setIsNearViewport] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || typeof IntersectionObserver === "undefined") {
      setIsNearViewport(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      // Start loading slightly before the card scrolls into view.
      { rootMargin: "200px" }
    );
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef}>
      {isNearViewport ? (
        <ChunkErrorBoundary>
          <Suspense fallback={<ChartPlaceholder />}>
            <DetailsCharts counts={counts} />
          </Suspense>
        </ChunkErrorBoundary>
      ) : (
        <ChartPlaceholder />
      )}
    </div>
  );
}

export default LazyDetailsCharts;
