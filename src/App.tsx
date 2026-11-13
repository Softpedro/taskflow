import './App.css'
import { Footer } from '@/components/Footer/Footer'
import type { Priority, Task, TaskStats } from '@/types'
import { TaskList } from '@/components/TaskList'
import { Header } from '@/components/Header'
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { ThemeContext, type Theme } from './context/ThemeContext'
import { TaskForm } from './components/TaskForm'
import { TaskFilters, type StatusFilter, type SortBy } from './components/TasksFilters'

const StatsBar = lazy(() =>
  import('@/components/StatsBar').then((m) => ({ default: m.StatsBar }))
)

const seedTasks: Task[] = [
  {
    id: 'QWE0-12LS-1234-5678-90AB-CDEF',
    title: 'Diseñar el logo',
    description: 'Enviar 3 propuestas al cliente',
    status: 'in_progress',
    priority: 'high',
    completed: false,
  },
  {
    id: 'QWE0-12LS-ASD2-5678-90AB-CDEF',
    title: 'Configurar el repositorio',
    status: 'todo',
    priority: 'urgent',
    completed: false,
  },
  {
    id: 'QWE0-12LS-IOE5-5678-90AB-CDEF',
    title: 'Escribir el README',
    description: 'Instrucciones de instalación y variables de entorno',
    status: 'done',
    priority: 'low',
    completed: true,
  },
  {
    id: 'QWE0-12LS-IOE5-5678-ASD2I-ABCD',
    title: 'Escribir el README',
    description: 'Instrucciones de instalación y variables de entorno',
    status: 'done',
    priority: 'low',
    completed: true,
  },
]
// const seedTasks: Task[] = Array.from({ length: 100 }, (_, i) => ({
//   id: crypto.randomUUID(),
//   title: 'Diseñar el logo',
//   description: `tarea ${i}`,
//   status: 'in_progress',
//   priority: 'high',
//   completed: false,
// }))

const PRIORITY_ORDER: Record<Priority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3
}

function App() {
  // const [showClock, setShowClock] = useState(true)
  const [tasks, setTasks] = useLocalStorage<Task[]>('taskflow:tasks', seedTasks)
  const [theme, setTheme] = useLocalStorage<Theme>('taskflow:theme', 'dark')
  const [showStats, setShowStats] = useState(false)

  const [query, setQuery] = useState('')
  const [StatusFilter, setStatuFilter] = useState<StatusFilter>('all')
  const [sortBy, setSortBy] = useState<SortBy>('none')

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    console.log('theme', theme)
  }, [theme])

  const addTask = (title: string) => {
    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title,
        status: 'todo',
        priority: "medium",
        completed: false
      }
    ])
  }

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? {...t, completed: !t.completed} : t)))
  }, [])

  const deleteTask = useCallback((id:string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const calcularStats = ():TaskStats => {
    console.log('calculando Stats....')
    return {
      total: tasks.length,
      done: tasks.filter((t) => t.completed).length,
      pending: tasks.filter((t) => !t.completed).length,
      urgent: tasks.filter((t) => t.priority === 'urgent').length
    }
  }

  const stats = useMemo(calcularStats, [])

  const visibleTasks = useMemo(() => {
    let result = tasks
    const q = query.trim().toLowerCase()
    if (q) result = result.filter((t) => t.title.toLowerCase().includes(q))
    if (StatusFilter !== 'all') result = result.filter((t) => t.status === StatusFilter)
    if (sortBy === 'priority') result = [...result].sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority])
    if(sortBy === 'title') result = [...result].sort((a, b) => a.title.localeCompare(b.title))

    return result
  }, [tasks, query, StatusFilter, sortBy])

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((t) => !t.completed))
  }, [setTasks])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className='min-h-screen bg-white text-slate-100 dark:bg-slate-900'>
        <div className='mx-auto max-w-xl px-4 py-8'>
          {/* <button onClick={() => setShowClock(s => !s)} className='bg-white text-black p-3 cursor-pointer'>On / off</button>
          {showClock && <Header />} */}
          <Header />          

          <TaskForm onAdd={addTask} />
          
          <TaskFilters
            query={query}
            onQuery={setQuery}
            status={StatusFilter}
            onStatus={setStatuFilter}
            sortBy={sortBy}
            onSort={setSortBy}
          />

          <div className='mb-2 flex items-center justify-between text-sm text-slate-500'>
            <span>{visibleTasks.length} de {tasks.length}</span>
            <button
              onClick={clearCompleted}
              className='text-rose-500 hover:underline'
            >Limpiar completadas</button>
          </div>


          <button onClick={() => setShowStats(s => !s)}>Stats</button>
          {
            showStats && (
              <Suspense fallback={<p className='animate-pulse text-slate-400'>Cargando stats...</p>}>
                <StatsBar stats={stats} />
              </Suspense>
            )
          }

          <TaskList tasks={ visibleTasks } onToggle={toggleTask} onDelete={deleteTask} />
          <Footer />
        </div>
      </div>
    </ThemeContext.Provider>
  )
}

export default App

