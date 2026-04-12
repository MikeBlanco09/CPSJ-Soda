export interface Category {
  id: string
  name: string
  created_at: string
}

export interface Supplier {
  id: string
  name: string
  contact_name: string | null
  phone: string | null
  email: string | null
  created_at: string
}

export interface Product {
  id: string
  name: string
  sku: string
  icon: string | null
  category_id: string | null
  supplier_id: string | null
  cost_price: number
  sale_price: number
  stock_quantity: number
  min_stock: number
  created_at: string
}

export type OrderStatus = 'draft' | 'confirmed' | 'received'

export interface PurchaseOrder {
  id: string
  supplier_id: string | null
  status: OrderStatus
  notes: string | null
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  unit_price: number
}

export type SaleStatus = 'confirmed' | 'cancelled'

export interface Sale {
  id: string
  customer_name: string | null
  status: SaleStatus
  notes: string | null
  sinpe_reference: string | null
  created_at: string
}

export interface SaleItem {
  id: string
  sale_id: string
  product_id: string
  quantity: number
  unit_price: number
}
