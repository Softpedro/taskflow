import { PriorityBadge } from "@/components/PriorityBadge"
import { useLocalStorage } from "@/hooks/useLocalStorage"
import type { Task } from "@/types"
import { Navigate, useNavigate, useParams } from "react-router-dom"

export function TaskDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tasks] = useLocalStorage<Task[]>('taskflow:tasks', [])

  const task = tasks.find(t => t.id === id)
  
  if(!task) return <Navigate to="/" replace />

  return (
    <div>
      <div>
        <h1>{task.title}</h1>
        <PriorityBadge priority={task.priority} />
      </div>
      {task.description && <p className="mt-2 text-smtet-slate-400">{ task.description }</p>}

      <button onClick={() => navigate(-1)}> Volver</button>
    </div>
  )
}