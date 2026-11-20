import { PriorityBadge } from "./PriorityBadge";
import type { Task } from "../types";
import { memo, useState } from "react";
import { Modal } from "./Modal";
// import { Text } from "./Text";
import { Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { getTask } from "@/api/tasks";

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
  const [confirmOpen, setConfirmOpen] = useState(false)
  const qc = useQueryClient()

  // console.log('render')
  const { title, priority, description, completed } = task
  
  return (
    <div
      className={
        `rounded-xl border border-slate-700 bg-slate-800 p-4 shadow-lg transition hover:border-sky-500
        ${completed ? 'opacity-60' : ''}`}>
      <div className="flex items-center justify-between gap-3">
        {/* <Text>Texto de pruebas</Text>
        <Text as="h1">Texto de pruebas</Text>
        <Text as="label">Texto de pruebas</Text>
        <Text as="span">Texto de pruebas22</Text> */}
        <Link
          to={`/task/${task.id}`}
          onMouseEnter={() => 
            qc.prefetchQuery({
              queryKey: ['task', task.id],
              queryFn: () => getTask(task.id)
            })
          }
        >
          <h3
            className={`font-semibold text-slate-100 ${
              completed
                ? 'line-through'
                : ''
            }`}
          >
            {title}
          </h3>
        </Link>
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
          onClick={() => setConfirmOpen(true)}
        >
          Delete
        </button>
      </div>


      <Modal open={confirmOpen} onOpenChange={setConfirmOpen}>
        <Modal.Trigger asChild>Eliminar</Modal.Trigger>
        <Modal.Content>
          <Modal.Title>Elminar esta tarea ?</Modal.Title>
          <p className="text-slate-400 text-sm mg-4">Esta accion nose puede revertir</p>
          <Modal.Close>Cancelar</Modal.Close>
        </Modal.Content>
      </Modal>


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