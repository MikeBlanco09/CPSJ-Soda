import { Link } from 'react-router-dom'
import { useSales } from '../../hooks/useSales'
import { Button } from '../../components/Button'
import { Table } from '../../components/Table'
import type { SaleStatus } from '../../types'

// Spanish labels for sale status
const statusLabel: Record<SaleStatus, string> = {
  confirmed: 'Confirmada',
  cancelled: 'Cancelada',
}

export function SalesPage() {
  const { data: sales = [], isLoading } = useSales()

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Ventas</h2>
        <Link to="/sales/new">
          <Button>+ Nueva Venta</Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-sm text-zinc-500">Cargando…</p>
      ) : (
        <Table
          headers={['Fecha', 'Cliente', 'Estado', '']}
          rows={sales.length}
          empty="Sin ventas registradas."
        >
          {sales.map((s) => (
            <tr key={s.id} className="hover:bg-zinc-900/50 transition-colors">
              <td className="px-4 py-3 text-zinc-500 text-xs">{new Date(s.created_at).toLocaleDateString()}</td>
              <td className="px-4 py-3 font-medium text-white">{s.customer_name ?? '(sin nombre)'}</td>
              <td className="px-4 py-3 text-zinc-400">{statusLabel[s.status]}</td>
              <td className="px-4 py-3">
                <Link to={`/sales/${s.id}`} className="text-xs text-blue-400 hover:text-blue-300 hover:underline">
                  Ver / Imprimir
                </Link>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  )
}
