
// interface ->
// {
//   name: string;
//   description: string;
//   age: number;
// }


// type
// type Estado = 'pendiente' | 'en_progreso' | 'completado'
// type ID = string | number

export type Priority = 'urgent' | 'high' | 'medium' | 'low'

export type Status = 'todo' | 'in_progress' | 'in_review' | 'done'

export interface Task {
  id: string
  title: string
  description?: string
  status: Status
  priority: Priority
  completed: boolean
}

export interface TaskStats {
  total: number
  done: number
  pending: number
  urgent: number
}






