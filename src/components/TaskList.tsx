import type { Task } from "@/types"
import { TaskCard } from "./TaskCard"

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
      {
        tasks.map((task) => {
          return (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          )
        })
      }
    </div>
  )
}