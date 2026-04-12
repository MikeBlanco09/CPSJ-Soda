import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCategories, useDeleteCategory } from '../../hooks/useCategories'
import { useProducts } from '../../hooks/useProducts'
import { Button } from '../../components/Button'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import { Table } from '../../components/Table'

export function CategoriesPage() {
  const { data: categories = [], isLoading } = useCategories()
  const { data: products = [] } = useProducts()
  const deleteCategory = useDeleteCategory()

  const [pendingDelete, setPendingDelete] = useState<{ id: string; name: string } | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const handleConfirmDelete = () => {
    if (!pendingDelete) return
    deleteCategory.mutate(pendingDelete.id, {
      onError: () => setDeleteError('Esta categoría no puede eliminarse porque está asociada a productos existentes.'),
    })
    setPendingDelete(null)
  }

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Categorías</h2>
        <Link to="/categories/new">
          <Button>+ Nueva Categoría</Button>
        </Link>
      </div>

      {deleteError && (
        <div className="rounded-lg border border-red-900 bg-red-950/40 px-4 py-3 flex items-start justify-between gap-3">
          <p className="text-sm text-red-300">{deleteError}</p>
          <button onClick={() => setDeleteError(null)} className="text-red-400 hover:text-red-200 transition-colors shrink-0 cursor-pointer">✕</button>
        </div>
      )}

      {isLoading ? (
        <p className="text-sm text-zinc-500">Cargando…</p>
      ) : (
        <Table
          headers={['Nombre', 'Productos', 'Fecha de creación', '']}
          rows={categories.length}
          empty="Sin categorías registradas."
        >
          {categories.map((c) => (
            <tr key={c.id} className="hover:bg-zinc-900/50 transition-colors">
              <td className="px-4 py-3 font-medium text-white">{c.name}</td>
              <td className="px-4 py-3 text-zinc-400">{products.filter((p) => p.category_id === c.id).length}</td>
              <td className="px-4 py-3 text-zinc-500 text-xs">
                {new Date(c.created_at).toLocaleDateString()}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <Link
                    to={`/categories/${c.id}`}
                    className="inline-flex items-center gap-1.5 rounded-md bg-green-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-green-500 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                    <span className="hidden sm:inline">Ver</span>
                  </Link>
                  <Link
                    to={`/categories/${c.id}/edit`}
                    className="inline-flex items-center gap-1.5 rounded-md bg-yellow-500 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-yellow-400 transition-colors"
                  >
                    {/* Pencil icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                    <span className="hidden sm:inline">Editar</span>
                  </Link>
                  <button
                    onClick={() => setPendingDelete({ id: c.id, name: c.name })}
                    disabled={deleteCategory.isPending}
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
        title="Eliminar categoría"
        message={`¿Eliminar "${pendingDelete?.name}"? Esta acción no se puede deshacer.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  )
}
