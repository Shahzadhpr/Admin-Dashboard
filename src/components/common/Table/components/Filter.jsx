import { HiFilter } from "react-icons/hi"

function Filter({value, onChange, options = []}) {
  if (!options.length) return null
  return (
    <label className="flex gap-1 items-center">
      <HiFilter className="shrink-0" />
      <select
        aria-label="فیلتر"
        className="bg-transparent text-sm outline-none cursor-pointer max-w-32"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  )
}

export default Filter
