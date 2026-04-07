import { Link } from 'react-router-dom'
import { useSales } from '../../hooks/useSales'
import { Button } from '../../components/Button'
import { Table } from '../../components/Table'

export function SalesPage() {
  const { data: sales = [], isLoading } = useSales()

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Sales</h2>
        <Link to="/sales/new">
          <Button>+ New Sale</Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-sm text-zinc-500">Loading…</p>
      ) : (
        <Table
          headers={['Date', 'Customer', 'Status', '']}
          rows={sales.length}
          empty="No sales yet."
        >
          {sales.map((s) => (
            <tr key={s.id} className="hover:bg-zinc-900/50 transition-colors">
              <td className="px-4 py-3 text-zinc-500 text-xs">{new Date(s.created_at).toLocaleDateString()}</td>
              <td className="px-4 py-3 font-medium text-white">{s.customer_name ?? '(no name)'}</td>
              <td className="px-4 py-3 text-zinc-400">{s.status}</td>
              <td className="px-4 py-3">
                <Link to={`/sales/${s.id}`} className="text-xs text-blue-400 hover:text-blue-300 hover:underline">
                  View / Print
                </Link>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  )
}
