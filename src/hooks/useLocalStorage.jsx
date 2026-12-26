import { useCallback, useRef, useState } from "react"

const isQuotaError = (error) =>
    error?.name === "QuotaExceededError" ||
    error?.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
    error?.code === 22 ||
    error?.code === 1014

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

    // Mirrors the latest committed value so the setter can compute the next
    // value (and try persisting it) synchronously.
    const valueRef = useRef(state)

    // Returns false only when storage is full: the change is then NOT
    // committed, so callers can surface an explicit error instead of
    // silently losing data on reload. Other storage failures (unavailable
    // storage) keep the previous behaviour: state still updates.
    const setValue = useCallback((value) => {
        const next = typeof value === "function" ? value(valueRef.current) : value
        try {
            localStorage.setItem(key, JSON.stringify(next))
        } catch (error) {
            if (isQuotaError(error)) return false
        }
        valueRef.current = next
        setState(next)
        return true
    }, [key])

    return [state, setValue]
}

export default useLocalStorage
