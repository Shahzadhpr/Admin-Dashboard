import clsx from "clsx"
import { HiSearch } from "react-icons/hi"

// Empty state (pattern inspired by vibefarsi.ir's Persian UI copy guidance:
// say what belongs here and what to do next, never a bare «یافت نشد»).
const EmptyState = ({ title, description, actionLabel, onAction, compact = false }) => (
  <div className={clsx("flex flex-col items-center text-center", compact ? "px-4 py-6" : "px-4 py-12")}>
    <span
      className={clsx(
        "flex-center rounded-full bg-teal-500/10 text-teal-600",
        compact ? "size-10 text-lg" : "size-14 text-2xl"
      )}
      aria-hidden="true"
    >
      <HiSearch />
    </span>
    <p className={clsx("font-bold text-zinc-800", compact ? "mt-3 text-sm" : "mt-4")}>{title}</p>
    {description && <p className="mt-1 text-sm leading-6 text-zinc-500">{description}</p>}
    {actionLabel && onAction && (
      <button
        type="button"
        onClick={onAction}
        className="mt-4 cursor-pointer rounded-md border border-teal-600/30 bg-teal-500/5 px-4 py-2 text-sm font-medium text-teal-700 transition-colors hover:bg-teal-500/10"
      >
        {actionLabel}
      </button>
    )}
  </div>
)

// For the searchable/filterable tables: when a search or filter is active,
// the empty state offers clearing both; otherwise it just explains the
// list is still empty.
export const emptyStateProps = (header = {}) => {
  const hasSearch = Boolean(header.searchValue?.trim())
  const hasFilter = Boolean(header.filter && header.filter.value !== "ALL")
  if (!hasSearch && !hasFilter) {
    return { description: "هنوز موردی برای نمایش ثبت نشده است." }
  }
  return {
    description: "با جستجو و فیلتر فعلی موردی پیدا نشد؛ آن‌ها را پاک کنید تا همه موارد نمایش داده شوند.",
    actionLabel: "پاک کردن جستجو و فیلتر",
    onAction: () => {
      header.onSearch?.("")
      header.filter?.onChange("ALL")
    },
  }
}

export default EmptyState
