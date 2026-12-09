import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PriorityBadge } from './PriorityBadge'

describe('PriorityBadge', () => {
  it('muestra "Urgente" para la prioridad urgent', () => {
    // 1. Preparar: dibujar el componente
    render(<PriorityBadge priority="urgent" />)
    // 2. Verificar: buscar lo que VE el usuario
    expect(screen.getByText('Urgente')).toBeInTheDocument()
  })

  it('muestra "Baja" para la prioridad low', () => {
    render(<PriorityBadge priority="low" />)
    expect(screen.getByText('Baja')).toBeInTheDocument()
  })
})