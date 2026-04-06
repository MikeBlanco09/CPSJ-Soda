import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { OrderItem, OrderStatus, PurchaseOrder } from '../types'

type OrderWithItems = PurchaseOrder & { order_items: (OrderItem & { products: { name: string; unit: string } | null })[] }

export function usePurchaseOrders() {
  return useQuery<PurchaseOrder[]>({
    queryKey: ['purchase_orders'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('purchase_orders')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      return data
    },
  })
}

export function usePurchaseOrder(id: string) {
  return useQuery<OrderWithItems>({
    queryKey: ['purchase_orders', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('purchase_orders')
        .select('*, order_items(*, products(name, unit))')
        .eq('id', id)
        .single()
      if (error) throw error
      return data
    },
    enabled: !!id,
  })
}

interface CreateOrderInput {
  supplier_id: string
  notes: string
  items: { product_id: string; quantity: number; unit_price: number }[]
}

export function useCreatePurchaseOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ supplier_id, notes, items }: CreateOrderInput) => {
      const { data: order, error: orderError } = await supabase
        .from('purchase_orders')
        .insert({ supplier_id, notes, status: 'draft' })
        .select()
        .single()
      if (orderError) throw orderError

      if (items.length > 0) {
        const { error: itemsError } = await supabase
          .from('order_items')
          .insert(items.map((item) => ({ ...item, order_id: order.id })))
        if (itemsError) throw itemsError
      }
      return order
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['purchase_orders'] }),
  })
}

export function useAdvanceOrderStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, currentStatus }: { id: string; currentStatus: OrderStatus }) => {
      const nextStatus: Record<OrderStatus, OrderStatus | null> = {
        draft: 'confirmed',
        confirmed: 'received',
        received: null,
      }
      const next = nextStatus[currentStatus]
      if (!next) throw new Error('Order already received')

      if (next === 'received') {
        // Fetch order items to increment stock
        const { data: items, error: fetchError } = await supabase
          .from('order_items')
          .select('product_id, quantity')
          .eq('order_id', id)
        if (fetchError) throw fetchError

        for (const item of items) {
          const { data: product, error: prodError } = await supabase
            .from('products')
            .select('stock_quantity')
            .eq('id', item.product_id)
            .single()
          if (prodError) throw prodError

          const { error: updateError } = await supabase
            .from('products')
            .update({ stock_quantity: product.stock_quantity + item.quantity })
            .eq('id', item.product_id)
          if (updateError) throw updateError
        }
      }

      const { error } = await supabase
        .from('purchase_orders')
        .update({ status: next, updated_at: new Date().toISOString() })
        .eq('id', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['purchase_orders'] })
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}
