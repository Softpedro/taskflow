import { getTask, renameTask } from "@/api/tasks"
import { PriorityBadge } from "@/components/PriorityBadge"
import { taskSchema } from "@/schemas/task"
import { Button } from "@/ui/Button"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Navigate, useNavigate, useParams } from "react-router-dom"

interface RenameState {
  error: string | null
  ok: boolean
  value: string
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" size="sm" disabled={pending} >
      {pending ? 'Guardando' : 'Guardar'}
    </Button>
  )
}

export function TaskDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  
  const { data: task, isPending, isError } = useQuery({
    queryKey: ['task', id],
    queryFn: () => getTask(id!),
    enabled: !!id
  })

  // ACTION
  const [state, renameAction] = useActionState<RenameState, FormData>(
    async (_prev, formData) => {
      const value = String(formData.get('title') ?? '')

      const parsed = taskSchema.shape.title.safeParse(value)
      if (!parsed.success) {
        return { error: parsed.error.issues[0].message, ok: false, value }
      }

      try {
        await renameTask({ id: id!, title: parsed.data })
        await Promise.all([
          qc.invalidateQueries({ queryKey: ['task', id] }),
          qc.invalidateQueries({ queryKey: ['task'] })
        ])
        return {error: null, ok: true, value: parsed.data}
      } catch {
        return { error: 'el servidor no respondio', ok: false, value}
      }
    },
    {
      error: null, ok: false, value: ''
    }
  )

  if (isPending) return <p className="animate-pulse text-slate-400">Cargando tareas</p>
  if (isError) return <p className="text-rose-400">No se pudo cargar los datos</p>
  if(!task) return <Navigate to="/" replace />

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">
      <div className="flex items-center justify-center">
        <h1 className="text-lg font-bold text-slate-100">{ task.title }</h1>
        <PriorityBadge priority={task.priority} />
      </div>
      {task.description && <p className="mt-2 text-sm text-slate-400">{ task.description }</p>}

      <form action={renameAction} className="mt-6 space-y-2">
        <label htmlFor="title" className="block text-xs font-semibold uppercase text-slate-400">
          Renombrar tarea
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            id="title"
            name="title"
            key={state.value || task.title}
            defaultValue={state.error ? state.value : task.title}
            className="flex-1 rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100"
          />
          <SubmitButton />
        </div>
        {state.error && <p className="text-xs text-rose-400">{ state.error}</p> }
        {state.ok && <p className="text-xs text-emerald-400">Guardado</p> }
      </form>
      <button onClick={() => navigate(-1)} className="mt-4 rounded-md bg-slate-700 px-3 py-1 text-sm text-white hover:bg-slate-600">
        Volver
      </button>
    </div>
  )
}