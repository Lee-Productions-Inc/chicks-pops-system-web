import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import {
  Wallet,
  ClipboardList,
  Users,
  Gauge,
  Boxes,
  Package,
  BarChart3,
  FileText,
  Truck,
  Settings as SettingsIcon,
} from 'lucide-react'
import Topbar from '../components/layout/Topbar.jsx'
import StatusBadge from '../components/common/StatusBadge.jsx'
import StatCard from '../components/common/StatCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { dashboardApi } from '../api/client.js'
import { mockDashboardSummary, mockWeeklySales, mockBestSellers, mockOrders } from '../data/mockData.js'

const QUICK_LINKS = [
  { to: '/inventory', label: 'Inventory', icon: Boxes, bg: '#7E0F1C' },
  { to: '/products', label: 'Products', icon: Package, bg: '#F4B93C' },
  { to: '/sales', label: 'Sales', icon: BarChart3, bg: '#5FAE7E' },
  { to: '/reports', label: 'Reports', icon: FileText, bg: '#6B8FE8' },
  { to: '/delivery', label: 'Delivery', icon: Truck, bg: '#8B6FD6' },
  { to: '/settings', label: 'Settings', icon: SettingsIcon, bg: '#E08A3C' },
]

export default function Dashboard(props) {
  const { user } = useAuth()
  const [summary, setSummary] = useState(mockDashboardSummary)

  useEffect(() => {
    // 🔧 Wire-up point: falls back to mock data if the backend isn't running yet.
    dashboardApi
      .summary()
      .then((res) => setSummary(res.data))
      .catch(() => {})
  }, [])

  return (
    <>
      <Topbar
        title={`Welcome, ${user?.name?.split(' ')[0] || 'Admin'}!`}
        subtitle="Here's the overview of your business today"
        {...props}
      />
      <main className="flex-1 space-y-5 p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Wallet} accent="#FCE1E4" iconColor="#C8202E" label="Total sales" value={`₱${summary.totalSales.toLocaleString()}`} change={summary.totalSalesChange} />
          <StatCard icon={ClipboardList} accent="#FDF1D3" iconColor="#DFA324" label="Total orders" value={summary.totalOrders} change={summary.totalOrdersChange} />
          <StatCard icon={Users} accent="#E1F3E7" iconColor="#2F7A4C" label="Total customers" value={summary.totalCustomers} change={summary.totalCustomersChange} />
          <StatCard icon={Gauge} accent="#EDE6FB" iconColor="#7C5CD9" label="Average order value" value={`₱${summary.avgOrderValue}`} change={summary.avgOrderValueChange} />
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm xl:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold text-brand-ink">Sales Overview</h2>
              <select className="rounded-lg border border-brand-cream-dark bg-brand-cream/40 px-3 py-1.5 text-xs font-medium text-brand-ink/70">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>This Month</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={mockWeeklySales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F5E4C8" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#7A6A57' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#7A6A57' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₱${v / 1000}k`} />
                <Tooltip formatter={(v) => [`₱${v.toLocaleString()}`, 'Sales']} />
                <Line type="monotone" dataKey="amount" stroke="#C8202E" strokeWidth={3} dot={{ r: 4, fill: '#C8202E' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-bold text-brand-ink">Top selling products</h2>
            <ul className="space-y-3">
              {mockBestSellers.map((p) => (
                <li key={p.name} className="flex items-center gap-3 text-sm">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="flex-1 truncate text-brand-ink/80">{p.name}</span>
                  <span className="font-semibold text-brand-ink">{p.sold}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm xl:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold text-brand-ink">Recent Orders</h2>
              <Link to="/orders" className="text-sm font-semibold text-brand-red hover:underline">
                View All
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-wide text-brand-ink/40">
                    <th className="pb-2">Order ID</th>
                    <th className="pb-2">Customer</th>
                    <th className="pb-2">Total</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-cream-dark">
                  {mockOrders.slice(0, 4).map((o) => (
                    <tr key={o.id}>
                      <td className="py-2.5 font-medium text-brand-ink">{o.id}</td>
                      <td className="py-2.5 text-brand-ink/70">{o.customer}</td>
                      <td className="py-2.5 text-brand-ink/70">₱{o.total.toLocaleString()}</td>
                      <td className="py-2.5">
                        <StatusBadge status={o.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="relative flex flex-col justify-end overflow-hidden rounded-2xl bg-brand-red p-6 text-white shadow-sm">
            <p className="text-2xl font-black leading-tight">
              Taste The
              <br />
              Crunch. Love
              <br />
              The Flavor.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {QUICK_LINKS.map(({ to, label, icon: Icon, bg }) => (
            <Link
              key={to}
              to={to}
              className="flex flex-col items-center gap-2 rounded-xl p-4 text-white shadow-sm transition hover:opacity-90"
              style={{ backgroundColor: bg }}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-semibold">{label}</span>
            </Link>
          ))}
        </div>
      </main>
    </>
  )
}

