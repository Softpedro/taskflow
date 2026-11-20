import { useEffect, useRef } from "react"

interface TaskFormProps {
  onAdd: (title: string) => void
}

export function TaskForm({ onAdd }: TaskFormProps) {
  
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const input = inputRef.current
    if (!input) return
    
    const limpio = input.value.trim()
    if (!limpio) return
    
    onAdd(limpio)
    input.value = ''
    input.focus()

  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
      <input
        ref={inputRef}
        type="text"
        className="flex-1 rounded-md border px-4 border-slate-300 bg-white px-3 py-2 text-slate-900 dark:bg-slate-800 dark:text-slate-100"
      />
      <button
        type="submit"
        className="rounded-md bg-sky-600 px-4 py-2 font-medium text-white hover:bg-sky-500 dark:bg-black"
      >Agregar</button>
    </form>
  )
}