import { cn } from "@/lib/utils"
import type { Status } from "@/types"
import { Button } from "@/ui/Button"
import { motion } from "motion/react"



export type StatusFilter = 'all' | Status
export type SortBy = 'none' | 'priority' | 'title'

interface TaskFiltersProps {
  query: string
  onQuery: (v: string) => void
  status: StatusFilter
  onStatus: (v: StatusFilter) => void
  sortBy: SortBy
  onSort: (v: SortBy) => void
}

const STATUS_OPTS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'todo', label: 'Por hacer' },
  { value: 'in_progress', label: ' En progreso' },
  { value: 'in_review', label: 'en revision' },
  { value: 'done', label: 'hechas' },
]

export function TaskFilters({
    query,
    onQuery,
    status,
    onStatus,
    sortBy,
    onSort
  }: TaskFiltersProps ) {


  return (
    <div className="mb-4 spacex-y-3">

      <input
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder="Buscar tarea"
        className="w-full px-4 rounded-md border border-slate-300 bg-white px- py-2 text-slate-900"
      />

      <div className="flex gap-2 mt-4">
        {
          STATUS_OPTS.map((opt) => {
            const active = status === opt.value
            return (
              <Button
                key={opt.value}
                onClick={() => onStatus(opt.value)}
                className='relative cursor-pointer rounded-full px-3 py-1 text-xs font-medium'
              >
                {active && (
                  <motion.span
                    layoutId="status-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className={cn('relative z-10', active ? 'text-white' : 'text-muted hover:text-fg')}>
                  {opt.label}
                </span>
              </Button>
            )
          })
        }

        <select
          value={sortBy}
          onChange={(e) => onSort(e.target.value as SortBy)}
          className="ml-auto rounded-md border border-slate-300 bg-white px-2 py-1 text-sm"
        >
          <option value="none">Sin orden</option>
          <option value="priority">Por prioridad</option>
          <option value="title">Por titulo</option>
        </select>
      </div>

    </div>
  )
}