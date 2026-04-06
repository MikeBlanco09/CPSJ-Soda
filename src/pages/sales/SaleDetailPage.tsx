import { useNavigate, useParams } from 'react-router-dom'
import { useSale } from '../../hooks/useSales'
import { Button } from '../../components/Button'

export function SaleDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: sale, isLoading } = useSale(id ?? '')

  if (isLoading) return <p className="p-6 text-sm text-gray-400">Loading…</p>
  if (!sale) return <p className="p-6 text-sm text-red-500">Sale not found.</p>

  const total = sale.sale_items.reduce((sum, it) => sum + it.quantity * it.unit_price, 0)
  const date = new Date(sale.created_at).toLocaleString()

  return (
    <div className="p-6 max-w-xl space-y-5">
      {/* Screen-only actions */}
      <div className="no-print flex items-center gap-3">
        <Button onClick={() => window.print()}>Print Invoice</Button>
        <Button variant="secondary" onClick={() => navigate('/sales')}>Back</Button>
      </div>

      {/* Invoice — this part prints */}
      <div className="rounded-lg border border-gray-200 bg-white p-8 space-y-6 print-area">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Invoice</h1>
            <p className="text-sm text-gray-400 mt-1">{date}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-700">Customer</p>
            <p className="text-sm text-gray-900">{sale.customer_name || '(no name)'}</p>
          </div>
        </div>

        {sale.notes && (
          <p className="text-sm text-gray-500 italic">{sale.notes}</p>
        )}

        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-2 font-medium text-gray-500">Product</th>
              <th className="text-right py-2 font-medium text-gray-500">Qty</th>
              <th className="text-right py-2 font-medium text-gray-500">Unit Price</th>
              <th className="text-right py-2 font-medium text-gray-500">Subtotal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sale.sale_items.map((it) => (
              <tr key={it.id}>
                <td className="py-2 text-gray-900">
                  {it.products?.name ?? '—'}
                  {it.products?.unit && <span className="text-gray-400 ml-1">({it.products.unit})</span>}
                </td>
                <td className="py-2 text-right text-gray-700">{it.quantity}</td>
                <td className="py-2 text-right text-gray-700">${Number(it.unit_price).toFixed(2)}</td>
                <td className="py-2 text-right text-gray-900 font-medium">
                  ${(it.quantity * it.unit_price).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-gray-300">
              <td colSpan={3} className="py-3 text-right font-bold text-gray-900">Total</td>
              <td className="py-3 text-right font-bold text-gray-900 text-base">${total.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>

        <p className="text-center text-xs text-gray-400 pt-4 border-t border-gray-100">
          Thank you for your purchase.
        </p>
      </div>
    </div>
  )
}
