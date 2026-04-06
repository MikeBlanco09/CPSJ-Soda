export interface Category {
  id: string
  name: string
  created_at: string
}

export interface Supplier {
  id: string
  name: string
  contact_name: string
  phone: string
  email: string
  created_at: string
}

export interface Product {
  id: string
  name: string
  sku: string
  category_id: string
  supplier_id: string
  unit: string
  cost_price: number
  stock_quantity: number
  min_stock: number
  created_at: string
}

export type OrderStatus = 'draft' | 'confirmed' | 'received'

export interface PurchaseOrder {
  id: string
  supplier_id: string
  status: OrderStatus
  notes: string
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
