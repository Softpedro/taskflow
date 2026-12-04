import { createTask, deleteTask, getTasks, toggleeTask } from "@/api/tasks"
import { TaskForm } from "@/components/TaskForm"
import { TaskList } from "@/components/TaskList"
import { TaskFilters } from "@/components/TasksFilters"
import type { Priority, Task } from "@/types"
import { useMutation, useQuery, useQueryClient, keepPreviousData } from "@tanstack/react-query"
import { startTransition, useMemo, useOptimistic } from "react"
import { useDebounce } from '@/hooks/useDebounce'
import { useFiltersStore } from "@/store/useFiltersStore"
import { useAppDispatch } from "@/store/redux/hooks"
import { showToast } from "@/store/redux/toastSlice"

const PRIORITY_ORDER : Record<Priority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3
}

type OptimisticAction =
  | { type: 'delete'; id: string }
  | { type: 'toggle'; id: string }


export function Board() {
  const query = useFiltersStore((s) => s.query)
  const statusFilter = useFiltersStore((s) => s.status)
  const sortBy = useFiltersStore((s) => s.sortBy)

  const dispatch = useAppDispatch()
  const qc = useQueryClient()
  
  // GET o LEER
  const deboundedQuery = useDebounce(query, 600)
  const { data: tasks, isPending } = useQuery({
    queryKey: ['tasks', deboundedQuery],
    queryFn: () => getTasks(deboundedQuery),
    placeholderData: keepPreviousData,
  })

  // ESCRIBIR 
  const invalidate = () => qc.invalidateQueries({ queryKey: ['tasks'] })

  const addMutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      invalidate()
      dispatch(showToast('Tarea creada'))
    }
  })
  const { mutateAsync: toggleTaskAsync } = useMutation({ mutationFn: toggleeTask, onSuccess: invalidate })
  const { mutateAsync: removeTaskAsync } = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      invalidate()
      dispatch(showToast('Tarea eliminada'))
    }
  })

  const visibleTasks = useMemo(() => {
    let result = tasks ?? []
    if (statusFilter !== 'all') result = result.filter((t) => t.status === statusFilter)
    if (sortBy === 'priority') result = [...result].sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority])
    if (sortBy === 'title') result = [...result].sort((a, b) => a.title.localeCompare(b.title))
    
    return result
  }, [tasks, statusFilter, sortBy])

  const [optimisticTasks, applyOptimistic] = useOptimistic(
    visibleTasks,
    (current: Task[], action: OptimisticAction) => {
      switch (action.type) {
        case 'delete': 
          return current.filter((t) => t.id !== action.id)
        case 'toggle':
          return current.map((t) => (t.id === action.id ? { ...t, completed: !t.completed } : t))
      }
    }
  )

  const handleDelete = (id: string) => {
    startTransition(async () => {
      applyOptimistic({ type: 'delete', id })
      try {
        await removeTaskAsync(id)
      } catch {
// Onerror
      }
    })
  }

  const handleToggle = (id: string) => {
    const task = tasks?.find(() => task.id === id)
    if (!task) return
    
    startTransition(async () => {
      applyOptimistic({ type: 'toggle', id })
      try {
        await toggleTaskAsync(task)
      } catch {
        // error
      }
    })
// removeTaskAsync
  }
  
  if (isPending) return <p className="animate-pulse text-slate-400">Cargando tareas</p>
  if(!tasks) return <p className="text-rose-400">No se pudo cargar los datos</p>

  return (
    <div className="container max-w-2xl mx-auto">
      <TaskForm onAdd={(data) => addMutation.mutateAsync(data)} />
      <TaskFilters />
      <div>
        {optimisticTasks.length} de {tasks.length}
      </div>
      <TaskList
        tasks={visibleTasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  )
}