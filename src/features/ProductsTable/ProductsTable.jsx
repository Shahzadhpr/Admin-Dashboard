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
import {products} from "../../data/products" 
import { Link } from "react-router"
import { MdOpenInNew } from "react-icons/md"
import clsx from "clsx"
import { useState } from "react"
import useLocalStorage from "../../hooks/useLocalStorage"
import { STORAGE_FULL_MESSAGE } from "./productImage"
import { normalizeProductSeo, validateProductSeo } from "./productSeo"

function ProductsTable() {

  const [allProducts, setAllProducts] = useLocalStorage("dashboard-products-v1", products)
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

  const removeModal = (id) => {
    setAllProducts((prev) => prev.filter(product => product.id !== id))
  }

  const changeVisibillity = (id) => {
    setAllProducts((prev) => prev.map(product =>
      product.id === id ? {...product, isPublished: !product.isPublished} : product
    ))
  }

  const editProduct = (updated) => {
    if (!updated.title?.trim() || Number(updated.price) <= 0) {
      return "عنوان محصول و قیمت بیشتر از صفر را وارد کنید."
    }
    const seoError = validateProductSeo(updated, allProducts)
    if (seoError) return seoError
    const productToSave = normalizeProductSeo(updated, allProducts)
    const saved = setAllProducts((prev) => prev.map(product =>
      product.id === updated.id
        ? {...productToSave, price: Number(productToSave.price), entity: Number(productToSave.entity)}
        : product
    ))
    if (saved === false) return { field: "img", message: STORAGE_FULL_MESSAGE }
  }

  return (
    <div className="mb-6">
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
              <Tablecell card="hidden">{Number(product.id).toLocaleString('fa-IR')}</Tablecell>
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