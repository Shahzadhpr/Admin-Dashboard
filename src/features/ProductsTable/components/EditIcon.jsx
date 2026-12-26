import { useState } from "react"
import { BiEdit } from "react-icons/bi"
import Modal from "../../../components/common/Modal"
import AddProductFields from "./AddProductFields"

// The edit handler may return:
// - true/undefined: saved, close the modal
// - a string: form-level error message, keep the modal open
// - { field, message }: field-level error, keep the modal open
// - false: keep the modal open with a generic message
// The handler may be async (real API); the modal waits for it.
const EditIcon = ({product, handler}) => {
  const [draft, setDraft] = useState(product)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState("")

  const Trigger = () => (
    <button type="button" aria-label={`ویرایش ${product.title}`} className="text-green-600 cursor-pointer text-lg hover:scale-110 transition-transform">
      <BiEdit/>
    </button>
  )

  const submitHandler = async () => {
    const result = await handler?.(draft)
    if (typeof result === "string") {
      setFieldErrors({})
      setFormError(result)
      return false
    }
    if (result && typeof result === "object") {
      setFormError("")
      setFieldErrors({ [result.field]: result.message })
      return false
    }
    if (result === false) {
      setFieldErrors({})
      setFormError("ذخیره تغییرات ممکن نشد؛ اطلاعات محصول را بررسی کنید.")
      return false
    }
    setFieldErrors({})
    setFormError("")
    return result
  }

  const clearFieldError = (field) =>
    setFieldErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })

  return (
    <Modal
      size="lg"
      title="ویرایش محصول"
      submitLabel="ذخیره تغییرات"
      Trigger={<Trigger/>}
      onSubmit={submitHandler}
    >
      <AddProductFields
        newProduct={draft}
        onChange={setDraft}
        errors={fieldErrors}
        onClearError={clearFieldError}
      />
      {formError && (
        <p role="alert" className="mt-4 text-sm text-red-500">{formError}</p>
      )}
    </Modal>
  )
}

export default EditIcon
