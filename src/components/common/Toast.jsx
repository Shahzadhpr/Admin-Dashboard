import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react"
import clsx from "clsx"
import { HiCheckCircle, HiExclamationCircle, HiInformationCircle, HiX } from "react-icons/hi"
import { createId } from "../../utils/id"

// Toast notifications (pattern inspired by vibefarsi.ir's RTL toast):
// stacked in the bottom-start corner, capped, auto-dismissing, with an
// optional action such as «واگرد» (undo) after a delete.
const ToastContext = createContext(null)
const MAX_TOASTS = 3

const variantStyles = {
  success: { Icon: HiCheckCircle, iconClass: "text-teal-600" },
  error: { Icon: HiExclamationCircle, iconClass: "text-red-500" },
  default: { Icon: HiInformationCircle, iconClass: "text-blue-500" },
}

function ToastItem({ toast, onDismiss }) {
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef(null)
  const { Icon, iconClass } = variantStyles[toast.variant] ?? variantStyles.default

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (paused) return undefined
    timerRef.current = setTimeout(() => onDismiss(toast.id), toast.duration)
    return () => clearTimeout(timerRef.current)
  }, [paused, toast.id, toast.duration, onDismiss])

  return (
    <div
      role={toast.variant === "error" ? "alert" : "status"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={clsx(
        "pointer-events-auto flex items-start gap-2.5 rounded-xl border primary-border-color bg-white p-3.5 shadow-xl transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      )}
    >
      <Icon className={clsx("mt-0.5 shrink-0 text-xl", iconClass)} aria-hidden="true" />
      <div className="min-w-0 grow">
        <p className="text-sm font-bold text-zinc-800">{toast.title}</p>
        {toast.description && (
          <p className="mt-0.5 truncate text-xs leading-5 text-zinc-500">{toast.description}</p>
        )}
      </div>
      {toast.action && (
        <button
          type="button"
          onClick={() => { toast.action.onClick(); onDismiss(toast.id) }}
          className="shrink-0 cursor-pointer rounded-md px-2 py-1 text-sm font-bold text-teal-700 transition-colors hover:bg-teal-500/10"
        >
          {toast.action.label}
        </button>
      )}
      <button
        type="button"
        aria-label="بستن اعلان"
        onClick={() => onDismiss(toast.id)}
        className="shrink-0 cursor-pointer rounded-md p-1 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
      >
        <HiX />
      </button>
    </div>
  )
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const toast = useCallback(({ title, description, variant = "success", action, duration }) => {
    const item = {
      id: createId(),
      title,
      description,
      variant,
      action,
      // Undoable toasts stay a little longer so there is time to react.
      duration: duration ?? (action ? 6000 : 4000),
    }
    setToasts((prev) => [...prev, item].slice(-MAX_TOASTS))
  }, [])

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 start-4 z-[60] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2"
      >
        {toasts.length > 1 && (
          <button
            type="button"
            onClick={() => setToasts([])}
            className="pointer-events-auto cursor-pointer self-start rounded-md bg-zinc-800/85 px-2.5 py-1 text-xs font-medium text-white backdrop-blur transition-colors hover:bg-zinc-800"
          >
            بستن همه
          </button>
        )}
        {toasts.map((item) => (
          <ToastItem key={item.id} toast={item} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error("useToast must be used within ToastProvider")
  return context
}
