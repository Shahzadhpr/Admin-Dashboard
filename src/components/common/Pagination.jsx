import clsx from "clsx"
import { useEffect, useState } from "react"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"

const Pagination = ({item = [], setItem, itemPerPages = 10}) => {
  const [currentPages, setCurrentPages] = useState(1)
  const pageCount = Math.max(1, Math.ceil(item.length / itemPerPages))

  useEffect(() => {
    if (currentPages > pageCount) setCurrentPages(pageCount)
  }, [currentPages, pageCount])

  useEffect(() => {
    const page = Math.min(currentPages, pageCount)
    const startIndex = (page - 1) * itemPerPages
    const endIndex = startIndex + itemPerPages
    // Newest records first, matching the dashboard's existing behaviour.
    setItem([...item].reverse().slice(startIndex, endIndex))
  }, [item, currentPages, itemPerPages, pageCount, setItem])

  const changePage = (numberPage) => {
    setCurrentPages(Math.min(Math.max(1, numberPage), pageCount))
  }

  const renderPageNumber = () => {
    const pageNumber = []
    for (let i = 1; i <= pageCount; i++) {
      if (i === 1 || i === pageCount || (i >= currentPages - 1 && i <= currentPages + 1)) {
        pageNumber.push(
          <button
            key={i}
            type="button"
            aria-current={currentPages === i ? "page" : undefined}
            onClick={() => changePage(i)}
            className={clsx(
              "min-w-11 h-11 px-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer",
              currentPages === i
                ? "bg-teal-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            {i.toLocaleString("fa-IR")}
          </button>
        )
      } else if ((i === 2 && currentPages > 3) || (i === pageCount - 1 && currentPages < pageCount - 2)) {
        pageNumber.push(<span key={i} className="px-1 text-gray-500">...</span>)
      }
    }
    return pageNumber
  }

  if (item.length === 0) return null

  return (
    <nav aria-label="صفحه‌بندی" className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 border-t-2 primary-border-color p-3">
      <button
        type="button"
        aria-label="صفحه قبلی"
        className={clsx(
          "text-xl size-11 flex-center rounded-full transition-all duration-200",
          currentPages === 1
            ? "text-gray-400 bg-gray-100 cursor-not-allowed"
            : "text-teal-600 bg-gray-100 hover:bg-gray-200 cursor-pointer"
        )}
        onClick={() => changePage(currentPages - 1)}
        disabled={currentPages === 1}
      >
        <FaChevronRight />
      </button>

      {renderPageNumber()}

      <button
        type="button"
        aria-label="صفحه بعدی"
        className={clsx(
          "text-xl size-11 flex-center rounded-full transition-all duration-200",
          currentPages === pageCount
            ? "text-gray-400 bg-gray-100 cursor-not-allowed"
            : "text-teal-600 bg-gray-100 hover:bg-gray-200 cursor-pointer"
        )}
        onClick={() => changePage(currentPages + 1)}
        disabled={currentPages === pageCount}
      >
        <FaChevronLeft />
      </button>
    </nav>
  )
}

export default Pagination
