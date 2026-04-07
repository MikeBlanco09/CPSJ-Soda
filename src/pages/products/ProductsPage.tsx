import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDeleteProduct, useProducts } from '../../hooks/useProducts'
import { Badge } from '../../components/Badge'
import { Button } from '../../components/Button'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import { Table } from '../../components/Table'

export function ProductsPage() {
  const { data: products = [], isLoading } = useProducts()
  const deleteProduct = useDeleteProduct()
  const lowStock = products.filter((p) => p.stock_quantity <= p.min_stock)

  const [pendingDelete, setPendingDelete] = useState<{ id: string; name: string } | null>(null)

  const handleConfirmDelete = () => {
    if (!pendingDelete) return
    deleteProduct.mutate(pendingDelete.id)
    setPendingDelete(null)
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
                <div className="flex items-center gap-2">
                  <Link
                    to={`/products/${p.id}/edit`}
                    className="inline-flex items-center gap-1.5 rounded-md bg-yellow-500 px-2.5 py-1.5 text-xs font-medium text-black hover:bg-yellow-400 transition-colors"
                  >
                    {/* Pencil icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                    Editar
                  </Link>
                  <button
                    onClick={() => setPendingDelete({ id: p.id, name: p.name })}
                    disabled={deleteProduct.isPending}
                    className="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-red-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {/* Trash icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}

      <ConfirmDialog
        open={!!pendingDelete}
        title="Eliminar producto"
        message={`¿Eliminar "${pendingDelete?.name}"? Esta acción no se puede deshacer.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  )
}
