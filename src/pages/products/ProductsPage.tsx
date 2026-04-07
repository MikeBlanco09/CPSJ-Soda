import { Link } from 'react-router-dom'
import { useDeleteProduct, useProducts } from '../../hooks/useProducts'
import { Badge } from '../../components/Badge'
import { Button } from '../../components/Button'
import { Table } from '../../components/Table'

export function ProductsPage() {
  const { data: products = [], isLoading } = useProducts()
  const deleteProduct = useDeleteProduct()
  const lowStock = products.filter((p) => p.stock_quantity <= p.min_stock)

  const handleDelete = (id: string, name: string) => {
    if (!window.confirm(`¿Eliminar "${name}"? Esta acción no se puede deshacer.`)) return
    deleteProduct.mutate(id)
  }

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Productos</h2>
        <Link to="/products/new">
          <Button>+ Nuevo Producto</Button>
        </Link>
      </div>

      {lowStock.length > 0 && (
        <div className="rounded-lg border border-blue-900 bg-blue-950/40 px-4 py-3">
          <p className="text-sm font-medium text-blue-300 mb-1">Alerta de stock bajo</p>
          <div className="flex flex-wrap gap-1.5">
            {lowStock.map((p) => (
              <span key={p.id} className="inline-flex items-center gap-1 rounded-full bg-blue-900/50 px-2.5 py-0.5 text-xs font-medium text-blue-300 ring-1 ring-blue-800">
                ⚠ {p.name} ({p.stock_quantity} {p.unit})
              </span>
            ))}
          </div>
        </div>
      )}

      {isLoading ? (
        <p className="text-sm text-zinc-500">Cargando…</p>
      ) : (
        <Table
          headers={['Nombre', 'SKU', 'Unidad', 'Precio Costo', 'Precio Venta', 'Stock', 'Stock Mínimo', 'Estado', '']}
          rows={products.length}
          empty="Sin productos. Agrega el primero."
        >
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-zinc-900/50 transition-colors">
              <td className="px-4 py-3 font-medium text-white">{p.name}</td>
              <td className="px-4 py-3 text-zinc-500 font-mono text-xs">{p.sku}</td>
              <td className="px-4 py-3 text-zinc-400">{p.unit}</td>
              <td className="px-4 py-3 text-zinc-400">${Number(p.cost_price).toFixed(2)}</td>
              <td className="px-4 py-3 text-zinc-400">${Number(p.sale_price).toFixed(2)}</td>
              <td className="px-4 py-3 text-white font-medium">{p.stock_quantity}</td>
              <td className="px-4 py-3 text-zinc-500">{p.min_stock}</td>
              <td className="px-4 py-3">
                {p.stock_quantity <= p.min_stock ? (
                  <Badge color="red">Stock bajo</Badge>
                ) : (
                  <Badge color="green">OK</Badge>
                )}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Link to={`/products/${p.id}/edit`} className="text-xs text-blue-400 hover:text-blue-300 hover:underline">
                    Editar
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id, p.name)}
                    disabled={deleteProduct.isPending}
                    className="text-xs text-zinc-500 hover:text-blue-400 transition-colors disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  )
}
