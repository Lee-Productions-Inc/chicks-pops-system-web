import axios from 'axios'

// ─────────────────────────────────────────────────────────────
// 🔧 API CONNECTION POINT
// This is the ONLY place the admin app needs to know the backend's
// address. It reads from .env (VITE_API_BASE_URL) — see .env.example.
// Do not hardcode URLs anywhere else in the app; import `api` instead.
// ─────────────────────────────────────────────────────────────
const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

export const api = axios.create({
  baseURL,
  headers: { Accept: 'application/json' },
})

// Attaches the Laravel Sanctum bearer token (if the admin is logged in)
// to every outgoing request. Token is set by AuthContext after login.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cp_admin_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Central 401 handling: if the token is invalid/expired, boot the admin
// back to /login rather than letting every page handle it separately.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('cp_admin_token')
      localStorage.removeItem('cp_admin_user')
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  },
)

// ─────────────────────────────────────────────────────────────
// Named request helpers, grouped by resource. Every page imports
// from here instead of calling axios directly — this is also the
// map of every real endpoint the backend (see /backend/routes/api.php)
// needs to expose.
// ─────────────────────────────────────────────────────────────
export const authApi = {
  login: (credentials) => api.post('/admin/login', credentials),
  logout: () => api.post('/admin/logout'),
  me: () => api.get('/admin/me'),
}

export const dashboardApi = {
  summary: (params) => api.get('/admin/dashboard/summary', { params }),
}

export const ordersApi = {
  list: (params) => api.get('/admin/orders', { params }),
  show: (id) => api.get(`/admin/orders/${encodeURIComponent(id)}`),
  updateStatus: (id, status) => api.patch(`/admin/orders/${encodeURIComponent(id)}/status`, { status }),
}

export const productsApi = {
  list: (params) => api.get('/admin/products', { params }),
  create: (data) => api.post('/admin/products', data),
  update: (id, data) => api.put(`/admin/products/${encodeURIComponent(id)}`, data),
  remove: (id) => api.delete(`/admin/products/${encodeURIComponent(id)}`),
}

export const inventoryApi = {
  list: (params) => api.get('/admin/inventory', { params }),
  create: (data) => api.post('/admin/inventory', data),
  update: (id, data) => api.put(`/admin/inventory/${encodeURIComponent(id)}`, data),
  remove: (id) => api.delete(`/admin/inventory/${encodeURIComponent(id)}`),
}

export const customersApi = {
  list: (params) => api.get('/admin/customers', { params }),
  show: (id) => api.get(`/admin/customers/${encodeURIComponent(id)}`),
  updateStatus: (id, status) => api.patch(`/admin/customers/${encodeURIComponent(id)}/status`, { status }),
}

export const salesApi = {
  list: (params) => api.get('/admin/sales', { params }),
}

export const reportsApi = {
  salesReport: (params) => api.get('/admin/reports/sales', { params }),
  bestSellers: (params) => api.get('/admin/reports/best-sellers', { params }),
}

export const deliveryApi = {
  list: (params) => api.get('/admin/deliveries', { params }),
  updateStatus: (id, status) => api.patch(`/admin/deliveries/${encodeURIComponent(id)}/status`, { status }),
}

export const settingsApi = {
  get: () => api.get('/admin/settings'),
  update: (data) => api.put('/admin/settings', data),
  updatePassword: (data) => api.put('/admin/settings/password', data),
  staff: () => api.get('/admin/settings/staff'),
  inviteStaff: (data) => api.post('/admin/settings/staff', data),
  removeStaff: (id) => api.delete(`/admin/settings/staff/${encodeURIComponent(id)}`),
  // Routed separately from update() above — these hit the encrypted,
  // write-only credential store (see backend/app/Models/IntegrationCredential.php),
  // never the plain settings table.
  getApiKeyStatus: () => api.get('/admin/settings/api-keys'),
  updateApiKeys: (data) => api.put('/admin/settings/api-keys', data),
}
