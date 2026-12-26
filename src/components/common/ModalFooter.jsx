import { useState } from "react"

const ModalFooter = ({onSubmit, onClose, submitLabel = "تایید"}) => {
    const [pending, setPending] = useState(false)

    const submitHandler = async () => {
        if (pending) return
        setPending(true)
        try {
            // onSubmit may return false to keep the modal open (e.g.
            // validation or a failed API request). It may be async.
            if (onSubmit && (await onSubmit()) === false) return
            onClose()
        } finally {
            setPending(false)
        }
    }

  return (
    <div className="flex items-center gap-2 *:px-5 *:min-h-11 *:rounded-md *:text-white *:cursor-pointer *:text-sm *:transition-all *:duration-150">

        <button type="button" onClick={submitHandler} disabled={pending} className="primary-bg disabled:cursor-wait disabled:opacity-60">
            <span>{pending ? "در حال انجام..." : submitLabel}</span>
        </button>

        <button type="button" onClick={onClose} disabled={pending} className="bg-zinc-500 hover:opacity-90 disabled:cursor-wait disabled:opacity-60">
            <span>انصراف</span>
        </button>

    </div>
  )
}

export default ModalFooter
