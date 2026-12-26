import { displayId } from "../../utils/id"
import TableBody from "../../components/common/Table/components/TableBody"
import Tablecell from "../../components/common/Table/components/Tablecell"
import TableHead from "../../components/common/Table/components/TableHead"
import TableHeadCell from "../../components/common/Table/components/TableHeadCell"
import TableRow from "../../components/common/Table/components/TableRow"
import Table from "../../components/common/Table/Table"
import {productsAllTableHeadRow} from "../../data/products"
import clsx from "clsx"
import RemoveIcon from "../ProductsTable/components/RemoveIcon"
import ChangeVisibilityIcon from "../ProductsTable/components/ChangeVisibilityIcon"
import EditIcon from "../ProductsTable/components/EditIcon"
import { resolveProductImg } from "../ProductsTable/productImage"
import { PRODUCT_IMG } from "../../assets/defaultProductImage"
import SafeImage from "../../components/common/SafeImage"
import EmptyState, { emptyStateProps } from "../../components/common/EmptyState"

const ProductsTableView = ({products, setProduct, paginationProduct, header, onRemove, onToggleVisibility, onEdit}) => {
  return (
    <div>
      <Table
      header={header}
      pagination={{item: products, setItem: setProduct, itemPerPages: 10}}>

        <TableHead>
          {productsAllTableHeadRow.map(item => {
              return <TableHeadCell key={item}>{item}</TableHeadCell>
          })}
        </TableHead>

        <TableBody>
          {paginationProduct.map((product) => (
            <TableRow key={product.id}>
              <Tablecell card="hidden">{displayId(product.id)}</Tablecell>
              <Tablecell card="title"><span className="font-medium text-zinc-800">{product.title}</span></Tablecell>
              <Tablecell label="تصویر">
                <SafeImage src={resolveProductImg(product.img)} fallbackSrc={PRODUCT_IMG} alt={product.seo?.imageAlt || `عکس محصول ${product.title}`} width={56} height={40} frameClassName="h-10 w-14 rounded-md border primary-border-color" />
              </Tablecell>

              <Tablecell label="وضعیت نمایش">
                <p className={clsx(product.isPublished ? "success-badge" : "danger-badge", "badge")}>
                    {product.isPublished ? "فعال" : "غیرفعال"}
                </p>
              </Tablecell>

              <Tablecell label="قیمت">
                <p>{Number(product.price).toLocaleString("fa-IR")} تومان</p>
              </Tablecell>

              <Tablecell label="موجودی">{Number(product.entity).toLocaleString("fa-IR")}</Tablecell>
              <Tablecell card="actions">
                <div className="flex items-center gap-2">
                  <RemoveIcon product={product} handler={onRemove}/>
                  <ChangeVisibilityIcon product={product} handler={onToggleVisibility}/>
                  <EditIcon key={`${product.id}-${product.title}-${product.price}-${product.img?.length ?? 0}`} product={product} handler={onEdit}/>
                </div>
              </Tablecell>
            </TableRow>
          ))}
        </TableBody>

        {products.length === 0 && (
          <EmptyState title="محصولی پیدا نشد" {...emptyStateProps(header)} />
        )}
      </Table>
    </div>
  )
}

export default ProductsTableView
