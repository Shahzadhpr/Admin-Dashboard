import { useState } from "react"
import { Outlet, ScrollRestoration } from "react-router"
import Sidebar from "../../features/Sidebar/Sidebar"
import Topbar from "../../features/Topbar/Topbar"
import BackgroundOverlay from "../common/BackgroundOverlay"

function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <main className="flex min-h-dvh">
        <ScrollRestoration />
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <section className="grow min-w-0 flex flex-col">
            <Topbar onOpenSidebar={() => setIsSidebarOpen(true)} />

            <div id="content" className="relative z-10 grow px-3 sm:px-6 pt-6">
                <Outlet/>
            </div>

            <BackgroundOverlay/>
        </section>
    </main>
  )
}

export default DashboardLayout
