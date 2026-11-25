import { createTask, deleteTask, getTasks, toggleeTask } from "@/api/tasks"
import { TaskForm } from "@/components/TaskForm"
import { TaskList } from "@/components/TaskList"
import { TaskFilters, type SortBy, type StatusFilter } from "@/components/TasksFilters"
import type { Priority } from "@/types"
import { useMutation, useQuery, useQueryClient, keepPreviousData } from "@tanstack/react-query"
import { useMemo, useState } from "react"
import { useDebounce } from '@/hooks/useDebounce'

console.log('board page ejecutation')

const PRIORITY_ORDER : Record<Priority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3
}

export function Board() {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [sortBy, setSortBy] = useState<SortBy>('none')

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

  const addMutation = useMutation({ mutationFn: createTask, onSuccess: invalidate })
  const toggleMutation = useMutation({ mutationFn: toggleeTask, onSuccess: invalidate })
  const removeMutation = useMutation({ mutationFn: deleteTask, onSuccess: invalidate })

  const visibleTasks = useMemo(() => {
    let result = tasks ?? []
    // const q = query.trim().toLowerCase()

    // if (q) result = result.filter((t) => t.title.toLocaleLowerCase().includes(q))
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
      <TaskFilters
        query={query}
        onQuery={setQuery}
        status={statusFilter}
        onStatus={setStatusFilter}
        sortBy={sortBy}
        onSort={setSortBy}
      />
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