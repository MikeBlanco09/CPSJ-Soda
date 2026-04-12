import { createBrowserRouter, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ProductsPage } from './pages/products/ProductsPage'
import { ProductFormPage } from './pages/products/ProductFormPage'
import { ProductDetailPage } from './pages/products/ProductDetailPage'
import { SuppliersPage } from './pages/suppliers/SuppliersPage'
import { SupplierFormPage } from './pages/suppliers/SupplierFormPage'
import { PurchaseOrdersPage } from './pages/orders/PurchaseOrdersPage'
import { PurchaseOrderFormPage } from './pages/orders/PurchaseOrderFormPage'
import { PurchaseOrderDetailPage } from './pages/orders/PurchaseOrderDetailPage'
import { CategoriesPage } from './pages/categories/CategoriesPage'
import { CategoryFormPage } from './pages/categories/CategoryFormPage'
import { CategoryDetailPage } from './pages/categories/CategoryDetailPage'
import { SalesPage } from './pages/sales/SalesPage'
import { SaleFormPage } from './pages/sales/SaleFormPage'
import { SaleEditPage } from './pages/sales/SaleEditPage'
import { SaleDetailPage } from './pages/sales/SaleDetailPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/sales/new" replace /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'products/new', element: <ProductFormPage /> },
      { path: 'products/:id', element: <ProductDetailPage /> },
      { path: 'products/:id/edit', element: <ProductFormPage /> },
      { path: 'categories', element: <CategoriesPage /> },
      { path: 'categories/new', element: <CategoryFormPage /> },
      { path: 'categories/:id', element: <CategoryDetailPage /> },
      { path: 'categories/:id/edit', element: <CategoryFormPage /> },
      { path: 'suppliers', element: <SuppliersPage /> },
      { path: 'suppliers/new', element: <SupplierFormPage /> },
      { path: 'suppliers/:id/edit', element: <SupplierFormPage /> },
      { path: 'orders', element: <PurchaseOrdersPage /> },
      { path: 'orders/new', element: <PurchaseOrderFormPage /> },
      { path: 'orders/:id', element: <PurchaseOrderDetailPage /> },
      { path: 'sales', element: <SalesPage /> },
      { path: 'sales/new', element: <SaleFormPage /> },
      { path: 'sales/:id/edit', element: <SaleEditPage /> },
      { path: 'sales/:id', element: <SaleDetailPage /> },
    ],
  },
])
