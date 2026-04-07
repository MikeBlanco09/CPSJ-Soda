import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCategory, useCreateCategory, useUpdateCategory } from '../../hooks/useCategories'
import { Input } from '../../components/Input'
import { Button } from '../../components/Button'

const schema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
})

type FormValues = z.infer<typeof schema>

export function CategoryFormPage() {
  const { id } = useParams()
  const isEdit = !!id
  const navigate = useNavigate()

  const { data: category } = useCategory(id ?? '')
  const createCategory = useCreateCategory()
  const updateCategory = useUpdateCategory()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (category) reset({ name: category.name })
  }, [category, reset])

  const onSubmit = async ({ name }: FormValues) => {
    if (isEdit && id) {
      await updateCategory.mutateAsync({ id, name })
    } else {
      await createCategory.mutateAsync(name)
    }
    navigate('/categories')
  }

  return (
    <div className="p-6 max-w-sm">
      <h2 className="text-xl font-semibold text-white mb-6">
        {isEdit ? 'Editar Categoría' : 'Nueva Categoría'}
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Nombre" error={errors.name?.message} {...register('name')} />
        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando…' : isEdit ? 'Guardar Cambios' : 'Crear Categoría'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/categories')}>
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  )
}
