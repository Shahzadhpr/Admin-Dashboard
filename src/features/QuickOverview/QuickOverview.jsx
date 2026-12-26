import LastProducts from "./components/LastProducts"
import LastUsers from "./components/LastUsers"

const QuickOverview = () => {
  return (
    <div className="mb-16 grid grid-cols-1 lg:grid-cols-5 items-start *:p-4 sm:*:p-5 *:border *:primary-border-color *:bg-white *:rounded-xl gap-5 *:shadow-sm">
      <LastProducts />
      <LastUsers />
    </div>
  )
}

export default QuickOverview