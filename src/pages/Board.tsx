import { createTask, deleteTask, getTasks, toggleeTask } from "@/api/tasks"
import { TaskForm } from "@/components/TaskForm"
import { TaskList } from "@/components/TaskList"
import { TaskFilters } from "@/components/TasksFilters"
import type { Priority } from "@/types"
import { useMutation, useQuery, useQueryClient, keepPreviousData } from "@tanstack/react-query"
import { useMemo } from "react"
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
  const toggleMutation = useMutation({ mutationFn: toggleeTask, onSuccess: invalidate })
  const removeMutation = useMutation({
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
  
  if (isPending) return <p className="animate-pulse text-slate-400">Cargando tareas</p>
  if(!tasks) return <p className="text-rose-400">No se pudo cargar los datos</p>

  return (
    <div className="container max-w-2xl mx-auto">
      <TaskForm onAdd={(data) => addMutation.mutateAsync(data)} />
      <TaskFilters />
      <div>
        {visibleTasks.length} de {tasks.length}
      </div>
      <TaskList
        tasks={visibleTasks}
        onToggle={(id) => {
          const task = tasks.find((t) => t.id === id)
          if(task) toggleMutation.mutate(task)
        }}
        onDelete={(id) => removeMutation.mutate(id)}
      />
    </div>
  )
}