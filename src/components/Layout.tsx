import { Link, NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/products', label: 'Productos', icon: '📦' },
  { to: '/categories', label: 'Categorías', icon: '🏷️' },
  { to: '/suppliers', label: 'Proveedores', icon: '🏭' },
  { to: '/orders', label: 'Órdenes de Compra', icon: '🛒' },
  { to: '/sales', label: 'Ventas', icon: '🧾' },
]

export function Layout() {
  return (
    <div className="flex min-h-screen bg-black">
      <aside className="no-print w-56 shrink-0 border-r border-zinc-800 bg-zinc-950 flex flex-col">
        <Link to="/sales/new" className="px-5 py-5 border-b border-zinc-800 block hover:bg-zinc-900 transition-colors">
          <h1 className="text-base font-semibold text-white leading-tight">CPSJ-Soda</h1>
          <p className="text-xs text-zinc-500 mt-0.5">Inventario y Ventas</p>
        </Link>
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                }`
              }
            >
              <span>{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-auto bg-black">
        <Outlet />
      </main>
    </div>
  )
}
