const ModalFooter = ({onSubmit, onClose, submitLabel = "تایید"}) => {

    const submitHandler = () => {
        // onSubmit may return false to keep the modal open (e.g. validation).
        if (onSubmit && onSubmit() === false) return
        onClose()
    }

  return (
    <div className="flex items-center gap-2 *:px-5 *:min-h-11 *:rounded-md *:text-white *:cursor-pointer *:text-sm *:transition-all *:duration-150">

        <button type="button" onClick={submitHandler} className="primary-bg">
            <span>{submitLabel}</span>
        </button>

        <button type="button" onClick={onClose} className="bg-zinc-500 hover:opacity-90">
            <span>انصراف</span>
        </button>

    </div>
  )
}

export default ModalFooter
