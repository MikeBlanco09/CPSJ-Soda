import { Link, NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/products', label: 'Productos', icon: '📦' },
  { to: '/categories', label: 'Categorías', icon: '🏷️' },
  { to: '/suppliers', label: 'Proveedores', icon: '🏭' },
  { to: '/sales', label: 'Ventas', icon: '🧾' },
  { to: '/orders', label: 'Órdenes de Compra', icon: '🛒' },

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
                `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${isActive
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

      <div className="flex-1 flex flex-col min-h-0">
        <header className="no-print flex items-center justify-between px-6 py-3 border-b border-zinc-800 bg-zinc-950 shrink-0">
          <Link
            to="/sales/new"
            className="text-sm font-medium text-zinc-300 hover:text-white transition-colors"
          >
            + Factura nueva
          </Link>
          <div className="flex items-center justify-center h-8 w-8 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
        </header>
        <main className="flex-1 overflow-auto bg-black">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
