import { useState } from "react"
import { BiEdit } from "react-icons/bi"
import Modal from "../../../components/common/Modal"
import AddPruductFildes from "./AddPruductFildes"

const EditIcon = ({product, handler}) => {
  const [draft, setDraft] = useState(product)

  const Trigger = () => (
    <button type="button" aria-label={`ویرایش ${product.title}`} className="text-green-600 cursor-pointer text-lg hover:scale-110 transition-transform">
      <BiEdit/>
    </button>
  )

  return (
    <Modal
      title="ویرایش محصول"
      submitLabel="ذخیره تغییرات"
      Trigger={<Trigger/>}
      onSubmit={() => handler?.(draft)}
    >
      <AddPruductFildes newProduct={draft} onChange={setDraft}/>
    </Modal>
  )
}

export default EditIcon
