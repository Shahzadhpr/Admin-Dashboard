import { HiOutlineMenu } from "react-icons/hi"
import SearchInput from "../Topbar/components/SearchInput"
import Notification from "../Topbar/components/Notification"
import Divider from "../Topbar/components/Divider"
import Profile from "../Topbar/components/Profile"

function Topbar({ onOpenSidebar }) {
  return (
    <header className="sticky top-0 w-full z-20 min-h-20 bg-white/95 backdrop-blur border-b-2 primary-border-color flex justify-between items-center gap-3 ps-3 pe-3 sm:ps-6 sm:pe-6 py-3">
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <button
          type="button"
          aria-label="باز کردن منو"
          onClick={onOpenSidebar}
          className="size-10 shrink-0 flex-center border primary-border-color rounded-md text-xl text-zinc-700 cursor-pointer hover:bg-zinc-50 lg:hidden"
        >
          <HiOutlineMenu />
        </button>
        <SearchInput/>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <Notification/>
        <Divider/>
        <Profile/>
      </div>
    </header>
  )
}

export default Topbar
