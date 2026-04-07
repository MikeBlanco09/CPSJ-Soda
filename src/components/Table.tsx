interface TableProps {
  headers: string[]
  children: React.ReactNode
  empty?: string
  rows?: number
}

export function Table({ headers, children, empty = 'No records found.', rows }: TableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-800">
      <table className="min-w-full divide-y divide-zinc-800 text-sm">
        <thead className="bg-zinc-900">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 text-left font-medium text-zinc-500 uppercase tracking-wider text-xs">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800/60 bg-zinc-950">
          {rows === 0 ? (
            <tr>
              <td colSpan={headers.length} className="px-4 py-8 text-center text-zinc-600">
                {empty}
              </td>
            </tr>
          ) : (
            children
          )}
        </tbody>
      </table>
    </div>
  )
}
