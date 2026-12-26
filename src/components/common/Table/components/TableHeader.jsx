import Filter from "../components/Filter"
import Search from "../components/Search"

function TableHeader({header}) {

    const Buttons = header.Buttons;
    const hasTools = typeof header.onSearch === "function" || header.filter?.options?.length

    return (
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 min-h-[64px]">
        <p className="text-xl">
          <strong className="text-sm sm:text-base md:text-lg lg:text-xl">
             {header.title}
          </strong>
        </p>

      {typeof Buttons === 'function' ? (<div className="flex items-center gap-2">{<Buttons/>}</div>)
        : hasTools ? (<div className="flex flex-wrap text-gray-500 *:min-h-10 *:bg-gradient-to-t *:from-zinc-50 *:select-none *:focus-within:ring-4 *:duration-150 *:focus-within:ring-teal-500/20 *:border *:primary-border-color *:rounded-md *:px-3 items-center gap-2 sm:gap-3">
            <Filter {...header.filter} />
            {typeof header.onSearch === "function" && (
              <Search value={header.searchValue} onChange={header.onSearch} placeholder={header.searchPlaceholder} />
            )}
          </div>)
        : null
      }

      </div>
    )
}

export default TableHeader
