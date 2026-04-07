type Color = 'gray' | 'blue' | 'green' | 'yellow' | 'red'

interface BadgeProps {
  color?: Color
  children: React.ReactNode
}

const colorClass: Record<Color, string> = {
  gray: 'bg-zinc-800 text-zinc-300',
  blue: 'bg-blue-900/60 text-blue-300',
  green: 'bg-blue-800/40 text-blue-200',
  yellow: 'bg-zinc-700 text-zinc-200',
  red: 'bg-blue-950 text-blue-300 ring-1 ring-blue-700',
}

export function Badge({ color = 'gray', children }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClass[color]}`}>
      {children}
    </span>
  )
}
