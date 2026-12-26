import clsx from "clsx"
import { BiX } from "react-icons/bi"
import SidebarHeader from "../Sidebar/components/SidebarHeader"
import Menus from "../Sidebar/components/Menus"
import MenuItem from "../../data/menu"

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={clsx(
          "fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      />
      <aside
        className={clsx(
          "fixed inset-y-0 right-0 z-40 w-72 max-w-[85vw] overflow-y-auto bg-white border-l-2 primary-border-color p-6 shadow-2xl transition-transform duration-300",
          "lg:sticky lg:top-0 lg:z-10 lg:h-dvh lg:w-70 lg:shrink-0 lg:translate-x-0 lg:shadow-none",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <button
          type="button"
          aria-label="بستن منو"
          onClick={onClose}
          className="absolute left-4 top-4 text-2xl text-zinc-500 hover:text-zinc-800 cursor-pointer lg:hidden"
        >
          <BiX />
        </button>
        <SidebarHeader/>
        <Menus menus={MenuItem} onNavigate={onClose}/>
      </aside>
    </>
  )
}

export default Sidebar
