import Pagination from "../Pagination"
import TableHeader from "./components/TableHeader"

const Table = (
  { header = { title: "لیست محصولات", Buttons: undefined },
    pagination = { item: [], setItem: () => {}, itemPerPages: 10, }, children, }
  ) => {
  return (
    <div className="bg-white p-2 border-2 primary-border-color rounded-xl w-full overflow-hidden shadow-sm">
      <TableHeader header={header}/>
      <div className="md:overflow-x-auto">
        <div className="md:min-w-[920px]">{children}</div>
      </div>

      <Pagination
        item={pagination.item}
        setItem={pagination.setItem}
        itemPerPages={pagination.itemPerPages}
      />
    </div>
  )
}

export default Table
