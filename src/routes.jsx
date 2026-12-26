import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router";
import DashboardLayout from "./components/Layout/dashboardLayout"

const Home = lazy(() => import("./pages/Home/Home"))
const Products = lazy(() => import("./pages/Products/Products"))
const Tickets = lazy(() => import("./pages/Tickets/Tickets"))
const TicketsDetails = lazy(() => import("./pages/TicketsDetails/TicketsDetails"))
const Users = lazy(() => import("./pages/Users/Users"))
const Comments = lazy(() => import("./pages/Comments/Comments"))
const NotFound = lazy(() => import("./pages/NotFound/NotFound"))

const withSuspense = (element) => (
  <Suspense
    fallback={
      <div className="flex-center py-24 text-sm text-zinc-500" role="status">
        در حال بارگذاری...
      </div>
    }
  >
    {element}
  </Suspense>
)

const router = createBrowserRouter([
    {
        path: "/",
        element: <DashboardLayout/>,
        children : [
            { index: true, element: withSuspense(<Home/>) },
            { path: "Products", element: withSuspense(<Products/>) },
            { path: "Users", element: withSuspense(<Users/>) },
            { path: "Tickets", element: withSuspense(<Tickets/>) },
            { path: "Comments", element: withSuspense(<Comments/>) },
            { path: "TicketsDetails/:id?", element: withSuspense(<TicketsDetails/>) },
            { path: "*", element: withSuspense(<NotFound/>) },
        ]
    },
])

export default router
