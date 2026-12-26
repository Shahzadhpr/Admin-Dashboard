import Pagination from "../../components/common/Pagination"
import ProductCard from "./components/ProductCard"

const ProductsGridView = ({products, paginationProduct, setProduct, onRemove, onToggleVisibility, onEdit}) => {
  return (
    <>
      {products.length === 0 ? (
        <p className="py-16 text-center text-sm text-zinc-500 bg-white border primary-border-color rounded-xl">
          محصولی با این مشخصات پیدا نشد.
        </p>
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
