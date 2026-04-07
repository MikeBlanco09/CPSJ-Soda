import { Link } from 'react-router-dom'
import { usePurchaseOrders } from '../../hooks/usePurchaseOrders'
import { useSuppliers } from '../../hooks/useSuppliers'
import { Badge } from '../../components/Badge'
import { Button } from '../../components/Button'
import { Table } from '../../components/Table'
import type { OrderStatus } from '../../types'

const statusColor: Record<OrderStatus, 'gray' | 'blue' | 'green'> = {
  draft: 'gray',
  confirmed: 'blue',
  received: 'green',
}

export function PurchaseOrdersPage() {
  const { data: orders = [], isLoading } = usePurchaseOrders()
  const { data: suppliers = [] } = useSuppliers()

  const supplierName = (id: string | null) =>
    suppliers.find((s) => s.id === id)?.name ?? '—'

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Purchase Orders</h2>
        <Link to="/orders/new">
          <Button>+ New Order</Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-sm text-zinc-500">Loading…</p>
      ) : (
        <Table
          headers={['Date', 'Supplier', 'Status', '']}
          rows={orders.length}
          empty="No purchase orders yet."
        >
          {orders.map((o) => (
            <tr key={o.id} className="hover:bg-zinc-900/50 transition-colors">
              <td className="px-4 py-3 text-zinc-500 text-xs">{new Date(o.created_at).toLocaleDateString()}</td>
              <td className="px-4 py-3 font-medium text-white">{supplierName(o.supplier_id)}</td>
              <td className="px-4 py-3">
                <Badge color={statusColor[o.status]}>{o.status}</Badge>
              </td>
              <td className="px-4 py-3">
                <Link to={`/orders/${o.id}`} className="text-xs text-blue-400 hover:text-blue-300 hover:underline">
                  View
                </Link>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  )
}
