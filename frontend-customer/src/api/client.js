import axios from 'axios'

// 🔧 API CONNECTION POINT — see .env.example. Change VITE_API_BASE_URL,
// never hardcode a URL elsewhere in this app.
const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

export const api = axios.create({
  baseURL,
  headers: { Accept: 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cp_customer_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('cp_customer_token')
      localStorage.removeItem('cp_customer_user')
    }
    return Promise.reject(error)
  },
)

// ─────────────────────────────────────────────────────────────
// Named request helpers — this list is also the map of every
// endpoint /backend/routes/api.php needs to expose for the storefront.
// ─────────────────────────────────────────────────────────────
export const authApi = {
  register: (data) => api.post('/register', data),
  login: (data) => api.post('/login', data),
  logout: () => api.post('/logout'),
  me: () => api.get('/me'),
}

export const catalogApi = {
  categories: () => api.get('/categories'),
  products: (params) => api.get('/products', { params }),
  product: (id) => api.get(`/products/${encodeURIComponent(id)}`),
}

export const ordersApi = {
  create: (data) => api.post('/orders', data),
  list: (params) => api.get('/orders', { params }),
  show: (id) => api.get(`/orders/${encodeURIComponent(id)}`),
  reorder: (id) => api.post(`/orders/${encodeURIComponent(id)}/reorder`),
}

export const addressesApi = {
  list: () => api.get('/addresses'),
  create: (data) => api.post('/addresses', data),
  update: (id, data) => api.put(`/addresses/${encodeURIComponent(id)}`, data),
  remove: (id) => api.delete(`/addresses/${encodeURIComponent(id)}`),
}

export const paymentMethodsApi = {
  list: () => api.get('/payment-methods'),
  create: (data) => api.post('/payment-methods', data),
  remove: (id) => api.delete(`/payment-methods/${encodeURIComponent(id)}`),
}

export const accountApi = {
  updateProfile: (data) => api.put('/me', data),
  updatePassword: (data) => api.put('/me/password', data),
  updateNotificationPrefs: (data) => api.put('/me/notifications', data),
  deleteAccount: () => api.delete('/me'),
}
