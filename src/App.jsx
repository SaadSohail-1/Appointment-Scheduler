import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from '@/layouts/Layout'
import Home from '@/pages/Home'
import AdminDashboard from '@/features/admin/AdminDashboard'
import ErrorPage from '@/pages/ErrorPage'
import ClientBooking from '@/features/client/ClientBooking'
import ProtectedRoute from '@/components/ProtectedRoute'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {path: "/", element: <Home />},
      {path: "/client", element: <ClientBooking />},
      {
        element: <ProtectedRoute />,
        children: [
          {path: "/admin", element: <AdminDashboard />}
        ]
      }, 
    ]
  }
])

function App() {
  return (
  <>
    <RouterProvider router={router}/>
  </>
)}

export default App
