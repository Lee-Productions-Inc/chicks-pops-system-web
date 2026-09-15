import { useState, cloneElement } from 'react'
import Sidebar from './Sidebar.jsx'

// Wraps every protected page. The page component itself passes its own
// Topbar props through so each page controls its own title/search bar
// without duplicating the shell markup.
export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-brand-cream">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        {cloneElement(children, { onMenuClick: () => setSidebarOpen(true) })}
      </div>
    </div>
  )
}
