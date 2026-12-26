import { createId } from "../../utils/id";
import { CiGrid41, CiViewTable } from "react-icons/ci"
import SectionTitle from "../../components/common/SectionTitle"
import { useMemo, useState } from "react"
import ProductsTableView from "../../features/ProductsTableView/ProductsTableView"
import ProductsGridView from "../../features/ProductsGridView/ProductsGridView"
import { products } from "../../data/products"
import Modal from "../../components/common/Modal"
import AddPruductFildes from "../../features/ProductsTable/components/AddPruductFildes"
import useLocalStorage from "../../hooks/useLocalStorage"
import useTitle from "../../hooks/useTitle"

const emptyProduct = () => ({
  id: createId(),
  title: "",
  description: "",
  img: "/images/product-img.png",
  isPublished: false,
  price: "",
  entity: "",
})

const isValidProduct = (product) =>
  product.title.trim().length >= 3 &&
  Number(product.price) > 0 &&
  Number.isInteger(Number(product.entity)) &&
  Number(product.entity) >= 0

function Products() {
  useTitle("محصولات")

  const [layoutType, setLayoutType] = useLocalStorage("Layout", "TABEL") // GRID
  const [allProduct, setAllProduct] = useLocalStorage("dashboard-products-v1", products)
  const [paginationProduct, setPaginationProduct] = useState([])
  const [newProduct, setNewProduct] = useState(emptyProduct)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("ALL")
  const [error, setError] = useState("")

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    return allProduct.filter((product) => {
      const matchesStatus =
        statusFilter === "ALL" ||
        (statusFilter === "PUBLISHED" ? product.isPublished : !product.isPublished)
      const matchesSearch = !query || product.title.toLowerCase().includes(query)
      return matchesStatus && matchesSearch
    })
  }, [allProduct, search, statusFilter])

  const toggelLayout = () => {
    setLayoutType(layoutType === "TABEL" ? "GRID" : "TABEL")
  }

  const creatNewProdut = () => {
    if (!isValidProduct(newProduct)) {
      setError("عنوان محصول، قیمت بیشتر از صفر و موجودی معتبر را وارد کنید.")
      return false
    }
    setError("")
    setAllProduct((prev) => [
      ...prev,
      {
        ...newProduct,
        id: Math.max(0, ...prev.map((p) => Number(p.id) || 0)) + 1,
        price: Number(newProduct.price),
        entity: Number(newProduct.entity),
      },
    ])
    setNewProduct(emptyProduct())
  }

  const removeProduct = (id) =>
    setAllProduct((prev) => prev.filter((product) => product.id !== id))

  const toggleVisibility = (id) =>
    setAllProduct((prev) =>
      prev.map((product) =>
        product.id === id ? { ...product, isPublished: !product.isPublished } : product
      )
    )

  const editProduct = (updated) => {
    if (!isValidProduct(updated)) return false
    setAllProduct((prev) =>
      prev.map((product) =>
        product.id === updated.id
          ? { ...updated, price: Number(updated.price), entity: Number(updated.entity) }
          : product
      )
    )
  }

  const Buttons = () => {
    return (
      <>
        <button
          type="button"
          aria-label="تغییر نوع نمایش"
          onClick={toggelLayout}
          className="text-xl size-9 flex-center bg-[#ECEFF3] text-[#818898] *:stroke-1 rounded-md hover:bg-[#e1e4e7] active:bg-[#ECEFF3] duration-150 transition-all primary-border-color border cursor-pointer shadow"
        >
          {layoutType === "TABEL" ? <CiGrid41 /> : <CiViewTable />}
        </button>

        <Modal
          title="ایجاد محصول جدید"
          submitLabel="ایجاد محصول"
          onSubmit={creatNewProdut}
          Trigger={
            <button type="button" className="text-white primary-bg px-4 py-2 text-sm cursor-pointer hover:opacity-90 rounded-md">
              ایجاد محصول
            </button>
          }
        >
          <AddPruductFildes newProduct={newProduct} onChange={setNewProduct} />
          {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
        </Modal>
      </>
    )
  }

  const tableHeader = {
    title: "لیست محصولات",
    searchValue: search,
    onSearch: setSearch,
    searchPlaceholder: "جستجوی محصول...",
    filter: {
      value: statusFilter,
      onChange: setStatusFilter,
      options: [
        { label: "همه وضعیت‌ها", value: "ALL" },
        { label: "فعال", value: "PUBLISHED" },
        { label: "غیرفعال", value: "UNPUBLISHED" },
      ],
    },
  }

  return (
    <div className="container pb-16">
      <SectionTitle Title="لیست محصولات" Button={Buttons} />

      <section className="mt-8 w-full">
        {layoutType === "TABEL" ? (
          <ProductsTableView
            products={filteredProducts}
            paginationProduct={paginationProduct}
            setProduct={setPaginationProduct}
            header={tableHeader}
            onRemove={removeProduct}
            onToggleVisibility={toggleVisibility}
            onEdit={editProduct}
          />
        ) : (
          <>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جستجوی محصول..."
                className="h-10 flex-1 min-w-52 rounded-lg border primary-border-color bg-white px-3 text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              />
              <select
                aria-label="فیلتر وضعیت"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-10 rounded-lg border primary-border-color bg-white px-3 text-sm outline-none cursor-pointer"
              >
                <option value="ALL">همه وضعیت‌ها</option>
                <option value="PUBLISHED">فعال</option>
                <option value="UNPUBLISHED">غیرفعال</option>
              </select>
            </div>
            <ProductsGridView
              products={filteredProducts}
              paginationProduct={paginationProduct}
              setProduct={setPaginationProduct}
              onRemove={removeProduct}
              onToggleVisibility={toggleVisibility}
              onEdit={editProduct}
            />
          </>
        )}
      </section>
    </div>
  )
}

export default Products
