import { createBrowserRouter } from "react-router";
import DashboardLayout from "./components/Layout/dashboardLayout"
import PageSkeleton from "./components/common/PageSkeleton"
import { ChunkErrorMessage, RouteChunkError } from "./components/common/ChunkErrorBoundary"
import {
  consumeChunkRedirect,
  isChunkLoadError,
  recoverFromStaleChunk,
} from "./utils/chunkRecovery"

// After a stale-chunk recovery reload, land on the page the user was
// navigating to instead of the page they were leaving.
const chunkRedirect = consumeChunkRedirect()
if (chunkRedirect && chunkRedirect !== window.location.pathname) {
  window.history.replaceState(null, "", chunkRedirect)
}

// Router-level lazy routes (instead of React.lazy + Suspense): navigation
// state becomes "loading" while the page chunk downloads, so the layout can
// show PageSkeleton immediately instead of silently keeping the previous
// page on screen. A failed chunk (stale after a deploy) triggers one
// guarded auto-refresh back to the intended page; if it still fails, a
// Persian message is rendered instead of a raw English error or blank page.
const lazyPage = (load) => async () => {
  try {
    const page = await load()
    return { Component: page.default }
  } catch (error) {
    console.error(error)
    const isStaleChunk = isChunkLoadError(error)
    const destination = router.state.navigation.location?.pathname
    if (isStaleChunk && recoverFromStaleChunk(destination)) {
      // Reload in progress; never resolve so no blank page flashes.
      return new Promise(() => {})
    }
    return { Component: () => <ChunkErrorMessage isStaleChunk={isStaleChunk} /> }
  }
}

const page = (load) => ({
  lazy: lazyPage(load),
  ErrorBoundary: RouteChunkError,
})

const router = createBrowserRouter([
    {
        path: "/",
        element: <DashboardLayout/>,
        ErrorBoundary: RouteChunkError,
        HydrateFallback: () => (
          <div className="px-3 sm:px-6 pt-6">
            <PageSkeleton />
          </div>
        ),
        children : [
            { index: true, ...page(() => import("./pages/Home/Home")) },
            { path: "Products", ...page(() => import("./pages/Products/Products")) },
            { path: "Users", ...page(() => import("./pages/Users/Users")) },
            { path: "Tickets", ...page(() => import("./pages/Tickets/Tickets")) },
            { path: "Comments", ...page(() => import("./pages/Comments/Comments")) },
            { path: "TicketsDetails/:id?", ...page(() => import("./pages/TicketsDetails/TicketsDetails")) },
            { path: "*", ...page(() => import("./pages/NotFound/NotFound")) },
        ]
    },
])

export default router
