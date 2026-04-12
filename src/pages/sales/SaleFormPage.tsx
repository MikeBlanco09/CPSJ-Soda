import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useProducts } from '../../hooks/useProducts'
import { useCategories } from '../../hooks/useCategories'
import { useCreateSale } from '../../hooks/useSales'
import { Input } from '../../components/Input'
import { Button } from '../../components/Button'

const schema = z.object({
  customer_name: z.string().optional(),
  notes: z.string().optional(),
  sinpe_reference: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

interface CartItem {
  product_id: string
  name: string
  quantity: number
  unit_price: number
  stock_quantity: number
}

export function SaleFormPage() {
  const navigate = useNavigate()
  const { data: products = [] } = useProducts()
  const { data: categories = [] } = useCategories()
  const createSale = useCreateSale()

  // cart: keyed by product_id for O(1) lookup
  const [cart, setCart] = useState<Record<string, CartItem>>({})
  const [stockError, setStockError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<string | null>(null) // null = All

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const addToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    if (!product) return
    setStockError(null)
    setCart((prev) => {
      const existing = prev[productId]
      const newQty = (existing?.quantity ?? 0) + 1
      if (newQty > product.stock_quantity) {
        setStockError(`Stock insuficiente para "${product.name}". Disponible: ${product.stock_quantity}`)
        return prev
      }
      return {
        ...prev,
        [productId]: {
          product_id: productId,
          name: product.name,
          quantity: newQty,
          unit_price: product.sale_price,
          stock_quantity: product.stock_quantity,
        },
      }
    })
  }

  const updateQty = (productId: string, delta: number) => {
    setStockError(null)
    setCart((prev) => {
      const item = prev[productId]
      if (!item) return prev
      const newQty = item.quantity + delta
      if (newQty <= 0) {
        const next = { ...prev }
        delete next[productId]
        return next
      }
      if (newQty > item.stock_quantity) {
        setStockError(`Stock insuficiente para "${item.name}". Disponible: ${item.stock_quantity}`)
        return prev
      }
      return { ...prev, [productId]: { ...item, quantity: newQty } }
    })
  }

  const cartItems = Object.values(cart)
  const total = cartItems.reduce((sum, it) => sum + it.quantity * it.unit_price, 0)

  const onSubmit = async (values: FormValues) => {
    if (cartItems.length === 0) {
      setStockError('Agrega al menos un producto antes de confirmar.')
      return
    }
    setStockError(null)
    const sale = await createSale.mutateAsync({
      customer_name: values.customer_name ?? '',
      notes: values.notes ?? '',
      sinpe_reference: values.sinpe_reference ?? '',
      items: cartItems.map(({ product_id, quantity, unit_price }) => ({ product_id, quantity, unit_price })),
    })
    navigate(`/sales/${sale.id}`)
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <h2 className="text-xl font-semibold text-white">Nueva Venta</h2>

      {/* Product cards with category tabs */}
      <div>
        <p className="text-sm font-medium text-zinc-400 mb-3">Seleccionar productos</p>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {[{ id: null, name: 'Todos' }, ...categories, { id: '__none__', name: 'Sin categoría' }].map((tab) => (
            <button
              key={tab.id ?? 'all'}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={[
                'px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer',
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white',
              ].join(' ')}
            >
              {tab.name}
            </button>
          ))}
        </div>

        <div className="overflow-y-auto max-h-[420px] pr-1">
          {products.length === 0 ? (
            <p className="text-sm text-zinc-500 py-6 text-center">No hay productos disponibles. Agrega productos antes de crear una venta.</p>
          ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {products.filter((p) => {
              if (activeTab === null) return true
              if (activeTab === '__none__') return !p.category_id
              return p.category_id === activeTab
            }).map((product) => {
              const inCart = cart[product.id]
              const outOfStock = product.stock_quantity <= 0
              return (
                <button
                  key={product.id}
                  type="button"
                  disabled={outOfStock}
                  onClick={() => addToCart(product.id)}
                  className={[
                    'relative flex flex-col items-start gap-1 rounded-xl border p-4 text-left transition-all',
                    outOfStock
                      ? 'cursor-not-allowed border-zinc-800 bg-zinc-900/50 opacity-40'
                      : inCart
                        ? 'cursor-pointer border-blue-600 bg-blue-950/40 ring-1 ring-blue-600'
                        : 'cursor-pointer border-zinc-800 bg-zinc-900 hover:border-zinc-600 hover:bg-zinc-800',
                  ].join(' ')}
                >
                  {inCart && (
                    <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                      {inCart.quantity}
                    </span>
                  )}
                  <span className="text-3xl mb-1">{product.icon ?? '📦'}</span>
                  <p className="text-sm font-semibold text-white leading-snug pr-5">{product.name}</p>
                  <p className="text-base font-bold text-blue-400">₡{Number(product.sale_price).toFixed(2)}</p>
                  <p className={`text-xs ${product.stock_quantity <= product.min_stock ? 'text-yellow-500' : 'text-zinc-500'}`}>
                    Stock: {product.stock_quantity}
                  </p>
                </button>
              )
            })}
          </div>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Cart */}
        {cartItems.length > 0 && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 divide-y divide-zinc-800">
            {cartItems.map((item) => (
              <div key={item.product_id} className="flex items-center justify-between px-4 py-3 gap-4">
                <p className="flex-1 text-sm font-medium text-white truncate">{item.name}</p>
                <p className="text-sm text-zinc-400 w-28 text-right">
                  ₡{(item.quantity * item.unit_price).toFixed(2)}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateQty(item.product_id, -1)}
                    className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 transition-colors text-sm font-bold"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm font-semibold text-white">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.product_id, 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 transition-colors text-sm font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
            <div className="flex justify-end px-4 py-3">
              <p className="text-sm font-bold text-white">
                Total: <span className="text-blue-400">₡{total.toFixed(2)}</span>
              </p>
            </div>
          </div>
        )}

        {stockError && (
          <p className="text-sm text-red-400 font-medium">{stockError}</p>
        )}

        {/* Customer info */}
        <div className="grid grid-cols-2 gap-4 items-end">
          <Input label="Nombre del Cliente (opcional)" {...register('customer_name')} />
          <Input label="Notas (opcional)" {...register('notes')} />
          <Input label="SINPE (opcional)" {...register('sinpe_reference')} />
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
