import { useEffect, useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { Calendar } from 'lucide-react'
import Topbar from '../components/layout/Topbar.jsx'
import StatCard from '../components/common/StatCard.jsx'
import { salesApi } from '../api/client.js'
import { mockDashboardSummary, mockDailySales, mockPaymentSplit } from '../data/mockData.js'

export default function Sales(props) {
  const [dailySales, setDailySales] = useState(mockDailySales)
  const [search, setSearch] = useState('')

  useEffect(() => {
    salesApi
      .list()
      .then((res) => setDailySales(res.data))
      .catch(() => {})
  }, [])

  const totalOrders = mockDashboardSummary.totalOrders
  const totalSales = mockDashboardSummary.totalSales
  const avgTotalOrders = (totalSales / totalOrders).toFixed(2)

  return (
    <>
      <Topbar showSearch searchValue={search} onSearchChange={setSearch} {...props} />
      <main className="flex-1 space-y-5 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-xl font-bold text-brand-ink">Sales Recording</h1>
          <button className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-brand-ink/70 shadow-sm">
            <Calendar className="h-4 w-4" />
            May 12, 2025 – May 16, 2026
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Total Sales" value={`₱${totalSales.toLocaleString()}`} change={mockDashboardSummary.totalSalesChange} accent="#FCE1E4" iconColor="#C8202E" />
          <StatCard label="Total orders" value={totalOrders} change={mockDashboardSummary.totalOrdersChange} accent="#FDF1D3" iconColor="#DFA324" />
          <StatCard label="Average total orders" value={avgTotalOrders} change={10} accent="#E1F3E7" iconColor="#2F7A4C" />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm lg:col-span-2">
            <h2 className="mb-4 font-bold text-brand-ink">Daily Sales</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-wide text-brand-ink/40">
                    <th className="pb-2">Date</th>
                    <th className="pb-2">Orders</th>
                    <th className="pb-2">Sales Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-cream-dark">
                  {dailySales.map((d) => (
                    <tr key={d.date}>
                      <td className="py-3 text-brand-ink/80">{d.date}</td>
                      <td className="py-3 text-brand-ink/80">{d.orders}</td>
                      <td className="py-3 font-medium text-brand-ink">₱{d.amount.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="mb-2 font-bold text-brand-ink">Payment method</h2>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={mockPaymentSplit} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={2}>
                  {mockPaymentSplit.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </>
  )
}
