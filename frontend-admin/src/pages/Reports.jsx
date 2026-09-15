import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import Topbar from '../components/layout/Topbar.jsx'
import StatCard from '../components/common/StatCard.jsx'
import { mockReportsSummary, mockWeeklySales, mockBestSellers } from '../data/mockData.js'

export default function Reports(props) {
  const [tab, setTab] = useState('sales')

  return (
    <>
      <Topbar title="Reports" {...props} />
      <main className="flex-1 space-y-5 p-4 sm:p-6">
        <div className="flex gap-2">
          <button
            onClick={() => setTab('sales')}
            className={`rounded-lg px-5 py-2.5 text-sm font-bold transition ${
              tab === 'sales' ? 'bg-brand-red text-white shadow' : 'bg-white text-brand-ink/70'
            }`}
          >
            Sales Report
          </button>
          <button
            onClick={() => setTab('bestseller')}
            className={`rounded-lg px-5 py-2.5 text-sm font-bold transition ${
              tab === 'bestseller' ? 'bg-brand-red text-white shadow' : 'bg-white text-brand-ink/70'
            }`}
          >
            Best-Seller Report
          </button>
        </div>

        {tab === 'sales' ? (
          <>
            <div>
              <h2 className="mb-3 font-bold text-brand-ink">Sales Summary</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard label="Total sales" value={`₱${mockReportsSummary.totalSales.toLocaleString()}`} change={mockReportsSummary.totalSalesChange} accent="#FCE1E4" iconColor="#C8202E" />
                <StatCard label="Total orders" value={mockReportsSummary.totalOrders} change={mockReportsSummary.totalOrdersChange} accent="#FDF1D3" iconColor="#DFA324" />
                <StatCard label="Average Order Value" value={`₱${mockReportsSummary.avgOrderValue}`} change={mockReportsSummary.avgOrderValueChange} accent="#E1F3E7" iconColor="#2F7A4C" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              <div className="rounded-2xl bg-white p-5 shadow-sm lg:col-span-2">
                <h2 className="mb-4 font-bold text-brand-ink">Weekly Sales</h2>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={mockWeeklySales}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F5E4C8" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#7A6A57' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#7A6A57' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₱${v / 1000}k`} />
                    <Tooltip formatter={(v) => [`₱${v.toLocaleString()}`, 'Sales']} />
                    <Bar dataKey="amount" fill="#C8202E" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <h2 className="mb-4 font-bold text-brand-ink">Best-Selling Products</h2>
                <ol className="space-y-3">
                  {mockBestSellers.map((p, idx) => (
                    <li key={p.name} className="flex items-center gap-3 text-sm">
                      <span className="w-4 text-brand-ink/40">{idx + 1}</span>
                      <span className="flex-1 truncate text-brand-ink/80">{p.name}</span>
                      <span className="font-semibold text-brand-ink">{p.sold}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="mb-4 font-bold text-brand-ink">Best-Seller Report</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-cream-dark text-xs uppercase tracking-wide text-brand-ink/40">
                    <th className="px-3 py-2">#</th>
                    <th className="px-3 py-2">Product</th>
                    <th className="px-3 py-2">Units Sold</th>
                    <th className="px-3 py-2">Est. Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-cream-dark">
                  {mockBestSellers.map((p, idx) => (
                    <tr key={p.name}>
                      <td className="px-3 py-3 text-brand-ink/50">{idx + 1}</td>
                      <td className="px-3 py-3 font-medium text-brand-ink">{p.name}</td>
                      <td className="px-3 py-3 text-brand-ink/70">{p.sold}</td>
                      <td className="px-3 py-3 text-brand-ink/70">₱{(p.sold * 85).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </>
  )
}
