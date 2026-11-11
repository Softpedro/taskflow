import { PriorityBadge } from "./PriorityBadge";
import type { Task } from "../types";
import { memo } from "react";

interface TaksCardProps {
  task: Task,
  onDelete: (id: string) => void
  onToggle: (id: string) => void
}

export const TaskCard = memo(function TaskCard({ task, onDelete, onToggle }: TaksCardProps) {
  // let done = false
  // console.log('render de', title, 'done value', done)
  // const [done, setDone] = useState(false)
  // console.log('render de', title, 'done value', done)
  // const [count, setCount] = useState(0)
  // const numbers = []

  // console.log('render')
  const { title, priority, description, completed } = task
  
  return (
    <div
      className={
        `rounded-xl border border-slate-700 bg-slate-800 p-4 shadow-lg transition hover:border-sky-500
        ${completed ? 'opacity-60' : ''}`}>
      <div className="flex items-center justify-between gap-3">
        <h3
          className={`font-semibold text-slate-100 ${
            completed
              ? 'line-through'
              : ''
          }`}
        >
          {title}
        </h3>
        <PriorityBadge priority={ priority } />
      </div>


      {description && <p className="mt-1 text-sm text-slate-400">{task.description}</p>}
      
      <div className="mt-3 flex iteems-center gap-2">
        <button
          onClick={() => onToggle(task.id)}
          className="rounded-md bg-slate-700 px-3 py-1 text-sm font-medium text-slate-100 hover:bg-slate-600"
        >
          {completed ? 'Completado' : 'Pendiente'}
        </button>
        <button
          className="ml-auto text-state-500 transtion hover:text-rose-400"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>


      {/* {numbers.length && <span>asdsad</span> } */}
      {/* <p>Enviar 3 propuestas al cliente</p> */}
      {/* <span>{done ? 'hecha' : 'pendiente'}</span> */}
      {/* <span>{count}</span> */}
      {/* <button onClick={() => {
        setCount(count => count + 1)
        setCount(count => count + 1)
        setCount(count => count + 1)
      }}>CLick me !</button> */}
    </div>
  )
})