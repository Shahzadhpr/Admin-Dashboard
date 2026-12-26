import { createId } from "../../utils/id";
import { CiGrid41, CiViewTable } from "react-icons/ci"
import SectionTitle from "../../components/common/SectionTitle"
import { useMemo, useState } from "react"
import ProductsTableView from "../../features/ProductsTableView/ProductsTableView"
import ProductsGridView from "../../features/ProductsGridView/ProductsGridView"
import Modal from "../../components/common/Modal"
import AddProductFields from "../../features/ProductsTable/components/AddProductFields"
import useLocalStorage from "../../hooks/useLocalStorage"
import useProducts from "../../hooks/useProducts"
import { productsApi } from "../../services/api"
import { asRecord, fromProduct, toProduct } from "../../services/mappers"
import { ApiLoading, ApiWarning } from "../../components/common/ApiState"
import { isSampleRecord } from "../../services/mergeSamples"
import useTitle from "../../hooks/useTitle"
import { useToast } from "../../components/common/Toast"
import { emptyStateProps } from "../../components/common/EmptyState"
import {
  DEFAULT_PRODUCT_IMG,
  STORAGE_FULL_MESSAGE,
} from "../../features/ProductsTable/productImage"
import {
  emptySeo,
  normalizeProductSeo,
  validateProductSeo,
} from "../../features/ProductsTable/productSeo"
import {
  filterProducts,
  isValidProduct,
} from "../../features/ProductsTable/productLogic"

const emptyProduct = () => ({
  id: createId(),
  title: "",
  description: "",
  img: DEFAULT_PRODUCT_IMG,
  isPublished: false,
  price: "",
  entity: "",
  seo: emptySeo(),
})

function Products() {
  useTitle("محصولات")
  const { toast } = useToast()

  const [storedLayoutType, setLayoutType] = useLocalStorage("Layout", "TABLE") // GRID
  // Layouts saved under the old misspelled value still mean table view.
  const layoutType = storedLayoutType === "GRID" ? "GRID" : "TABLE"
  const {
    data: allProduct,
    setData: setAllProduct,
    loading,
    error: loadError,
    reload,
    saveExtras,
    removeExtras,
  } = useProducts()
  const [paginationProduct, setPaginationProduct] = useState([])
  const [newProduct, setNewProduct] = useState(emptyProduct)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("ALL")
  const [error, setError] = useState("")
  const [fieldErrors, setFieldErrors] = useState({})

  const filteredProducts = useMemo(
    () => filterProducts(allProduct, search, statusFilter),
    [allProduct, search, statusFilter]
  )

  const toggleLayout = () => {
    setLayoutType(layoutType === "TABLE" ? "GRID" : "TABLE")
  }

  const createNewProduct = async () => {
    if (!isValidProduct(newProduct)) {
      setError("عنوان محصول، قیمت بیشتر از صفر و موجودی معتبر را وارد کنید.")
      return false
    }
    const seoError = validateProductSeo(newProduct, allProduct)
    if (seoError) {
      setError("")
      setFieldErrors({ [seoError.field]: seoError.message })
      return false
    }
    setError("")
    const productToSave = normalizeProductSeo(newProduct, allProduct)
    try {
      const created = asRecord(await productsApi.create(fromProduct(productToSave)))
      if (created) {
        // Image/SEO have no API fields; keep them client-side by id.
        if (!saveExtras(created.id, productToSave)) {
          setFieldErrors({ img: STORAGE_FULL_MESSAGE })
          return false
        }
        setAllProduct((prev) => [...prev, toProduct(created, productToSave)])
      } else {
        await reload()
      }
    } catch (err) {
      setError(err.message)
      return false
    }
    setFieldErrors({})
    toast({ title: "محصول ایجاد شد", description: productToSave.title })
    setNewProduct(emptyProduct())
  }

  const removeProduct = async (id) => {
    const index = allProduct.findIndex((product) => product.id === id)
    const removed = allProduct[index]
    try {
      if (!isSampleRecord(removed)) await productsApi.remove(id)
    } catch (err) {
      toast({ title: "حذف محصول ناموفق بود", description: err.message })
      return false
    }
    setAllProduct((prev) => prev.filter((product) => product.id !== id))
    if (removed) {
      toast({
        title: "محصول حذف شد",
        description: removed.title,
        action: {
          label: "واگرد",
          // Undo re-creates the product on the server (new id) and
          // re-attaches its client-side image/SEO extras.
          onClick: async () => {
            if (isSampleRecord(removed)) {
              setAllProduct((prev) => { const next=[...prev]; next.splice(Math.min(index,next.length),0,removed); return next })
              toast({ title: "محصول بازگردانده شد", description: removed.title })
              return
            }
            try {
              const created = asRecord(await productsApi.create(fromProduct(removed)))
              if (created) {
                saveExtras(created.id, removed)
                removeExtras(id)
                setAllProduct((prev) => {
                  const next = [...prev]
                  next.splice(Math.min(index, next.length), 0, toProduct(created, removed))
                  return next
                })
              } else {
                await reload()
              }
              toast({ title: "محصول بازگردانده شد", description: removed.title })
            } catch (err) {
              toast({ title: "بازگردانی ناموفق بود", description: err.message })
            }
          },
        },
      })
    }
  }

  const toggleVisibility = async (id) => {
    const product = allProduct.find((item) => item.id === id)
    if (!product) return
    const updated = { ...product, isPublished: !product.isPublished }
    try {
      if (!isSampleRecord(product)) await productsApi.update(id, fromProduct(updated))
    } catch (err) {
      toast({ title: "تغییر وضعیت ناموفق بود", description: err.message })
      return
    }
    setAllProduct((prev) =>
      prev.map((item) => (item.id === id ? updated : item))
    )
    toast({
      title: product.isPublished ? "محصول غیرفعال شد" : "محصول فعال شد",
      description: product.title,
    })
  }

  const editProduct = async (updated) => {
    if (!isValidProduct(updated)) {
      return "عنوان محصول، قیمت بیشتر از صفر و موجودی معتبر را وارد کنید."
    }
    const seoError = validateProductSeo(updated, allProduct)
    if (seoError) return seoError
    const productToSave = normalizeProductSeo(updated, allProduct)
    if (isSampleRecord(updated)) {
      setAllProduct((prev) => prev.map((p) => (p.id === updated.id ? productToSave : p)))
      toast({ title: "تغییرات محصول نمونه ذخیره شد", description: productToSave.title })
      return
    }
    try {
      const saved = asRecord(
        await productsApi.update(updated.id, fromProduct(productToSave))
      )
      if (!saveExtras(updated.id, productToSave)) {
        return { field: "img", message: STORAGE_FULL_MESSAGE }
      }
      setAllProduct((prev) =>
        prev.map((product) =>
          product.id === updated.id
            ? toProduct(saved ?? { ...fromProduct(productToSave), id: updated.id }, productToSave)
            : product
        )
      )
    } catch (err) {
      return err.message
    }
    toast({ title: "تغییرات محصول ذخیره شد", description: productToSave.title })
  }

  // A ready element (not an inline component) so the create-product Modal
  // stays mounted while the form state changes on every keystroke/upload.
  const buttons = (
      <>
        <button
          type="button"
          aria-label="تغییر نوع نمایش"
          onClick={toggleLayout}
          className="text-xl size-9 flex-center bg-[#ECEFF3] text-[#818898] *:stroke-1 rounded-md hover:bg-[#e1e4e7] active:bg-[#ECEFF3] duration-150 transition-all primary-border-color border cursor-pointer shadow"
        >
          {layoutType === "TABLE" ? <CiGrid41 /> : <CiViewTable />}
        </button>

        <Modal
          size="lg"
          title="ایجاد محصول جدید"
          submitLabel="ایجاد محصول"
          onSubmit={createNewProduct}
          Trigger={
            <button type="button" className="text-white primary-bg px-4 py-2 text-sm cursor-pointer hover:opacity-90 rounded-md">
              ایجاد محصول
            </button>
          }
        >
          <AddProductFields
            newProduct={newProduct}
            onChange={setNewProduct}
            errors={fieldErrors}
            onClearError={(field) =>
              setFieldErrors((prev) => {
                if (!prev[field]) return prev
                const next = { ...prev }
                delete next[field]
                return next
              })
            }
          />
          {error && <p role="alert" className="mt-4 text-sm text-red-500">{error}</p>}
        </Modal>
      </>
  )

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
      <SectionTitle Title="لیست محصولات" Button={buttons} />

      <section className="mt-8 w-full">
        {loadError && !loading && <ApiWarning message={loadError} onRetry={reload} />}
        {loading ? (
          <ApiLoading />
        ) : layoutType === "TABLE" ? (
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
              emptyState={emptyStateProps(tableHeader)}
            />
          </>
        )}
      </section>
    </div>
  )
}

export default Products
