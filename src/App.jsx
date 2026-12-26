import { RouterProvider } from "react-router"
import router from "./routes"
import { ToastProvider } from "./components/common/Toast"

function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  )
}

export default App
