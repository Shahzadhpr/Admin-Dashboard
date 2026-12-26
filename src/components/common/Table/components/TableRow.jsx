// Below md each row is a card (title + key fields + actions, see Tablecell);
// on md+ it is the same flex table row as before.
function TableRow({ children }) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border primary-border-color bg-zinc-50/70 p-3.5 text-sm shadow-sm md:flex-1 md:flex-row md:items-center md:gap-0 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:even:bg-zinc-100 md:*:flex md:*:min-h-14 md:*:flex-1 md:*:shrink md:*:items-center md:*:px-3 md:*:py-2">
      {children}
    </div>
  )
}

export default TableRow
