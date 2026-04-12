import { useEffect, useState } from 'react'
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

const ICON_CATEGORIES = [
  {
    label: 'Bebidas',
    icons: ['🧃', '🥤', '🍺', '🍻', '🍾', '🍷', '🍸', '🍹', '🧋', '🍵', '☕', '🫖', '🧉', '🥂', '🍶', '🫗', '🧊', '💧', '🫧'],
  },
  {
    label: 'Frutas',
    icons: ['🍎', '🍊', '🍋', '🍌', '🍇', '🍓', '🍒', '🍑', '🥭', '🍍', '🥝', '🍈', '🫐', '🍉', '🍐', '🥥', '🍅', '🫒', '🍆'],
  },
  {
    label: 'Snacks',
    icons: ['🍿', '🥨', '🧂', '🍪', '🍫', '🍬', '🍭', '🍡', '🧁', '🍰', '🎂', '🍩', '🍦', '🍧', '🥜', '🌰', '🍘', '🍙', '🍚', '🥐', '🥖', '🥨', '🧇', '🥞', '🧈'],
  },
  {
    label: 'Lácteos',
    icons: ['🥛', '🧀', '🍦', '🥚', '🧆', '🫙'],
  },
  {
    label: 'Comida',
    icons: ['🍔', '🌮', '🌯', '🥗', '🍜', '🍝', '🍛', '🍲', '🥘', '🍱', '🥫', '🫙', '🥪', '🌭', '🍕', '🥙', '🧆', '🍣', '🍤', '🍗', '🥩', '🥓', '🍖', '🫔'],
  },
  {
    label: 'General',
    icons: ['📦', '🛒', '🏷️', '🧴', '🪣', '🧹', '🧺', '🪥', '🧻', '🪒', '🧼', '🪴', '🎁', '🛍️', '📫', '🗂️'],
  },
]

// Generates a unique SKU like "PRD-A3K9XZ"
const generateSku = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const random = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `PRD-${random}`
}

const numField = (emptyMsg: string, negativeMsg: string) =>
  z.number({ error: emptyMsg }).min(0, negativeMsg)

const schema = z.object({
  icon: z.string().nullable().optional(),
  name: z.string().min(1, 'El nombre es requerido'),
  category_id: z.string().optional(),
  supplier_id: z.string().optional(),
  cost_price: numField('Ingrese un precio de costo válido', 'El precio de costo no puede ser negativo'),
  sale_price: numField('Ingrese un precio de venta válido', 'El precio de venta no puede ser negativo'),
  stock_quantity: numField('Ingrese una cantidad en stock válida', 'La cantidad en stock no puede ser negativa'),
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
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const selectedIcon = watch('icon')
  const [iconTab, setIconTab] = useState(0)

  useEffect(() => {
    if (product) {
      reset({
        icon: product.icon,
        name: product.name,
        category_id: product.category_id ?? '',
        supplier_id: product.supplier_id ?? '',
        cost_price: product.cost_price,
        sale_price: product.sale_price,
        stock_quantity: product.stock_quantity,
      })
    }
  }, [product, reset])

  const onSubmit = async (values: FormValues) => {
    const payload = {
      ...values,
      icon: values.icon ?? null,
      category_id: values.category_id || null,
      supplier_id: values.supplier_id || null,
    }
    if (isEdit && id) {
      // Keep the existing SKU and min_stock when editing
      await updateProduct.mutateAsync({ id, sku: product!.sku, min_stock: product!.min_stock, ...payload })
    } else {
      await createProduct.mutateAsync({ sku: generateSku(), min_stock: 2, ...payload })
    }
    navigate('/products')
  }

  return (
    <div className="p-6 max-w-lg">
      <Button variant="secondary" onClick={() => navigate('/products')} className="mb-5">
        Volver
      </Button>
      <h2 className="text-xl font-semibold text-white mb-6">
        {isEdit ? 'Editar Producto' : 'Nuevo Producto'}
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Icon picker */}
        <div>
          <p className="text-sm font-medium text-zinc-300 mb-2">Ícono</p>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900 overflow-hidden">
            {/* Tabs */}
            <div className="flex overflow-x-auto border-b border-zinc-800 scrollbar-none">
              {ICON_CATEGORIES.map((cat, i) => (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setIconTab(i)}
                  className={`shrink-0 px-3 py-2 text-xs font-medium transition-colors ${
                    iconTab === i
                      ? 'text-white border-b-2 border-blue-500 bg-zinc-800'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            {/* Grid */}
            <div className="grid grid-cols-10 gap-1.5 p-3">
              <button
                type="button"
                onClick={() => setValue('icon', null)}
                className={`flex items-center justify-center h-9 w-9 rounded-md text-xs font-medium transition-colors ${
                  !selectedIcon
                    ? 'bg-blue-600 text-white ring-2 ring-blue-500'
                    : 'text-zinc-500 hover:bg-zinc-700 hover:text-white'
                }`}
              >
                —
              </button>
              {ICON_CATEGORIES[iconTab].icons.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setValue('icon', emoji)}
                  className={`flex items-center justify-center h-9 w-9 rounded-md text-xl transition-colors ${
                    selectedIcon === emoji
                      ? 'bg-blue-600 ring-2 ring-blue-500'
                      : 'hover:bg-zinc-700'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Input label="Nombre" error={errors.name?.message} {...register('name')} />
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
            step="1"
            error={errors.cost_price?.message}
            {...register('cost_price', { valueAsNumber: true })}
          />
          <Input
            label="Precio de Venta (₡)"
            type="number"
            step="1"
            error={errors.sale_price?.message}
            {...register('sale_price', { valueAsNumber: true })}
          />
        </div>
        <Input
          label="Cantidad en Stock"
          type="number"
          step="1"
          error={errors.stock_quantity?.message}
          {...register('stock_quantity', { valueAsNumber: true })}
        />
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
