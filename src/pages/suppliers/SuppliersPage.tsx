import { Link } from 'react-router-dom'
import { useSuppliers } from '../../hooks/useSuppliers'
import { Button } from '../../components/Button'
import { Table } from '../../components/Table'

export function SuppliersPage() {
  const { data: suppliers = [], isLoading } = useSuppliers()

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Suppliers</h2>
        <Link to="/suppliers/new">
          <Button>+ New Supplier</Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-sm text-gray-400">Loading…</p>
      ) : (
        <Table
          headers={['Name', 'Contact', 'Phone', 'Email']}
          rows={suppliers.length}
          empty="No suppliers yet."
        >
          {suppliers.map((s) => (
            <tr key={s.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-900">{s.name}</td>
              <td className="px-4 py-3 text-gray-500">{s.contact_name ?? '—'}</td>
              <td className="px-4 py-3 text-gray-500">{s.phone ?? '—'}</td>
              <td className="px-4 py-3 text-gray-500">{s.email ?? '—'}</td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  )
}
