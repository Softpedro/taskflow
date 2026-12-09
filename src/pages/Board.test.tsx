import { deleteTask, getTasks } from '@/api/tasks'
import { store } from '@/store/redux/store'
import type { Task } from '@/types'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Board } from './Board'

// 🎭 MOCK: reemplazamos TODO el módulo de la API por funciones falsas.
// El test nunca habla con Supabase: es rápido, gratis y no depende de internet.
vi.mock('@/api/tasks', () => ({
  getTasks: vi.fn(),
  getTask: vi.fn(),
  createTask: vi.fn(),
  toggleeTask: vi.fn(),
  deleteTask: vi.fn(),
}))

const TASKS: Task[] = [
  { id: '1', title: 'Tarea de prueba A', status: 'todo', priority: 'high', completed: false },
  { id: '2', title: 'Tarea de prueba B', status: 'done', priority: 'low', completed: true },
]

// El Board necesita sus "proveedores": Redux, React Query y el Router
function renderBoard() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <Provider store={store}>
      <QueryClientProvider client={qc}>
        <MemoryRouter>
          <Board />
        </MemoryRouter>
      </QueryClientProvider>
    </Provider>,
  )
}

describe('Board', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(getTasks).mockResolvedValue(TASKS)   // la "API" responde estas 2 tareas
  })

  it('muestra "Cargando" y después las tareas que devuelve la API', async () => {
    renderBoard()
    expect(screen.getByText('Cargando tareas')).toBeInTheDocument()
    expect(await screen.findByText('Tarea de prueba A')).toBeInTheDocument()
    expect(screen.getByText('Tarea de prueba B')).toBeInTheDocument()
    expect(getTasks).toHaveBeenCalledTimes(1)
  })

  it('al confirmar el borrado llama a deleteTask con el id correcto', async () => {
    vi.mocked(deleteTask).mockResolvedValue(undefined)
    const user = userEvent.setup()
    renderBoard()

    await screen.findByText('Tarea de prueba A')
    await user.click(screen.getAllByRole('button', { name: 'Eliminar' })[0])
    await user.click(await screen.findByRole('button', { name: 'Sí, eliminar' }))

    // React Query le pasa un 2º argumento (su contexto): con expect.anything() no nos importa cuál
    await waitFor(() => expect(deleteTask).toHaveBeenCalledWith('1', expect.anything()))
  })
})