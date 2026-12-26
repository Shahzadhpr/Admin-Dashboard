import clsx from "clsx"

// One cell, two renderings: a table cell on md+ and a labelled field inside
// the row card below md. `card` picks the card role:
//   "title"   card heading, no label
//   "field"   label + value on one row (default when `label` is given)
//   "text"    label above a full-width value (long text)
//   "actions" row actions, always reachable, 44px touch targets on mobile
//   "hidden"  desktop-only column, omitted from the card
// The desktop rendering is unchanged: the label is md:hidden and every
// card-only class is scoped to max-md.
function Tablecell({ children, label, card }) {
  const role = card ?? (label ? "field" : undefined)

  return (
    <div
      className={clsx(
        "md:line-clamp-1",
        role === "hidden" && "max-md:hidden",
        role === "title" &&
          "max-md:text-[15px] max-md:font-semibold max-md:text-zinc-900",
        role === "field" &&
          "max-md:flex max-md:items-center max-md:justify-between max-md:gap-3",
        role === "text" && "max-md:space-y-1",
        role === "actions" &&
          "max-md:mt-1 max-md:border-t max-md:primary-border-color max-md:pt-2.5 " +
            "max-md:[&_button]:inline-flex max-md:[&_button]:min-h-11 max-md:[&_button]:min-w-11 " +
            "max-md:[&_button]:items-center max-md:[&_button]:justify-center " +
            "max-md:[&_a]:inline-flex max-md:[&_a]:min-h-11 max-md:[&_a]:min-w-11 " +
            "max-md:[&_a]:items-center max-md:[&_a]:justify-center"
      )}
    >
      {(role === "field" || role === "text") && label && (
        <span className="shrink-0 text-zinc-500 md:hidden">{label}</span>
      )}
      <div
        className={clsx(
          "min-w-0",
          // Values wrap instead of truncating on the card, so phone numbers
          // and emails are never cut in the middle.
          role === "field" && "max-md:text-end max-md:[overflow-wrap:anywhere]"
        )}
      >
        {children}
      </div>
    </div>
  )
}

export default Tablecell
