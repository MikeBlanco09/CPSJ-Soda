import { useNavigate, useParams, Link } from 'react-router-dom'
import { useCategories } from '../../hooks/useCategories'
import { useProducts } from '../../hooks/useProducts'
import { Badge } from '../../components/Badge'
import { Button } from '../../components/Button'

export function CategoryDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: categories = [], isLoading } = useCategories()
  const { data: products = [] } = useProducts()

  const category = categories.find((c) => c.id === id)
  const categoryProducts = products
    .filter((p) => p.category_id === id)
    .sort((a, b) => a.name.localeCompare(b.name, 'es'))

  if (isLoading) return <p className="p-6 text-sm text-zinc-500">Cargando…</p>
  if (!category) return <p className="p-6 text-sm text-red-400">Categoría no encontrada.</p>

  return (
    <div className="p-6 max-w-2xl space-y-5">
      <div className="flex items-center gap-3">
        <Link to={`/categories/${id}/edit`}>
          <Button>Editar</Button>
        </Link>
        <Button variant="secondary" onClick={() => navigate('/categories')}>Volver</Button>
      </div>

      {/* Category info */}
      <div className="rounded-lg border border-zinc-800 bg-zinc-950 overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">{category.name}</h2>
          <span className="text-xs text-zinc-500">
            Creada el {new Date(category.created_at).toLocaleDateString('es')}
          </span>
        </div>
        <div className="px-5 py-3 text-sm text-zinc-400">
          {categoryProducts.length === 0
            ? 'Sin productos en esta categoría.'
            : `${categoryProducts.length} producto${categoryProducts.length !== 1 ? 's' : ''}`}
        </div>
      </div>

      {/* Products list */}
      {categoryProducts.length > 0 && (
        <div className="rounded-lg border border-zinc-800 bg-zinc-950 overflow-hidden">
          <div className="px-5 py-3 border-b border-zinc-800">
            <h3 className="text-sm font-medium text-zinc-300">Productos</h3>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="px-5 py-2.5 text-left text-xs font-medium text-zinc-500">Nombre</th>
                <th className="px-5 py-2.5 text-left text-xs font-medium text-zinc-500">Precio Venta</th>
                <th className="px-5 py-2.5 text-left text-xs font-medium text-zinc-500">Stock</th>
                <th className="px-5 py-2.5 text-left text-xs font-medium text-zinc-500">Estado</th>
                <th className="px-5 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {categoryProducts.map((p) => {
                const isLowStock = p.stock_quantity <= p.min_stock
                return (
                  <tr key={p.id} className="hover:bg-zinc-900/50 transition-colors">
                    <td className="px-5 py-3 text-white font-medium">
                      <span className="mr-2">{p.icon ?? '📦'}</span>
                      {p.name}
                    </td>
                    <td className="px-5 py-3 text-zinc-400">₡{Number(p.sale_price).toFixed(2)}</td>
                    <td className="px-5 py-3 text-white">{p.stock_quantity}</td>
                    <td className="px-5 py-3">
                      {isLowStock
                        ? <Badge color="red">Stock bajo</Badge>
                        : <Badge color="green">OK</Badge>}
                    </td>
                    <td className="px-5 py-3">
                      <Link
                        to={`/products/${p.id}`}
                        className="inline-flex items-center gap-1.5 rounded-md bg-green-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-green-500 transition-colors"
                      >
                        <span className="hidden sm:inline">Ver</span>
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
