import clsx from "clsx"
import { useEffect } from "react"
import { createPortal } from "react-dom"
import { BiX } from "react-icons/bi"
import ModalFooter from "./ModalFooter"
import useToggle from "../../hooks/useToggle"

const Modal = ({Trigger, title, children, onSubmit, submitLabel, size = "md"}) => {
    const [isOpen, toggle, setIsOpen] = useToggle(false)

    useEffect(() => {
      if (!isOpen) return
      const onKeyDown = (event) => {
        if (event.key === "Escape") setIsOpen(false)
      }
      document.addEventListener("keydown", onKeyDown)
      document.body.style.overflow = "hidden"
      return () => {
        document.removeEventListener("keydown", onKeyDown)
        document.body.style.overflow = ""
      }
    }, [isOpen, setIsOpen])

  return (
    <>
      <div className="min-w-max min-h-max cursor-pointer" onClick={toggle}>
        {Trigger}
      </div>

      {/* Portal to <body>: the page content wrapper creates a stacking
          context (relative z-10) below the sticky topbar (z-20), so a
          modal rendered in place had its top covered by the topbar. */}
      {createPortal(
      <div
        id="modal-screen"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => { if (event.target === event.currentTarget) setIsOpen(false) }}
        className={clsx(
          "w-dvw h-dvh inset-0 fixed z-50 bg-black/40 backdrop-blur-[2px] flex-center p-3 sm:p-4 duration-300",
          isOpen ? "" : "invisible opacity-0 pointer-events-none"
        )}
      >
        <div
          className={clsx(
            "flex max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-2xl bg-white shadow-2xl",
            size === "lg" ? "max-w-[680px]" : "max-w-[500px]"
          )}
        >
          <div className="flex h-16 shrink-0 items-center justify-between px-4 sm:px-5">
            <span className="text-[17px] text-zinc-800 font-bold">{title}</span>
            <button
              type="button"
              aria-label="بستن"
              onClick={toggle}
              className="flex size-11 items-center justify-center rounded-lg text-2xl text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800 cursor-pointer">
              <BiX />
            </button>
          </div>
          <div
            id="modal-content"
            className="overflow-y-auto border-y primary-border-color px-4 py-5 sm:px-5"
          >
            {children}
          </div>

          <div className="flex min-h-14 shrink-0 items-center justify-end gap-2 bg-[#F6F8FA] px-4 py-2.5 sm:px-5">
            <ModalFooter onSubmit={onSubmit} onClose={toggle} submitLabel={submitLabel} />
          </div>
        </div>
      </div>,
      document.body
      )}
    </>
  )
}

export default Modal
