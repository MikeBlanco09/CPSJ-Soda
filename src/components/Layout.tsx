import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

export function Layout() {
  const location = useLocation()
  const isProductsActive = location.pathname.startsWith('/products') || location.pathname.startsWith('/categories')
  const [productsOpen, setProductsOpen] = useState(isProductsActive)

  return (
    <div className="flex min-h-screen bg-black">
      <aside className="no-print w-56 shrink-0 border-r border-zinc-800 bg-zinc-950 flex flex-col">
        <Link to="/sales/new" className="px-5 py-5 border-b border-zinc-800 block hover:bg-zinc-900 transition-colors">
          <h1 className="text-base font-semibold text-white leading-tight">CPSJ-Soda</h1>
          <p className="text-xs text-zinc-500 mt-0.5">Inventario y Ventas</p>
        </Link>
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {/* Productos dropdown */}
          <div>
            <button
              onClick={() => setProductsOpen((o) => !o)}
              className={`w-full flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isProductsActive
                  ? 'bg-blue-600 text-white'
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              <span>📦</span>
              <span className="flex-1 text-left">Productos</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-3.5 w-3.5 transition-transform ${productsOpen ? 'rotate-180' : ''}`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>

            {productsOpen && (
              <div className="mt-0.5 ml-3 pl-3 border-l border-zinc-800 space-y-0.5">
                <NavLink
                  to="/products"
                  end
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                    }`
                  }
                >
                  <span>📦</span>
                  Productos
                </NavLink>
                <NavLink
                  to="/categories"
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                    }`
                  }
                >
                  <span>🏷️</span>
                  Categorías
                </NavLink>
              </div>
            )}
          </div>

          {/* Other nav items */}
          {[
            { to: '/suppliers', label: 'Proveedores', icon: '🏭' },
            { to: '/sales', label: 'Ventas', icon: '🧾' },
            { to: '/orders', label: 'Órdenes de Compra', icon: '🛒' },
          ].map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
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
            + Nueva Factura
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
