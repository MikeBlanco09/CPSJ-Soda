import { Link } from 'react-router-dom'
import { useSuppliers } from '../../hooks/useSuppliers'
import { Button } from '../../components/Button'
import { Table } from '../../components/Table'

export function SuppliersPage() {
  const { data: suppliers = [], isLoading } = useSuppliers()

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Proveedores</h2>
        <Link to="/suppliers/new">
          <Button>+ Nuevo Proveedor</Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-sm text-zinc-500">Cargando…</p>
      ) : (
        <Table
          headers={['Nombre', 'Contacto', 'Teléfono', 'Correo']}
          rows={suppliers.length}
          empty="Sin proveedores registrados."
        >
          {suppliers.map((s) => (
            <tr key={s.id} className="hover:bg-zinc-900/50 transition-colors">
              <td className="px-4 py-3 font-medium text-white">{s.name}</td>
              <td className="px-4 py-3 text-zinc-400">{s.contact_name ?? '—'}</td>
              <td className="px-4 py-3 text-zinc-400">{s.phone ?? '—'}</td>
              <td className="px-4 py-3 text-zinc-400">{s.email ?? '—'}</td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  )
}
