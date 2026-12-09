import { supabase } from "@/lib/supabase"
import type { TaskFormData } from "@/schemas/task"
import type { Task } from "@/types"

const COLUMNS = 'id, title, description, status, priority, completed'

export const getTasks = async (q = '') => {
  let query = supabase.from('tasks').select(COLUMNS).order('created_at')
  if (q) query = query.ilike('title', `%${q}%`)
  
  const { data, error } = await query
  if (error) throw error
  return data as Task[]
  
}

export const getTask = async (id: string) => {
  const { data, error } = await supabase.from('tasks').select(COLUMNS).eq('id', id).single()
  if (error) throw error
  return data as Task
}

export const createTask =  async (form: TaskFormData) => {
  const { data, error } = await supabase
    .from('tasks')
    .insert({
      ...form, status: 'todo', completed: false
    })
    .select(COLUMNS)
    .single()
  if (error) throw error
  return data as Task 
}

export const toggleeTask = async (task: Task) => {
  const { data, error } = await supabase
    .from('tasks')
    .update({
      completed: !task.completed
    })
    .eq('id', task.id)
    .select(COLUMNS)
    .single()
  if (error) throw error
  return data as Task
} 
    

export const deleteTask = async (id: string) => {
  const { error } = await supabase.from('tasks').delete().eq('id', id)
  if (error) throw error
}

export const renameTask = async (p: { id: string; title: string}): Promise<Task> => {
  const { data, error } = await supabase
    .from('tasks')
    .update({
      title: p.title
    })
    .eq('id', p.id)
    .select(COLUMNS)
    .single()
  if (error) throw error
  return data as Task
}