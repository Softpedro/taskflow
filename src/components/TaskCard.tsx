import { PriorityBadge } from "./PriorityBadge";
import type { Priority, Task } from "../types";
import { memo, useState } from "react";
import { Modal } from "./Modal";
import { Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { getTask } from "@/api/tasks";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/ui/Button";

interface TaksCardProps {
  task: Task,
  onDelete: (id: string) => void
  onToggle: (id: string) => void
}
const PRIORITY_BAR: Record<Priority, string> = {
  urgent: 'bg-rose-500',
  high: 'bg-orange-400',
  medium: 'bg-amber-400',
  low: 'bg-emerald-400',
}

export const TaskCard = memo(function TaskCard({ task, onDelete, onToggle }: TaksCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const qc = useQueryClient()
  const { id, title, priority, description, completed } = task
  
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-line bg-surface p-4 pl-5 shadow-sm transition-all hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5',
        completed && 'opacity-60',
      )}>
      <span className={cn('absolute inset-y-0 left-0 w-1', PRIORITY_BAR[priority])} />
      
      <div className="flex items-center justify-between gap-3">
        <motion.button
          onClick={() => onToggle(id)}
          whileTap={{ scale: 0.8 }}
          aria-label={completed ? 'Marcar como pendiente' : 'Marcar como completada'}
          className={cn(
            'mt-0.5 grid size-6 shrink-0 cursor-pointer place-items-center rounded-full border-2 transition-colors',
            completed ? 'border-accent bg-accent text-white' : 'border-line hover:border-accent',
          )}
        >
          <AnimatePresence>
            {completed && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: 'spring', bounce: 0.6 }}
                className="text-xs font-bold"
              >
                ✓
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        <div className="flex items-center justify-between gap-3">
          <Link
            to={`/task/${task.id}`}
            onMouseEnter={() => 
              qc.prefetchQuery({
                queryKey: ['task', task.id],
                queryFn: () => getTask(task.id)
              })
            }
          >
            <h3
              className={`font-semibold text-slate-100 ${
                completed
                  ? 'line-through'
                  : ''
              }`}
            >
              {title}
            </h3>
          </Link>
          <div className="flex shrink-0 items-center gap-1">
            <PriorityBadge priority={priority} />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmOpen(true)}
              className="opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
            >
              Eliminar
            </Button>
          </div>
        </div>
      </div>
      {description && <p className="mt-1 text-sm text-slate-400">{task.description}</p>}

      <div className="mt-3 flex iteems-center gap-2">
        <button
          onClick={() => onToggle(task.id)}
          className="rounded-md bg-slate-700 px-3 py-1 text-sm font-medium text-slate-100 hover:bg-slate-600"
        >
          {completed ? 'Completado' : 'Pendiente'}
        </button>
        {/* <button
          className="ml-auto text-slate-500 transtion hover:text-rose-400"
          onClick={() => setConfirmOpen(true)}
        >
          Delete
        </button> */}
      </div>

      <Modal open={confirmOpen} onOpenChange={setConfirmOpen}>
        <Modal.Content>
          <Modal.Title>¿Eliminar esta tarea?</Modal.Title>
          <p className="text-sm text-muted">
            <span className="font-semibold text-fg">"{title}"</span> se eliminará. Esta acción no se puede deshacer.
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <Modal.Close>Cancelar</Modal.Close>
            <Button
              variant="danger"
              onClick={() => {
                setConfirmOpen(false)
                onDelete(id)
              }}
            >
              Sí, eliminar
            </Button>
          </div>
        </Modal.Content>
      </Modal>
    </div>
  )
})