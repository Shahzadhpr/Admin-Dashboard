import Pagination from "../../components/common/Pagination"
import ProductCard from "./components/ProductCard"
import EmptyState from "../../components/common/EmptyState"

const ProductsGridView = ({products, paginationProduct, setProduct, onRemove, onToggleVisibility, onEdit, emptyState}) => {
  return (
    <>
      {products.length === 0 ? (
        <div className="bg-white border primary-border-color rounded-xl">
          <EmptyState title="محصولی پیدا نشد" {...emptyState} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {paginationProduct.map(product => {
            return (
              <ProductCard
                key={product.id}
                product={product}
                onRemove={onRemove}
                onToggleVisibility={onToggleVisibility}
                onEdit={onEdit}
              />
            )
          })}
        </div>
      )}

      <div className="mt-8 bg-white border primary-border-color rounded-xl overflow-hidden">
        <Pagination item={products} itemPerPages={8} setItem={setProduct}/>
      </div>
    </>
  )
}

export default ProductsGridView
