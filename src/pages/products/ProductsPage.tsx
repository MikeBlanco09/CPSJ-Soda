import { Link } from 'react-router-dom'
import { useProducts } from '../../hooks/useProducts'
import { Badge } from '../../components/Badge'
import { Button } from '../../components/Button'
import { Table } from '../../components/Table'

export function ProductsPage() {
  const { data: products = [], isLoading } = useProducts()
  const lowStock = products.filter((p) => p.stock_quantity <= p.min_stock)

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Products</h2>
        <Link to="/products/new">
          <Button>+ New Product</Button>
        </Link>
      </div>

      {lowStock.length > 0 && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-sm font-medium text-red-700 mb-1">Low stock alert</p>
          <div className="flex flex-wrap gap-1.5">
            {lowStock.map((p) => (
              <span key={p.id} className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
                ⚠ {p.name} ({p.stock_quantity} {p.unit})
              </span>
            ))}
          </div>
        </div>
      )}

      {isLoading ? (
        <p className="text-sm text-gray-400">Loading…</p>
      ) : (
        <Table
          headers={['Name', 'SKU', 'Unit', 'Cost Price', 'Sale Price', 'Stock', 'Min Stock', 'Status', '']}
          rows={products.length}
          empty="No products yet. Add your first product."
        >
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-900">{p.name}</td>
              <td className="px-4 py-3 text-gray-500 font-mono text-xs">{p.sku}</td>
              <td className="px-4 py-3 text-gray-500">{p.unit}</td>
              <td className="px-4 py-3 text-gray-500">${Number(p.cost_price).toFixed(2)}</td>
              <td className="px-4 py-3 text-gray-500">${Number(p.sale_price).toFixed(2)}</td>
              <td className="px-4 py-3 text-gray-900 font-medium">{p.stock_quantity}</td>
              <td className="px-4 py-3 text-gray-500">{p.min_stock}</td>
              <td className="px-4 py-3">
                {p.stock_quantity <= p.min_stock ? (
                  <Badge color="red">Low stock</Badge>
                ) : (
                  <Badge color="green">OK</Badge>
                )}
              </td>
              <td className="px-4 py-3">
                <Link to={`/products/${p.id}/edit`} className="text-xs text-blue-600 hover:underline">
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  )
}
