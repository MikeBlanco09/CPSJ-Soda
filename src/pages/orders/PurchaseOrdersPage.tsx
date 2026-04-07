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

// Spanish labels for order status
const statusLabel: Record<OrderStatus, string> = {
  draft: 'Borrador',
  confirmed: 'Confirmada',
  received: 'Recibida',
}

export function PurchaseOrdersPage() {
  const { data: orders = [], isLoading } = usePurchaseOrders()
  const { data: suppliers = [] } = useSuppliers()

  const supplierName = (id: string | null) =>
    suppliers.find((s) => s.id === id)?.name ?? '—'

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Órdenes de Compra</h2>
        <Link to="/orders/new">
          <Button>+ Nueva Orden</Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-sm text-zinc-500">Cargando…</p>
      ) : (
        <Table
          headers={['Fecha', 'Proveedor', 'Estado', '']}
          rows={orders.length}
          empty="Sin órdenes de compra registradas."
        >
          {orders.map((o) => (
            <tr key={o.id} className="hover:bg-zinc-900/50 transition-colors">
              <td className="px-4 py-3 text-zinc-500 text-xs">{new Date(o.created_at).toLocaleDateString()}</td>
              <td className="px-4 py-3 font-medium text-white">{supplierName(o.supplier_id)}</td>
              <td className="px-4 py-3">
                <Badge color={statusColor[o.status]}>{statusLabel[o.status]}</Badge>
              </td>
              <td className="px-4 py-3">
                <Link to={`/orders/${o.id}`} className="text-xs text-blue-400 hover:text-blue-300 hover:underline">
                  Ver
                </Link>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  )
}
