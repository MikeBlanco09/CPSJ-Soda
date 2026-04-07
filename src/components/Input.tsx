import { forwardRef, type InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-zinc-300">{label}</label>
        <input
          ref={ref}
          className={`rounded-md border bg-zinc-900 px-3 py-2 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${
            error ? 'border-blue-700' : 'border-zinc-700'
          } ${className}`}
          {...props}
        />
        {error && <p className="text-xs text-blue-400">{error}</p>}
      </div>
    )
  }
)
Input.displayName = 'Input'
