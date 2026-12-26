import { displayId } from "../../utils/id"
import Table from "../../components/common/Table/Table"
import TableHead from "../../components/common/Table/components/TableHead"
import TableHeadCell from "../../components/common/Table/components/TableHeadCell"
import TableBody from "../../components/common/Table/components/TableBody"
import TableRow from "../../components/common/Table/components/TableRow"
import Tablecell from "../../components/common/Table/components/Tablecell"
import RemoveIcon from "./components/RemoveIcon"
import ChangeVisibilityIcon from "./components/ChangeVisibilityIcon"
import EditIcon from "./components/EditIcon"
import {productsTableHeadRow} from "../../data/products" 
import { Link } from "react-router"
import { MdOpenInNew } from "react-icons/md"
import clsx from "clsx"
import { useState } from "react"
import useProducts from "../../hooks/useProducts"
import { productsApi } from "../../services/api"
import { asRecord, fromProduct, toProduct } from "../../services/mappers"
import { ApiLoading, ApiWarning } from "../../components/common/ApiState"
import { isSampleRecord } from "../../services/mergeSamples"
import { useToast } from "../../components/common/Toast"
import { STORAGE_FULL_MESSAGE } from "./productImage"
import { normalizeProductSeo, validateProductSeo } from "./productSeo"

function ProductsTable() {

  const { data: allProducts, setData: setAllProducts, loading, error, reload, saveExtras } = useProducts()
  const { toast } = useToast()
  const [lastproduct, setLastproduct] = useState([])
 
  const Button = () => {
    return (
      <Link
        to="/Products"
        className="flex items-center gap-1 underline text-blue-600 hover:text-blue-700 text-sm"
      >
        <span>صفحه محصولات</span>
        <MdOpenInNew />
      </Link>
    );
  };

  const removeModal = async (id) => {
    const product = allProducts.find((item) => item.id === id)
    try {
      if (!isSampleRecord(product)) await productsApi.remove(id)
      setAllProducts((prev) => prev.filter(product => product.id !== id))
      toast({ title: "محصول حذف شد" })
    } catch (err) {
      toast({ title: "حذف محصول ناموفق بود", description: err.message })
      return false
    }
  }

  const changeVisibillity = async (id) => {
    const product = allProducts.find((item) => item.id === id)
    if (!product) return
    const updated = { ...product, isPublished: !product.isPublished }
    try {
      if (!isSampleRecord(product)) await productsApi.update(id, fromProduct(updated))
      setAllProducts((prev) => prev.map(item => item.id === id ? updated : item))
    } catch (err) {
      toast({ title: "تغییر وضعیت ناموفق بود", description: err.message })
    }
  }

  const editProduct = async (updated) => {
    if (!updated.title?.trim() || Number(updated.price) <= 0) {
      return "عنوان محصول و قیمت بیشتر از صفر را وارد کنید."
    }
    const seoError = validateProductSeo(updated, allProducts)
    if (seoError) return seoError
    const productToSave = normalizeProductSeo(updated, allProducts)
    if (isSampleRecord(updated)) {
      setAllProducts((prev) => prev.map((p) => (p.id === updated.id ? productToSave : p)))
      toast({ title: "تغییرات محصول نمونه ذخیره شد", description: productToSave.title })
      return
    }
    try {
      const savedRecord = asRecord(
        await productsApi.update(updated.id, fromProduct(productToSave))
      )
      if (!saveExtras(updated.id, productToSave)) {
        return { field: "img", message: STORAGE_FULL_MESSAGE }
      }
      setAllProducts((prev) => prev.map(product =>
        product.id === updated.id
          ? toProduct(savedRecord ?? { ...fromProduct(productToSave), id: updated.id }, productToSave)
          : product
      ))
      toast({ title: "تغییرات محصول ذخیره شد", description: productToSave.title })
    } catch (err) {
      return err.message
    }
  }

  if (loading) return <div className="mb-6"><ApiLoading rows={4} /></div>

  return (
    <div className="mb-6">
      {error && <ApiWarning message={error} onRetry={reload} />}
      <Table 
      header={{ title: "لیست محصولات", Buttons: Button }} 
      pagination={{item: allProducts, setItem: setLastproduct, itemPerPages: 6}}>

        <TableHead>
          {productsTableHeadRow.map((item, index) => (
            <TableHeadCell key={index}>{item}</TableHeadCell>
          ))}
        </TableHead>

        <TableBody>
          {lastproduct.map((product) => (
            <TableRow key={product.id}>
              <Tablecell card="hidden">{displayId(product.id)}</Tablecell>
              <Tablecell card="title">{product.title}</Tablecell>

              <Tablecell label="وضعیت نمایش">
                <p className={clsx(product.isPublished ? "success-badge" : "danger-badge", "badge")}>
                    {product.isPublished ? "فعال" : "غیرفعال"}
                </p>
              </Tablecell>

              <Tablecell label="قیمت">
                <p>{Number(product.price).toLocaleString('fa-IR')} تومان</p>
              </Tablecell>

              <Tablecell card="actions">
                <div className="flex items-center gap-2">
                  <RemoveIcon product={product} handler={removeModal}/>
                  <ChangeVisibilityIcon product={product} handler={changeVisibillity}/>
                  <EditIcon key={`${product.id}-${product.title}-${product.price}-${product.img?.length ?? 0}`} product={product} handler={editProduct}/>
                </div>
              </Tablecell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default ProductsTable