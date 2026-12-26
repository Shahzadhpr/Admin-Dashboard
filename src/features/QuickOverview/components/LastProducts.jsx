import SectionTitle from "../../../components/common/SectionTitle"
import { products } from "../../../data/products"
import useLocalStorage from "../../../hooks/useLocalStorage"
import OpenInPage from "./OpenInPage"
import ProductCart from "./ProductCart"

const LastProducts = () => {
  const [allProducts] = useLocalStorage("dashboard-products-v1", products)
  return (
    <div className="lg:col-span-3">
      <SectionTitle Title="آخرین محصول" className="text-sm sm:text-base md:text-lg lg:text-xl"/> 

      <div className="space-y-3 mt-5">
        {[...allProducts].reverse().slice(0, 4).map(product => {
          return <ProductCart key={product.id} {...product}/>
        })}
      </div>

      <OpenInPage itemLength={allProducts.length} navigateTo="/Products"/>
    </div>
  )
}

export default LastProducts