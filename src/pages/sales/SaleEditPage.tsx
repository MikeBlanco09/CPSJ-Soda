import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useSale, useUpdateSale } from '../../hooks/useSales'
import { Input } from '../../components/Input'
import { Button } from '../../components/Button'

const schema = z.object({
  customer_name: z.string().optional(),
  notes: z.string().optional(),
  sinpe_reference: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

export function SaleEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: sale, isLoading } = useSale(id ?? '')
  const updateSale = useUpdateSale()

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (sale) {
      reset({
        customer_name: sale.customer_name ?? '',
        notes: sale.notes ?? '',
        sinpe_reference: sale.sinpe_reference ?? '',
      })
    }
  }, [sale, reset])

  const onSubmit = async (values: FormValues) => {
    await updateSale.mutateAsync({
      id: id!,
      customer_name: values.customer_name ?? '',
      notes: values.notes ?? '',
      sinpe_reference: values.sinpe_reference ?? '',
    })
    navigate('/sales')
  }

  if (isLoading) return <p className="p-6 text-sm text-zinc-500">Cargando…</p>
  if (!sale) return <p className="p-6 text-sm text-blue-400">Venta no encontrada.</p>

  return (
    <div className="p-6 max-w-lg">
      <h2 className="text-xl font-semibold text-white mb-6">Editar Venta</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Nombre del Cliente (opcional)" {...register('customer_name')} />
        <Input label="Notas (opcional)" {...register('notes')} />
        <Input label="SINPE (opcional)" {...register('sinpe_reference')} />
        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando…' : 'Guardar Cambios'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/sales')}>
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  )
}
