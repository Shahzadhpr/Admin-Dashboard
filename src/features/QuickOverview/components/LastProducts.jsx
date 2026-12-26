import SectionTitle from "../../../components/common/SectionTitle"
import useProducts from "../../../hooks/useProducts"
import { ApiError, ApiLoading } from "../../../components/common/ApiState"
import OpenInPage from "./OpenInPage"
import ProductCart from "./ProductCart"

const LastProducts = () => {
  const { data: allProducts, loading, error, reload } = useProducts()
  return (
    <div className="lg:col-span-3">
      <SectionTitle Title="آخرین محصول" className="text-sm sm:text-base md:text-lg lg:text-xl"/> 

      <div className="space-y-3 mt-5">
        {loading ? <ApiLoading rows={3} /> : error ? (
          <ApiError message={error} onRetry={reload} />
        ) : (
          [...allProducts].reverse().slice(0, 4).map(product => {
            return <ProductCart key={product.id} {...product}/>
          })
        )}
      </div>

      <OpenInPage itemLength={allProducts.length} navigateTo="/Products"/>
    </div>
  )
}

export default LastProducts