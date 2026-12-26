import { useState } from "react"
import { Outlet, ScrollRestoration, useNavigation } from "react-router"
import Sidebar from "../../features/Sidebar/Sidebar"
import Topbar from "../../features/Topbar/Topbar"
import BackgroundOverlay from "../common/BackgroundOverlay"
import PageSkeleton from "../common/PageSkeleton"

function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  // React Router keeps the previous page on screen while a lazy route chunk
  // loads (transition), so the Suspense fallback alone is never seen during
  // navigation. Show the skeleton explicitly while navigation is loading.
  const navigation = useNavigation()

  return (
    <main className="flex min-h-dvh">
        <ScrollRestoration />
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <section className="grow min-w-0 flex flex-col">
            <Topbar onOpenSidebar={() => setIsSidebarOpen(true)} />

            <div id="content" className="relative z-10 grow px-3 sm:px-6 pt-6">
                {navigation.state === "loading" ? <PageSkeleton/> : <Outlet/>}
            </div>

            <BackgroundOverlay/>
        </section>
    </main>
  )
}

export default DashboardLayout
