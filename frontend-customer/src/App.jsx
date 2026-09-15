import { Routes, Route, Navigate } from 'react-router'
import CustomerLayout from './components/layout/CustomerLayout.jsx'
import AccountLayout from './components/layout/AccountLayout.jsx'
import ProtectedRoute from './components/common/ProtectedRoute.jsx'

import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Menu from './pages/Menu.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Cart from './pages/Cart.jsx'
import OrderConfirmation from './pages/OrderConfirmation.jsx'
import MyOrders from './pages/MyOrders.jsx'
import TrackOrder from './pages/TrackOrder.jsx'
import Support from './pages/Support.jsx'
import TermsAndConditions from './pages/TermsAndConditions.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import DataUsagePolicy from './pages/DataUsagePolicy.jsx'

import Profile from './pages/account/Profile.jsx'
import Addresses from './pages/account/Addresses.jsx'
import PaymentMethods from './pages/account/PaymentMethods.jsx'
import OrderHistory from './pages/account/OrderHistory.jsx'
import AccountSettings from './pages/account/AccountSettings.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route index element={<Navigate to="/menu" replace />} />
        <Route path="menu" element={<Menu />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="support" element={<Support />} />

        <Route path="legal/terms" element={<TermsAndConditions />} />
        <Route path="legal/privacy" element={<PrivacyPolicy />} />
        <Route path="legal/data-usage" element={<DataUsagePolicy />} />

        <Route element={<ProtectedRoute />}>
          <Route path="orders" element={<MyOrders />} />
          <Route path="track/:orderId" element={<TrackOrder />} />
          <Route path="order-confirmed/:orderId" element={<OrderConfirmation />} />

          <Route path="account" element={<AccountLayout />}>
            <Route index element={<Profile />} />
            <Route path="addresses" element={<Addresses />} />
            <Route path="payment-methods" element={<PaymentMethods />} />
            <Route path="orders" element={<OrderHistory />} />
            <Route path="settings" element={<AccountSettings />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/menu" replace />} />
      </Route>
    </Routes>
  )
}
