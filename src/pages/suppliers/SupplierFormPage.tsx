import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCreateSupplier, useSupplier, useUpdateSupplier } from '../../hooks/useSuppliers'
import { Input } from '../../components/Input'
import { Button } from '../../components/Button'

const schema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  contact_name: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email('Correo inválido').optional().or(z.literal('')),
})

type FormValues = z.infer<typeof schema>

export function SupplierFormPage() {
  const { id } = useParams()
  const isEdit = !!id
  const navigate = useNavigate()

  const { data: supplier } = useSupplier(id ?? '')
  const createSupplier = useCreateSupplier()
  const updateSupplier = useUpdateSupplier()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (supplier) {
      reset({
        name: supplier.name,
        contact_name: supplier.contact_name ?? '',
        phone: supplier.phone ?? '',
        email: supplier.email ?? '',
      })
    }
  }, [supplier, reset])

  const onSubmit = async (values: FormValues) => {
    const payload = {
      name: values.name,
      contact_name: values.contact_name || null,
      phone: values.phone || null,
      email: values.email || null,
    }
    if (isEdit && id) {
      await updateSupplier.mutateAsync({ id, ...payload })
    } else {
      await createSupplier.mutateAsync(payload)
    }
    navigate('/suppliers')
  }

  return (
    <div className="p-6 max-w-lg">
      <h2 className="text-xl font-semibold text-white mb-6">
        {isEdit ? 'Editar Proveedor' : 'Nuevo Proveedor'}
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Nombre del Proveedor" error={errors.name?.message} {...register('name')} />
        <Input label="Nombre de Contacto" error={errors.contact_name?.message} {...register('contact_name')} />
        <Input label="Teléfono" error={errors.phone?.message} {...register('phone')} />
        <Input label="Correo Electrónico" type="email" error={errors.email?.message} {...register('email')} />
        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando…' : isEdit ? 'Guardar Cambios' : 'Crear Proveedor'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/suppliers')}>
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  )
}
