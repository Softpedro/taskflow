import './App.css'
import { Footer } from '@/components/Footer/Footer'
import type { Task } from '@/types'
import { TaskList } from '@/components/TaskList'
import { Header } from '@/components/Header'
import { useEffect } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { ThemeContext, type Theme } from './context/ThemeContext'
import { TaskForm } from './components/TaskForm'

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

function App() {
  // const [showClock, setShowClock] = useState(true)
  const [tasks, setTasks] = useLocalStorage<Task[]>('taskflow:tasks', seedTasks)
  const [theme, setTheme] = useLocalStorage<Theme>('taskflow:theme', 'dark')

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

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? {...t, completed: !t.completed} : t)))
  }

  const deleteTask = (id:string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className='min-h-screen bg-white text-slate-100 dark:bg-slate-900'>
        <div className='mx-auto max-w-xl px-4 py-8'>
          {/* <button onClick={() => setShowClock(s => !s)} className='bg-white text-black p-3 cursor-pointer'>On / off</button>
          {showClock && <Header />} */}
          <Header />
          <TaskForm onAdd={addTask} />
          <TaskList tasks={ tasks } onToggle={toggleTask} onDelete={deleteTask} />
          <Footer />
        </div>
      </div>
    </ThemeContext.Provider>
  )
}

export default App

