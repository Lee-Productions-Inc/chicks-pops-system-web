// ─────────────────────────────────────────────────────────────
// DEMO DATA ONLY.
// Every page tries the real API first (see src/api/client.js) and
// falls back to this file only while that request is pending or if
// there's no backend running yet — so `npm run dev` looks right on
// day one. Safe to delete once your backend is live end-to-end.
// ─────────────────────────────────────────────────────────────

export const mockOrders = [
  { id: '#CP202609-028', customer: 'John Doe Fuk', items: 3, total: 280.0, status: 'Preparing', date: '2026-09-09T14:20:00+08:00' },
  { id: '#CP202609-038', customer: 'John Doe Fork', items: 2, total: 180.0, status: 'Out for Delivery', date: '2026-09-09T13:05:00+08:00' },
  { id: '#CP202609-041', customer: 'John Doe Spoon', items: 2, total: 180.0, status: 'Delivered', date: '2026-09-09T11:47:00+08:00' },
  { id: '#CP202609-042', customer: 'John Doe Knife', items: 10, total: 1480.0, status: 'Cancelled', date: '2026-09-09T10:12:00+08:00' },
]

export const mockDeliveries = [
  { orderId: '#CP202609-028', customer: 'John Doe Fuk', address: 'Zone 2 Urdaneta City, Pangasinan', status: 'Preparing' },
  { orderId: '#CP202609-038', customer: 'John Doe Fork', address: 'Villasis, Pangasinan', status: 'Out for Delivery' },
  { orderId: '#CP202609-041', customer: 'John Doe Spoon', address: 'America St. New Zealand Village', status: 'Delivered' },
  { orderId: '#CP202609-042', customer: 'John Doe Knife', address: 'Switzerland St., Muriel Subd.', status: 'Cancelled' },
]

export const mockInventory = [
  { id: 1, name: 'Rice', category: 'Staple Food', stock: 50, unit: 'kg', status: 'In stock' },
  { id: 2, name: 'Chicken', category: 'Meat', stock: 12, unit: 'kg', status: 'Low stock' },
  { id: 3, name: 'Pork', category: 'Meat', stock: 8, unit: 'kg', status: 'In stock' },
  { id: 4, name: 'Vegetables', category: 'Vegetables', stock: 0, unit: 'kg', status: 'No stock' },
]

export const mockProducts = [
  { id: 1, name: 'Chicken Teriyaki', category: 'Chicken meals', price: 85, stock: 120, status: 'In-Stock' },
  { id: 2, name: 'Sweet & Sour Chicken', category: 'Chicken meals', price: 85, stock: 98, status: 'In-Stock' },
  { id: 3, name: 'Cheese Popkens', category: 'Chicken meals', price: 85, stock: 78, status: 'Low-Stock' },
  { id: 4, name: 'SCP-Chickens', category: 'Chicken meals', price: 85, stock: 67, status: 'In-Stock' },
  { id: 5, name: 'Spicy Cheese Popkens', category: 'Chicken meals', price: 85, stock: 57, status: 'In-Stock' },
]

export const productCategories = ['All', 'Chicken meals', 'Rice meals', 'Combo meals', 'Add-ons', 'Drinks']

export const mockCustomers = [
  { id: 1, name: 'Sarah "Chic" Anderson', email: 'sarah.anderson@example.com', phone: '+63 917 123 4567', orders: 14, totalSpent: 2380.0, status: 'Active', joined: '2026-02-11' },
  { id: 2, name: 'Michael Tan', email: 'michael.tan@example.com', phone: '+63 918 222 1010', orders: 6, totalSpent: 980.0, status: 'Active', joined: '2026-04-02' },
  { id: 3, name: 'Maria Santos', email: 'maria.santos@example.com', phone: '+63 919 555 7788', orders: 21, totalSpent: 4120.0, status: 'Active', joined: '2025-11-19' },
  { id: 4, name: 'Robert Reyes', email: 'robert.reyes@example.com', phone: '+63 920 333 4455', orders: 2, totalSpent: 310.0, status: 'Blocked', joined: '2026-06-30' },
]

export const mockDailySales = [
  { date: 'Aug 21, 2026', orders: 28, amount: 4850.0 },
  { date: 'Aug 25, 2026', orders: 25, amount: 4320.0 },
  { date: 'Aug 29, 2026', orders: 22, amount: 3930.0 },
  { date: 'Sep 5, 2026', orders: 20, amount: 3620.0 },
  { date: 'Sep 9, 2026', orders: 15, amount: 3120.0 },
]

export const mockPaymentSplit = [
  { name: 'Cash on Delivery', value: 70, color: '#C8202E' },
  { name: 'Cash', value: 30, color: '#6B8FE8' },
]

export const mockWeeklySales = [
  { day: 'May 12', amount: 2800 },
  { day: 'May 13', amount: 3200 },
  { day: 'May 14', amount: 3450 },
  { day: 'May 15', amount: 3900 },
  { day: 'May 16', amount: 3700 },
  { day: 'May 17', amount: 4000 },
  { day: 'May 18', amount: 4200 },
]

export const mockBestSellers = [
  { name: 'Chicken Teriyaki', sold: 412, color: '#C8202E' },
  { name: 'Sweet & Sour Chicken', sold: 355, color: '#F4B93C' },
  { name: 'Cheese Popkens', sold: 298, color: '#5FAE7E' },
  { name: 'SCP-Chickens', sold: 240, color: '#6B8FE8' },
  { name: 'Spicy Cheese Popkens', sold: 187, color: '#E8748A' },
]

export const mockDashboardSummary = {
  totalSales: 4850.0,
  totalSalesChange: 12,
  totalOrders: 28,
  totalOrdersChange: 8,
  totalCustomers: 20,
  totalCustomersChange: 5,
  avgOrderValue: 178.21,
  avgOrderValueChange: 10,
}

export const mockReportsSummary = {
  totalSales: 28540.0,
  totalSalesChange: 15,
  totalOrders: 160,
  totalOrdersChange: 10,
  avgOrderValue: 178.38,
  avgOrderValueChange: 3,
}
