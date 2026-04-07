import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCategories } from '../../hooks/useCategories'
import { useSuppliers } from '../../hooks/useSuppliers'
import { useCreateProduct, useProduct, useUpdateProduct } from '../../hooks/useProducts'
import { Input } from '../../components/Input'
import { Select } from '../../components/Select'
import { Button } from '../../components/Button'

// Generates a unique SKU like "PRD-A3K9XZ"
const generateSku = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const random = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `PRD-${random}`
}

const schema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  unit: z.string().min(1, 'La unidad es requerida'),
  category_id: z.string().optional(),
  supplier_id: z.string().optional(),
  cost_price: z.number().min(0, 'Debe ser 0 o más'),
  sale_price: z.number().min(0, 'Debe ser 0 o más'),
  stock_quantity: z.number().min(0, 'Debe ser 0 o más'),
  min_stock: z.number().min(0, 'Debe ser 0 o más'),
})

type FormValues = z.infer<typeof schema>

export function ProductFormPage() {
  const { id } = useParams()
  const isEdit = !!id
  const navigate = useNavigate()

  const { data: product } = useProduct(id ?? '')
  const { data: categories = [] } = useCategories()
  const { data: suppliers = [] } = useSuppliers()
  const createProduct = useCreateProduct()
  const updateProduct = useUpdateProduct()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (product) {
      reset({
        name: product.name,
        unit: product.unit,
        category_id: product.category_id ?? '',
        supplier_id: product.supplier_id ?? '',
        cost_price: product.cost_price,
        sale_price: product.sale_price,
        stock_quantity: product.stock_quantity,
        min_stock: product.min_stock,
      })
    }
  }, [product, reset])

  const onSubmit = async (values: FormValues) => {
    const payload = {
      ...values,
      category_id: values.category_id || null,
      supplier_id: values.supplier_id || null,
    }
    if (isEdit && id) {
      // Keep the existing SKU when editing
      await updateProduct.mutateAsync({ id, sku: product!.sku, ...payload })
    } else {
      await createProduct.mutateAsync({ sku: generateSku(), ...payload })
    }
    navigate('/products')
  }

  return (
    <div className="p-6 max-w-lg">
      <h2 className="text-xl font-semibold text-white mb-6">
        {isEdit ? 'Editar Producto' : 'Nuevo Producto'}
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Nombre" error={errors.name?.message} {...register('name')} />
        <Input label="Unidad (ej. kg, unidad, caja)" error={errors.unit?.message} {...register('unit')} />
        <Select
          label="Categoría"
          placeholder="— Seleccionar categoría —"
          options={categories.map((c) => ({ value: c.id, label: c.name }))}
          error={errors.category_id?.message}
          {...register('category_id')}
        />
        <Select
          label="Proveedor"
          placeholder="— Seleccionar proveedor —"
          options={suppliers.map((s) => ({ value: s.id, label: s.name }))}
          error={errors.supplier_id?.message}
          {...register('supplier_id')}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Precio de Costo (₡)"
            type="number"
            step="0.01"
            error={errors.cost_price?.message}
            {...register('cost_price', { valueAsNumber: true })}
          />
          <Input
            label="Precio de Venta (₡)"
            type="number"
            step="0.01"
            error={errors.sale_price?.message}
            {...register('sale_price', { valueAsNumber: true })}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Cantidad en Stock"
            type="number"
            step="0.01"
            error={errors.stock_quantity?.message}
            {...register('stock_quantity', { valueAsNumber: true })}
          />
          <Input
            label="Stock Mínimo (alerta)"
            type="number"
            step="0.01"
            error={errors.min_stock?.message}
            {...register('min_stock', { valueAsNumber: true })}
          />
        </div>
        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Guardando…' : isEdit ? 'Guardar Cambios' : 'Crear Producto'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/products')}>
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  )
}
