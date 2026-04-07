import { type ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: 'sm' | 'md'
}

const variantClass: Record<Variant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-500 disabled:bg-blue-900 disabled:text-blue-600',
  secondary: 'bg-zinc-900 text-zinc-200 border border-zinc-700 hover:bg-zinc-800 disabled:opacity-40',
  danger: 'bg-zinc-900 text-blue-400 border border-zinc-700 hover:bg-zinc-800 disabled:opacity-40',
  ghost: 'text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-40',
}

const sizeClass = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center gap-2 rounded-md font-medium transition-colors cursor-pointer disabled:cursor-not-allowed ${variantClass[variant]} ${sizeClass[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
