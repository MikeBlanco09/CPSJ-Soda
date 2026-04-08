import { useNavigate, useParams, Link } from 'react-router-dom'
import { useProduct } from '../../hooks/useProducts'
import { useCategories } from '../../hooks/useCategories'
import { useSuppliers } from '../../hooks/useSuppliers'
import { Badge } from '../../components/Badge'
import { Button } from '../../components/Button'

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: product, isLoading } = useProduct(id ?? '')
  const { data: categories = [] } = useCategories()
  const { data: suppliers = [] } = useSuppliers()

  if (isLoading) return <p className="p-6 text-sm text-zinc-500">Cargando…</p>
  if (!product) return <p className="p-6 text-sm text-red-400">Producto no encontrado.</p>

  const category = categories.find((c) => c.id === product.category_id)
  const supplier = suppliers.find((s) => s.id === product.supplier_id)
  const isLowStock = product.stock_quantity <= product.min_stock

  const rows: { label: string; value: React.ReactNode }[] = [
    { label: 'Nombre', value: product.name },
    { label: 'SKU', value: <span className="font-mono text-xs">{product.sku}</span> },
    { label: 'Categoría', value: category?.name ?? <span className="text-zinc-500">—</span> },
    { label: 'Proveedor', value: supplier?.name ?? <span className="text-zinc-500">—</span> },
    { label: 'Precio de Costo', value: `₡${Number(product.cost_price).toFixed(2)}` },
    { label: 'Precio de Venta', value: `₡${Number(product.sale_price).toFixed(2)}` },
    { label: 'Stock actual', value: product.stock_quantity },
    { label: 'Stock mínimo', value: product.min_stock },
    {
      label: 'Estado de stock',
      value: isLowStock
        ? <Badge color="red">Stock bajo</Badge>
        : <Badge color="green">OK</Badge>,
    },
    {
      label: 'Fecha de creación',
      value: new Date(product.created_at).toLocaleString('es'),
    },
  ]

  return (
    <div className="p-6 max-w-lg space-y-5">
      <div className="flex items-center gap-3">
        <Link to={`/products/${product.id}/edit`}>
          <Button>Editar</Button>
        </Link>
        <Button variant="secondary" onClick={() => navigate('/products')}>Volver</Button>
      </div>

      <div className="rounded-lg border border-zinc-800 bg-zinc-950 overflow-hidden">
        <div className="px-5 py-4 border-b border-zinc-800">
          <h2 className="text-base font-semibold text-white">{product.name}</h2>
        </div>
        <table className="w-full text-sm">
          <tbody className="divide-y divide-zinc-800/60">
            {rows.map(({ label, value }) => (
              <tr key={label}>
                <td className="px-5 py-3 text-zinc-500 w-40">{label}</td>
                <td className="px-5 py-3 text-white">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
