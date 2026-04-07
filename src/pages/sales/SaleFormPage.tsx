import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useProducts } from '../../hooks/useProducts'
import { useCreateSale } from '../../hooks/useSales'
import { Input } from '../../components/Input'
import { Select } from '../../components/Select'
import { Button } from '../../components/Button'

const schema = z.object({
  customer_name: z.string().optional(),
  notes: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

interface LineItem {
  product_id: string
  quantity: number
  unit_price: number
}

export function SaleFormPage() {
  const navigate = useNavigate()
  const { data: products = [] } = useProducts()
  const createSale = useCreateSale()

  const [items, setItems] = useState<LineItem[]>([{ product_id: '', quantity: 1, unit_price: 0 }])
  const [stockError, setStockError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const addItem = () => setItems((prev) => [...prev, { product_id: '', quantity: 1, unit_price: 0 }])
  const removeItem = (i: number) => setItems((prev) => prev.filter((_, idx) => idx !== i))

  const updateItem = (i: number, field: keyof LineItem, value: string | number) => {
    setItems((prev) => {
      const next = [...prev]
      if (field === 'product_id') {
        const product = products.find((p) => p.id === value)
        next[i] = { ...next[i], product_id: String(value), unit_price: product?.sale_price ?? 0 }
      } else {
        next[i] = { ...next[i], [field]: Number(value) }
      }
      return next
    })
    setStockError(null)
  }

  const onSubmit = async (values: FormValues) => {
    setStockError(null)
    // Validate available stock before submitting
    for (const item of items) {
      if (!item.product_id) continue
      const product = products.find((p) => p.id === item.product_id)
      if (product && item.quantity > product.stock_quantity) {
        setStockError(
          `Stock insuficiente para "${product.name}". Disponible: ${product.stock_quantity} ${product.unit}`
        )
        return
      }
    }

    const validItems = items.filter((it) => it.product_id)
    const sale = await createSale.mutateAsync({
      customer_name: values.customer_name ?? '',
      notes: values.notes ?? '',
      items: validItems,
    })
    navigate(`/sales/${sale.id}`)
  }

  const total = items.reduce((sum, it) => sum + it.quantity * it.unit_price, 0)

  return (
    <div className="p-6 max-w-2xl space-y-6">
      <h2 className="text-xl font-semibold text-white">Nueva Venta</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Nombre del Cliente (opcional)" {...register('customer_name')} />
          <Input label="Notas (opcional)" {...register('notes')} />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-zinc-300">Artículos</p>
            <Button type="button" variant="secondary" size="sm" onClick={addItem}>+ Agregar Artículo</Button>
          </div>

          <div className="space-y-2">
            {items.map((item, i) => {
              const product = products.find((p) => p.id === item.product_id)
              const overStock = product && item.quantity > product.stock_quantity
              return (
                <div key={i} className="flex gap-2 items-end">
                  <div className="flex-1">
                    <Select
                      label={i === 0 ? 'Producto' : ''}
                      placeholder="— Seleccionar producto —"
                      options={products.map((p) => ({
                        value: p.id,
                        label: `${p.name} (stock: ${p.stock_quantity} ${p.unit})`,
                      }))}
                      value={item.product_id}
                      onChange={(e) => updateItem(i, 'product_id', e.target.value)}
                    />
                  </div>
                  <div className="w-24">
                    <Input
                      label={i === 0 ? 'Cantidad' : ''}
                      type="number"
                      step="0.01"
                      min="0"
                      value={item.quantity}
                      onChange={(e) => updateItem(i, 'quantity', e.target.value)}
                      className={overStock ? 'border-blue-600' : ''}
                    />
                  </div>
                  <div className="w-28">
                    <Input
                      label={i === 0 ? 'Precio Unitario ($)' : ''}
                      type="number"
                      step="0.01"
                      min="0"
                      value={item.unit_price}
                      onChange={(e) => updateItem(i, 'unit_price', e.target.value)}
                    />
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem(i)}
                    className="mb-0.5 text-zinc-500 hover:text-blue-400"
                  >
                    ✕
                  </Button>
                </div>
              )
            })}
          </div>

          {stockError && (
            <p className="text-sm text-blue-400 font-medium">{stockError}</p>
          )}

          <div className="text-right text-sm font-medium text-zinc-300 pt-1">
            Total: ${total.toFixed(2)}
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Confirmando…' : 'Confirmar Venta'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/sales')}>
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  )
}
