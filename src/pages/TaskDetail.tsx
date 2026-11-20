import { getTask, renameTask } from "@/api/tasks"
import { PriorityBadge } from "@/components/PriorityBadge"
// import { useLocalStorage } from "@/hooks/useLocalStorage"
// import type { Task } from "@/types"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
// import { title } from "process"
import { useState } from "react"
import { Navigate, useNavigate, useParams } from "react-router-dom"

export function TaskDetail() {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')

  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  // const [tasks] = useLocalStorage<Task[]>('taskflow:tasks', [])
  const { data: task, isPending, isError } = useQuery({
    queryKey: ['task', id],
    queryFn: () => getTask(id!),
    enabled: !!id
  })


  const rename = useMutation({
    mutationFn: renameTask,
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ['task', vars.id] })
      qc.invalidateQueries({ queryKey: ['task'] })
      setEditing(false)
    }
  })

  if (isPending) return <p className="animate-pulse text-slatee-400">Cargando tareas</p>
  if(isError) return <p className="text-rose-400">No se pudo cargar los datos</p>
  // const task = tasks.find(t => t.id === id)
  
  if(!task) return <Navigate to="/" replace />

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">
      <div className="flex items-center justify-center">
        
        {
          editing ? (
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              autoFocus
            />
          ): (
            <h1 className="text-lg font-bold text-slate-100">{task.title}</h1>

          )
        }
        <PriorityBadge priority={task.priority} />
      </div>
      {task.description && <p className="mt-2 text-smtet-slate-400">{ task.description }</p>}

      {
        editing ? (
          <>
            <button
              onClick={() => rename.mutate({ id: task.id, title: draft})}
            >
              {rename.isPending ? 'guardando' : 'Guardar'}
            </button>
            <button
              onClick={() => setEditing(false)}
            >Cancelar</button>
          </>
        ): (
          <button
            onClick={() => { setDraft(task.title);  setEditing(true)}}
          >Editar titulo</button>
        )
      }
      <button onClick={() => navigate(-1)} className="mt-4 rounded-md bg-slate-700 px-3 py-1 text-sm text-white hover:bg-slate-600">
        Volver
      </button>
    </div>
  )
}