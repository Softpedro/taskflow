import type { TaskFormData } from "@/schemas/task"
import type { Task } from "@/types"

const API = import.meta.env.VITE_API_URL

async function http<T>(path: string, options?: RequestInit): Promise<T> {
  const r = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return r.json()
  
}

export const getTasks = (q = '') => {
  // console.log('GETT')
  return http<Task[]>(q ? `/tasks?q=${encodeURIComponent(q)}` : '/tasks')
}

export const getTask = (id: string) => http<Task>(`/tasks/${id}`)

export const createTask = (data: TaskFormData) =>
  http<Task>('/tasks', {
    method: 'POST',
    body: JSON.stringify(
      {
        id: crypto.randomUUID(),
        ...data,   /// title, descript y priority del formulario
        status: 'todo',
        completed: false, 
      } satisfies Task
    ),
  })


export const toggleeTask = (task: Task) => 
  http<Task>(`/tasks/${task.id}`, {
      method: 'PATCH',
      body: JSON.stringify({completed: !task.completed})
  })
    

export const deleteTask = (id: string) =>
  http<void>(`/tasks/${id}`, { method: 'DELETE' })


export const renameTask = async (p: { id: string; title: string}): Promise<Task> => {
  return http<Task>(`/tasks/${p.id}`, {
    method: 'PATCH',
    body: JSON.stringify({title: p.title})
  })
}