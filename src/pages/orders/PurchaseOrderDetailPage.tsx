import { useNavigate, useParams } from 'react-router-dom'
import { useAdvanceOrderStatus, usePurchaseOrder } from '../../hooks/usePurchaseOrders'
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

// Spanish labels for the next action button
const nextActionLabel: Record<OrderStatus, string | null> = {
  draft: 'Confirmar Orden',
  confirmed: 'Marcar como Recibida',
  received: null,
}

export function PurchaseOrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: order, isLoading } = usePurchaseOrder(id ?? '')
  const { data: suppliers = [] } = useSuppliers()
  const advance = useAdvanceOrderStatus()

  if (isLoading) return <p className="p-6 text-sm text-zinc-500">Cargando…</p>
  if (!order) return <p className="p-6 text-sm text-blue-400">Orden no encontrada.</p>

  const supplier = suppliers.find((s) => s.id === order.supplier_id)
  const total = order.order_items.reduce((sum, it) => sum + it.quantity * it.unit_price, 0)
  const actionLabel = nextActionLabel[order.status]

  const handleAdvance = async () => {
    await advance.mutateAsync({ id: order.id, currentStatus: order.status })
  }

  return (
    <div className="p-6 space-y-5 max-w-2xl">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Orden de Compra</h2>
          <p className="text-sm text-zinc-500 mt-0.5">{new Date(order.created_at).toLocaleString()}</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge color={statusColor[order.status]}>{statusLabel[order.status]}</Badge>
          {actionLabel && (
            <Button onClick={handleAdvance} disabled={advance.isPending} size="sm">
              {advance.isPending ? 'Actualizando…' : actionLabel}
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={() => navigate('/orders')}>
            Volver
          </Button>
        </div>
      </div>

      <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 text-sm space-y-1">
        <p>
          <span className="text-zinc-500">Proveedor:</span>{' '}
          <span className="font-medium text-white">{supplier?.name ?? '—'}</span>
        </p>
        {order.notes && (
          <p>
            <span className="text-zinc-500">Notas:</span>{' '}
            <span className="text-zinc-300">{order.notes}</span>
          </p>
        )}
      </div>

      {order.status === 'received' && (
        <div className="rounded-lg border border-blue-900 bg-blue-950/40 px-4 py-2 text-sm text-blue-300">
          El stock ha sido actualizado para todos los artículos de esta orden.
        </div>
      )}

      <Table
        headers={['Producto', 'Unidad', 'Cantidad', 'Precio Unitario', 'Subtotal']}
        rows={order.order_items.length}
        empty="Sin artículos."
      >
        {order.order_items.map((it) => (
          <tr key={it.id} className="hover:bg-zinc-900/50 transition-colors">
            <td className="px-4 py-3 font-medium text-white">{it.products?.name ?? '—'}</td>
            <td className="px-4 py-3 text-zinc-500">{it.products?.unit ?? '—'}</td>
            <td className="px-4 py-3 text-zinc-300">{it.quantity}</td>
            <td className="px-4 py-3 text-zinc-300">${Number(it.unit_price).toFixed(2)}</td>
            <td className="px-4 py-3 text-zinc-300">${(it.quantity * it.unit_price).toFixed(2)}</td>
          </tr>
        ))}
      </Table>

      <div className="text-right text-sm font-semibold text-white">
        Total: ${total.toFixed(2)}
      </div>
    </div>
  )
}
