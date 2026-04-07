import { forwardRef, type SelectHTMLAttributes } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  error?: string
  placeholder?: string
  options: { value: string; label: string }[]
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, placeholder, options, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-zinc-300">{label}</label>
        <select
          ref={ref}
          className={`rounded-md border bg-zinc-900 px-3 py-2 text-sm text-white outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 ${
            error ? 'border-blue-700' : 'border-zinc-700'
          } ${className}`}
          {...props}
        >
          {placeholder && <option value="" className="bg-zinc-900">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value} className="bg-zinc-900">
              {o.label}
            </option>
          ))}
        </select>
        {error && <p className="text-xs text-blue-400">{error}</p>}
      </div>
    )
  }
)
Select.displayName = 'Select'
