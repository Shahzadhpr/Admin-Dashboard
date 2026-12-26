import { useCallback, useState } from "react"

const useToggle = (value = false) => {
  const [state, setState] = useState(value)

  const toggle = useCallback(() => {
    setState((prev) => !prev)
  }, [])

  return [state, toggle, setState]
}

export default useToggle
