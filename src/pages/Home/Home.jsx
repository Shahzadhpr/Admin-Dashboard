import { useNavigate } from "react-router";
import SectionTitle from "../../components/common/SectionTitle";
import Summaries from "../../features/Summaries/Summaries";
import LazyDetailsCharts from "../../features/DetailsCharts/LazyDetailsCharts";
import ProductsTable from "../../features/ProductsTable/ProductsTable";
import QuickOverview from "../../features/QuickOverview/QuickOverview";
import useLocalStorage from "../../hooks/useLocalStorage";
import useTitle from "../../hooks/useTitle";
import { products } from "../../data/products";
import useApiResource from "../../hooks/useApiResource";
import { usersApi } from "../../services/api";
import { asList, toUser } from "../../services/mappers";
import { useCallback } from "react";
import ticketsData from "../../data/tickets";

function Home() {
  useTitle("صفحه‌ی اصلی");
  const navigate = useNavigate();
  const [allProducts] = useLocalStorage("dashboard-products-v1", products);
  const loadUsers = useCallback(async () => asList(await usersApi.list()).map(toUser), []);
  const { data: allUsers } = useApiResource(loadUsers);
  const [allTickets] = useLocalStorage("dashboard-tickets-v1", ticketsData);

  const counts = {
    productsLength: allProducts.length,
    usersLength: allUsers.length,
    ticketsLength: allTickets.length,
    citiesLength: new Set(allUsers.map((user) => user.city).filter(Boolean)).size,
  };

  const CTAbutton = () => (
    <button
      type="button"
      onClick={() => navigate("/Products")}
      className="text-white primary-bg px-4 py-2 text-sm cursor-pointer hover:opacity-90 rounded-md"
    >
      ایجاد محصول
    </button>
  );

  return (
    <div className="container pb-4">
      <SectionTitle Title="داشبورد" Button={CTAbutton} />
      <Summaries counts={counts} />
      <LazyDetailsCharts counts={counts} />
      <ProductsTable />
      <QuickOverview />
    </div>
  );
}

export default Home;
