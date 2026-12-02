import type { Task } from "@/types"
import { TaskCard } from "./TaskCard"
import { AnimatePresence, motion } from "motion/react"

interface TaskListProps {
  tasks: Task[]
  onDelete: (id: string) => void
  onToggle: (id: string) => void
}

export function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {

  if (tasks.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-slate-500">
        No hay tareas, agrega una nueva
      </p>
    )
  }
  
  return (
    <div className='flex flex-col gap-4'>
      <AnimatePresence mode="popLayout">
        {tasks.map((task, i) => (
          <motion.div
            key={task.id}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i, 10) * 0.05 } }}
            exit={{ opacity: 0, x: -60, scale: 0.95, transition: { duration: 0.2 } }}
          >
            <TaskCard task={task} onToggle={onToggle} onDelete={onDelete} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}