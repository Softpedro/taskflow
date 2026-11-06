import type { Priority } from "../types"

interface PriorityBadgeProps {
  priority: Priority
}

const PRIORITY_LABEL: Record<Priority, { label: string; className: string}> = {
  urgent: {label: 'Urgente', className: 'bg-red-500/15 text-red-400'},
  high: {label: 'Alta', className: 'bg-orange-500/15 text-orange-400'},
  medium: {label: 'Media', className: 'bg-amber-500/15 text-amber-400'},
  low: {label: 'Baja', className: 'bg-emerald-500/15 text-emerald-400'},
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const meta = PRIORITY_LABEL[priority]

  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${meta.className}`}>
      {meta.label}
    </span>
  )
}