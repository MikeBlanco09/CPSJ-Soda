import { useNavigate, useParams } from 'react-router-dom'
import { useSale } from '../../hooks/useSales'
import { Button } from '../../components/Button'

export function SaleDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: sale, isLoading } = useSale(id ?? '')

  if (isLoading) return <p className="p-6 text-sm text-zinc-500">Cargando…</p>
  if (!sale) return <p className="p-6 text-sm text-blue-400">Venta no encontrada.</p>

  const total = sale.sale_items.reduce((sum, it) => sum + it.quantity * it.unit_price, 0)
  const date = new Date(sale.created_at).toLocaleString('es')

  return (
    <div className="p-6 max-w-xl space-y-5 print:max-w-none print:p-0">
      {/* Screen-only actions */}
      <div className="no-print flex items-center gap-3">
        <Button onClick={() => window.print()}>Imprimir Factura</Button>
        <Button variant="secondary" onClick={() => navigate('/sales')}>Volver</Button>
      </div>

      {/* Invoice — this section prints */}
      <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-8 space-y-6 print-area">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-xl font-bold text-white">Factura</h1>
            <p className="text-sm text-zinc-500 mt-1">{date}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-zinc-400">Cliente</p>
            <p className="text-sm text-white">{sale.customer_name || '(sin nombre)'}</p>
          </div>
        </div>

        {sale.notes && (
          <p className="text-sm text-zinc-500 italic">{sale.notes}</p>
        )}

        {sale.sinpe_reference && (
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium text-zinc-400">SINPE:</span>
            <span className="text-white font-mono">{sale.sinpe_reference}</span>
          </div>
        )}

        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="py-2 w-6" />
              <th className="text-left py-2 font-medium text-zinc-500">Producto</th>
              <th className="text-right py-2 font-medium text-zinc-500">Cantidad</th>
              <th className="text-right py-2 font-medium text-zinc-500">Precio Unit.</th>
              <th className="text-right py-2 font-medium text-zinc-500">Subtotal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {sale.sale_items.map((it) => (
              <tr key={it.id}>
                <td className="py-2 pr-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                  </svg>
                </td>
                <td className="py-2 text-white">
                  {it.products?.name ?? '—'}
                </td>
                <td className="py-2 text-right text-zinc-300">{it.quantity}</td>
                <td className="py-2 text-right text-zinc-300">₡{Number(it.unit_price).toFixed(2)}</td>
                <td className="py-2 text-right text-white font-medium">
                  ₡{(it.quantity * it.unit_price).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-zinc-700">
              <td colSpan={4} className="py-3 text-right font-bold text-zinc-300">Total</td>
              <td className="py-3 text-right font-bold text-white text-base">₡{total.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>

        <p className="text-center text-xs text-zinc-600 pt-4 border-t border-zinc-800">
          Gracias por su compra.
        </p>
      </div>
    </div>
  )
}
