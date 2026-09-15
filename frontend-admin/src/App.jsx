import { Routes, Route, Navigate } from 'react-router'
import { useAuth } from './context/AuthContext.jsx'
import ProtectedRoute from './components/common/ProtectedRoute.jsx'
import AdminLayout from './components/layout/AdminLayout.jsx'

import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Orders from './pages/Orders.jsx'
import Products from './pages/Products.jsx'
import Inventory from './pages/Inventory.jsx'
import Sales from './pages/Sales.jsx'
import Reports from './pages/Reports.jsx'
import Customers from './pages/Customers.jsx'
import Delivery from './pages/Delivery.jsx'
import Settings from './pages/Settings.jsx'

function Protected({ page }) {
  return (
    <ProtectedRoute>
      <AdminLayout>{page}</AdminLayout>
    </ProtectedRoute>
  )
}

export default function App() {
  const { isAuthenticated } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />

      <Route path="/dashboard" element={<Protected page={<Dashboard />} />} />
      <Route path="/orders" element={<Protected page={<Orders />} />} />
      <Route path="/products" element={<Protected page={<Products />} />} />
      <Route path="/inventory" element={<Protected page={<Inventory />} />} />
      <Route path="/sales" element={<Protected page={<Sales />} />} />
      <Route path="/reports" element={<Protected page={<Reports />} />} />
      <Route path="/customers" element={<Protected page={<Customers />} />} />
      <Route path="/delivery" element={<Protected page={<Delivery />} />} />
      <Route path="/settings" element={<Protected page={<Settings />} />} />

      <Route path="/" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
      <Route path="*" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
    </Routes>
  )
}
