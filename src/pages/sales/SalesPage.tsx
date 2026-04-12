import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDeleteSale, useSales } from '../../hooks/useSales'
import { Button } from '../../components/Button'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import { Table } from '../../components/Table'
import type { SaleStatus } from '../../types'

// Spanish labels for sale status
const statusLabel: Record<SaleStatus, string> = {
  confirmed: 'Confirmada',
  cancelled: 'Cancelada',
}

export function SalesPage() {
  const { data: sales = [], isLoading } = useSales()
  const deleteSale = useDeleteSale()

  const [pendingDelete, setPendingDelete] = useState<{ id: string; label: string } | null>(null)

  const handleConfirmDelete = () => {
    if (!pendingDelete) return
    deleteSale.mutate(pendingDelete.id)
    setPendingDelete(null)
  }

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
                <div className="flex items-center gap-2">
                  <Link
                    to={`/sales/${s.id}`}
                    className="inline-flex items-center gap-1.5 rounded-md bg-green-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-green-500 transition-colors"
                  >
                    {/* Eye icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                    <span className="hidden sm:inline">Ver</span>
                  </Link>
                  <Link
                    to={`/sales/${s.id}/edit`}
                    className="inline-flex items-center gap-1.5 rounded-md bg-yellow-500 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-yellow-400 transition-colors"
                  >
                    {/* Pencil icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                    <span className="hidden sm:inline">Editar</span>
                  </Link>
                  <button
                    onClick={() => setPendingDelete({ id: s.id, label: s.customer_name ? `"${s.customer_name}"` : 'esta venta' })}
                    disabled={deleteSale.isPending}
                    className="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-red-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {/* Trash icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <span className="hidden sm:inline">Eliminar</span>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}

      <ConfirmDialog
        open={!!pendingDelete}
        title="Eliminar venta"
        message={`¿Eliminar ${pendingDelete?.label}? Esta acción no se puede deshacer.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  )
}
