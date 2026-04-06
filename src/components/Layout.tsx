import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/products', label: 'Products', icon: '📦' },
  { to: '/suppliers', label: 'Suppliers', icon: '🏭' },
  { to: '/orders', label: 'Purchase Orders', icon: '🛒' },
  { to: '/sales', label: 'Sales', icon: '🧾' },
]

export function Layout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="no-print w-56 shrink-0 border-r border-gray-200 bg-white flex flex-col">
        <div className="px-5 py-5 border-b border-gray-100">
          <h1 className="text-base font-semibold text-gray-900 leading-tight">NGO Inventory</h1>
          <p className="text-xs text-gray-400 mt-0.5">Stock & Sales</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`
              }
            >
              <span>{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
