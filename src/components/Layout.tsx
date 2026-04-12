import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

export function Layout() {
  const location = useLocation()
  const isProductsActive = location.pathname.startsWith('/products') || location.pathname.startsWith('/categories')
  const [productsOpen, setProductsOpen] = useState(isProductsActive)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : true
  })

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle('light', !next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  useEffect(() => {
    document.documentElement.classList.toggle('light', !isDark)
  }, [])

  // Close drawer on route change
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  const closeMenu = () => setIsMenuOpen(false)

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
    }`

  const sidebar = (
    <aside className="w-56 shrink-0 border-r border-zinc-800 bg-zinc-950 flex flex-col h-full">
      <Link to="/sales/new" onClick={closeMenu} className="px-5 py-5 border-b border-zinc-800 block hover:bg-zinc-900 transition-colors">
        <h1 className="text-base font-semibold text-white leading-tight">CPSJ-Soda</h1>
        <p className="text-xs text-zinc-500 mt-0.5">Inventario y Ventas</p>
      </Link>
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {/* Productos dropdown */}
        <div>
          <button
            onClick={() => setProductsOpen((o) => !o)}
            className={`w-full flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              isProductsActive ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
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
              <NavLink to="/products" end className={navLinkClass} onClick={closeMenu}>
                <span>📦</span>
                Productos
              </NavLink>
              <NavLink to="/categories" className={navLinkClass} onClick={closeMenu}>
                <span>🏷️</span>
                Categorías
              </NavLink>
            </div>
          )}
        </div>

        {/* Other nav items */}
        {[
          { to: '/sales', label: 'Ventas', icon: '🧾' },
          { to: '/suppliers', label: 'Proveedores', icon: '🏭' },
        ].map(({ to, label, icon }) => (
          <NavLink key={to} to={to} className={navLinkClass} onClick={closeMenu}>
            <span>{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )

  return (
    <div className="flex min-h-screen bg-black">
      {/* Desktop sidebar */}
      <div className="no-print hidden md:flex flex-col w-56 shrink-0">
        {sidebar}
      </div>

      {/* Mobile drawer backdrop */}
      {isMenuOpen && (
        <div
          className="no-print fixed inset-0 z-30 bg-black/60 md:hidden"
          onClick={closeMenu}
        />
      )}

      {/* Mobile drawer */}
      <div
        className={`no-print fixed inset-y-0 left-0 z-40 flex flex-col w-56 transition-transform duration-300 md:hidden ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebar}
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-0 min-w-0">
        <header className="no-print flex items-center justify-between px-4 md:px-6 py-3 border-b border-zinc-800 bg-zinc-950 shrink-0 gap-3">
          {/* Hamburger — mobile only */}
          <button
            onClick={() => setIsMenuOpen((o) => !o)}
            className="md:hidden flex items-center justify-center h-8 w-8 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="Abrir menú"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <Link
            to="/sales/new"
            className="inline-flex items-center gap-1.5 rounded-md bg-green-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
          >
            + Nueva Venta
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

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="no-print fixed bottom-4 right-4 z-50 flex items-center justify-center h-10 w-10 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors cursor-pointer shadow-lg"
        title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      >
        {isDark ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        )}
      </button>
    </div>
  )
}
