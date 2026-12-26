import { HiSearch } from "react-icons/hi"

function Search({value = "", onChange, placeholder = "جستجو کنید"}) {
  return (
    <label className="flex items-center gap-1 min-w-0">
      <input
        className="focus-within:outline-none placeholder:text-sm bg-transparent w-full min-w-0"
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <HiSearch className="shrink-0" />
    </label>
  )
}

export default Search
