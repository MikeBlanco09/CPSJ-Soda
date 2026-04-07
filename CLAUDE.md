# Project context

Web application for inventory management and purchase orders for CPSJ-Soda, a small NPO.

## Stack
- React 19 + TypeScript + Vite
- Supabase (PostgreSQL database + auth + REST API)
- TanStack Query for data fetching and caching
- React Router v7 for navigation
- React Hook Form + Zod for forms and validation
- Tailwind CSS for styling

## Folder structure
- src/components/ → reusable UI components
- src/pages/ → pages grouped by module (products, orders, suppliers)
- src/hooks/ → custom hooks with business logic and Supabase calls
- src/lib/ → Supabase client and helpers
- src/types/ → global TypeScript types

## Conventions
- Components: PascalCase, one file per component
- Hooks: "use" prefix, e.g. useProducts, useCreateOrder
- All Supabase calls go inside a hook in src/hooks/, never directly in a component
- Forms always use React Hook Form + Zod schema for validation
- Use TanStack Query for all read (useQuery) and write (useMutation) operations
- Tailwind for all styling, no external CSS except index.css

## Language
- All text displayed to the user (labels, buttons, headings, messages, placeholders) must be in Spanish
- All development code, variable names, comments, and documentation remain in English

## Database (Supabase)
Main tables:
- categories (id, name, created_at)
- suppliers (id, name, contact_name, phone, email, created_at)
- products (id, name, sku, category_id, supplier_id, unit, cost_price, sale_price, stock_quantity, min_stock, created_at)
- purchase_orders (id, supplier_id, status, notes, created_at, updated_at)
  - status values: draft | confirmed | received
- order_items (id, order_id, product_id, quantity, unit_price)
- sales (id, customer_name, status, notes, created_at)
  - status values: confirmed | cancelled
- sale_items (id, sale_id, product_id, quantity, unit_price)

## Important rules
- When an order is set to "received", update each product's stock_quantity by adding the corresponding order_item quantity
- When a sale is confirmed, decrement stock_quantity for each sale_item (block if quantity exceeds available stock)
- Show a visual alert when stock_quantity <= min_stock
- Purchase order and invoice printing uses window.print() with @media print styles, no external libraries
