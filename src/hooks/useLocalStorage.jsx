import { useCallback, useState } from "react"

const useLocalStorage = (key, defaultValue) => {

    const [state, setState] = useState(() => {
        try {
            const value = localStorage.getItem(key)
            if (value === null) return defaultValue
            try {
                return JSON.parse(value)
            } catch {
                // Older values were stored as plain strings.
                return value
            }
        } catch {
            return defaultValue
        }
    })

    const setValue = useCallback((value) => {
        setState((prev) => {
            const next = typeof value === "function" ? value(prev) : value
            try {
                localStorage.setItem(key, JSON.stringify(next))
            } catch {
                // Storage may be unavailable; state still updates.
            }
            return next
        })
    }, [key])

    return [state, setValue]
}

export default useLocalStorage
