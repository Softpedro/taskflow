import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TaskForm } from './TaskForm'

describe('TaskForm', () => {
  it('muestra el error de Zod y NO llama a onAdd si el título es corto', async () => {
    const onAdd = vi.fn()             // función espía: registra si la llamaron y con qué
    const user = userEvent.setup()    // un "usuario" que escribe y hace clic
    render(<TaskForm onAdd={onAdd} />)

    await user.type(screen.getByLabelText('Title'), 'ab')
    await user.click(screen.getByRole('button', { name: 'Agregar' }))

    expect(await screen.findByText(/por lo menos/i)).toBeInTheDocument()
    expect(onAdd).not.toHaveBeenCalled()
  })

  it('llama a onAdd con los datos del formulario y lo limpia', async () => {
    const onAdd = vi.fn().mockResolvedValue(undefined)   // finge que el servidor respondió OK
    const user = userEvent.setup()
    render(<TaskForm onAdd={onAdd} />)

    await user.type(screen.getByLabelText('Title'), 'Preparar la clase final')
    await user.click(screen.getByRole('button', { name: 'Agregar' }))

    await waitFor(() =>
      expect(onAdd).toHaveBeenCalledWith({
        title: 'Preparar la clase final',
        description: '',
        priority: 'medium',
      }),
    )
    expect(screen.getByLabelText('Title')).toHaveValue('')
  })
})