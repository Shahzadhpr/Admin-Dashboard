import clsx from "clsx"
import { useEffect } from "react"
import { BiX } from "react-icons/bi"
import ModalFooter from "./ModalFooter"
import useToggle from "../../hooks/useToggle"

const Modal = ({Trigger, title, children, onSubmit, submitLabel}) => {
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

      <div
        id="modal-screen"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => { if (event.target === event.currentTarget) setIsOpen(false) }}
        className={clsx(
          "w-dvw h-dvh right-0 top-0 fixed z-50 bg-black/40 backdrop-blur-[2px] flex-center p-4 duration-300",
          isOpen ? "" : "invisible opacity-0 pointer-events-none"
        )}
      >
        <div className="w-[min(500px,100%)] rounded-xl overflow-hidden bg-white shadow-2xl max-h-[90dvh] overflow-y-auto">
          <div className="flex items-center justify-between px-4 h-16">
            <span className="text-[17px] text-zinc-800 font-bold">{title}</span>
            <button
              type="button"
              aria-label="بستن"
              onClick={toggle}
              className="text-2xl! text-zinc-500 hover:text-zinc-800 cursor-pointer">
              <BiX />
            </button>
          </div>
          <div
            id="modal-content"
            className="p-4 py-5 border-y primary-border-color"
          >
            {children}
          </div>

          <div className="min-h-14 flex items-center justify-end gap-2 px-4 py-2 bg-[#F6F8FA]">
            <ModalFooter onSubmit={onSubmit} onClose={toggle} submitLabel={submitLabel} />
          </div>
        </div>
      </div>
    </>
  )
}

export default Modal
