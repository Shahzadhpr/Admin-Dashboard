import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Link } from "react-router"
import { MdKeyboardCommandKey } from "react-icons/md"
import useLocalStorage from "../../../hooks/useLocalStorage"
import { products } from "../../../data/products"
import useApiResource from "../../../hooks/useApiResource"
import { usersApi } from "../../../services/api"
import { asList, toUser } from "../../../services/mappers"
import ticketsData from "../../../data/tickets"
import commentsData from "../../../data/comments"
import EmptyState from "../../../components/common/EmptyState"

function SearchInput() {
  const [query, setQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const inputRef = useRef(null)
  const [allProducts] = useLocalStorage("dashboard-products-v1", products)
  const loadUsers = useCallback(async () => asList(await usersApi.list()).map(toUser), [])
  const { data: allUsers } = useApiResource(loadUsers)
  const [allTickets] = useLocalStorage("dashboard-tickets-v1", ticketsData)
  const [allComments] = useLocalStorage("dashboard-comments-v1", commentsData)

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (q.length < 2) return []
    const match = (...values) => values.join(" ").toLowerCase().includes(q)
    return [
      ...allProducts.filter((p) => match(p.title)).slice(0, 3)
        .map((p) => ({ id: `product-${p.id}`, title: p.title, type: "محصول", href: "/Products" })),
      ...allUsers.filter((u) => match(u.fullName, u.email)).slice(0, 3)
        .map((u) => ({ id: `user-${u.id}`, title: u.fullName, type: "کاربر", href: "/Users" })),
      ...allTickets.filter((t) => match(t.title, t.user.fullName)).slice(0, 3)
        .map((t) => ({ id: `ticket-${t.id}`, title: t.title, type: "تیکت", href: `/TicketsDetails/${t.id}` })),
      ...allComments.filter((c) => match(c.body, c.product)).slice(0, 2)
        .map((c) => ({ id: `comment-${c.id}`, title: c.body, type: "کامنت", href: "/Comments" })),
    ]
  }, [query, allProducts, allUsers, allTickets, allComments])

  return (
    <div className="relative h-10 border rounded-lg primary-border-color w-full min-w-0 max-w-72 flex items-center duration-150 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:border-emerald-500/40 text-sm bg-white">
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(event) => { setQuery(event.target.value); setIsOpen(true) }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setTimeout(() => setIsOpen(false), 150)}
        className="size-full focus:outline-none placeholder:text-sm px-4 bg-transparent min-w-0"
        placeholder="جستجو کنید ..."
        aria-label="جستجو در داشبورد"
      />

      <div className="absolute end-3 hidden sm:flex-center gap-1 *:size-5 text-sm *:rounded-sm select-none *:bg-[#ECEFF3] *:flex-center text-[#818898] pointer-events-none">
        <span><MdKeyboardCommandKey /></span>
        <span><kbd>K</kbd></span>
      </div>

      {isOpen && query.trim().length >= 2 && (
        <div className="absolute top-12 start-0 w-[min(360px,85vw)] bg-white border primary-border-color rounded-xl shadow-2xl overflow-hidden z-30">
          {results.length ? results.map((result) => (
            <Link
              key={result.id}
              to={result.href}
              onClick={() => setQuery("")}
              className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-zinc-50 border-b last:border-b-0 primary-border-color"
            >
              <span className="text-sm text-zinc-800 truncate">{result.title}</span>
              <span className="badge success-badge shrink-0">{result.type}</span>
            </Link>
          )) : (
            <EmptyState compact title="نتیجه‌ای پیدا نشد" description="عبارت دیگری را امتحان کنید." />
          )}
        </div>
      )}
    </div>
  )
}

export default SearchInput
