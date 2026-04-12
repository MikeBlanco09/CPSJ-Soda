import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { Sale, SaleItem } from '../types'

type SaleWithItems = Sale & { sale_items: (SaleItem & { products: { name: string } | null })[] }

export function useSales() {
  return useQuery<Sale[]>({
    queryKey: ['sales'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sales')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      return data
    },
  })
}

export function useSale(id: string) {
  return useQuery<SaleWithItems>({
    queryKey: ['sales', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sales')
        .select('*, sale_items(*, products(name))')
        .eq('id', id)
        .single()
      if (error) throw error
      return data
    },
    enabled: !!id,
  })
}

export function useUpdateSale() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, customer_name, notes, sinpe_reference }: { id: string; customer_name: string; notes: string; sinpe_reference: string }) => {
      const { data, error } = await supabase
        .from('sales')
        .update({ customer_name: customer_name || null, notes: notes || null, sinpe_reference: sinpe_reference || null })
        .eq('id', id)
        .select()
        .single()
      if (error) throw error
      return data
    },
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['sales'] })
      queryClient.invalidateQueries({ queryKey: ['sales', id] })
    },
  })
}

export function useDeleteSale() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      // Fetch sale items before deleting so we can restore stock
      const { data: items, error: itemsError } = await supabase
        .from('sale_items')
        .select('product_id, quantity')
        .eq('sale_id', id)
      if (itemsError) throw itemsError

      // Restore stock for each item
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

      const { error } = await supabase.from('sales').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales'] })
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}

interface CreateSaleInput {
  customer_name: string
  notes: string
  sinpe_reference: string
  items: { product_id: string; quantity: number; unit_price: number }[]
}

export function useCreateSale() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ customer_name, notes, sinpe_reference, items }: CreateSaleInput) => {
      const { data: sale, error: saleError } = await supabase
        .from('sales')
        .insert({ customer_name: customer_name || null, notes: notes || null, sinpe_reference: sinpe_reference || null, status: 'confirmed' })
        .select()
        .single()
      if (saleError) throw saleError

      if (items.length > 0) {
        const { error: itemsError } = await supabase
          .from('sale_items')
          .insert(items.map((item) => ({ ...item, sale_id: sale.id })))
        if (itemsError) throw itemsError

        // Deduct stock for each item
        for (const item of items) {
          const { data: product, error: prodError } = await supabase
            .from('products')
            .select('stock_quantity')
            .eq('id', item.product_id)
            .single()
          if (prodError) throw prodError

          const { error: updateError } = await supabase
            .from('products')
            .update({ stock_quantity: Math.max(0, product.stock_quantity - item.quantity) })
            .eq('id', item.product_id)
          if (updateError) throw updateError
        }
      }
      return sale
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales'] })
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })
}
