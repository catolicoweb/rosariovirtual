import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, fireEvent, act, screen, cleanup, within } from '@testing-library/react'
import App from '../src/App'

const open = (path: string) => {
  window.history.pushState({}, '', path)
  render(<App />)
}
// jsdom renders the mobile and desktop layouts at once; test the mobile one.
const mobile = () => within(screen.getByTestId('v2-mobile-shell'))
const title = (name: string) => mobile().getByRole('button', { name })
const advance = () => {
  act(() => { fireEvent.click(screen.getByTestId('prayer-advance')) })
  act(() => { vi.advanceTimersByTime(350) })
}

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
  localStorage.setItem('rv_idioma', 'es')
})
afterEach(() => { vi.useRealTimers() })

describe('Oraciones colapsables', () => {
  it('colapsar el Ave María la deja cerrada en las siguientes y al volver, sin tocar las demás', () => {
    open('/?flow=v2&screen=decena')
    expect(mobile().queryByText(/que estás en el cielo/)).not.toBeNull()
    advance()
    fireEvent.click(title('Ave María'))
    expect(title('Ave María').getAttribute('aria-expanded')).toBe('false')
    expect(mobile().queryByText(/llena eres de gracia/)).toBeNull()
    advance()
    expect(title('Ave María').getAttribute('aria-expanded')).toBe('false')

    cleanup() // nueva visita
    open('/?flow=v2&screen=decena')
    expect(mobile().queryByText(/que estás en el cielo/)).not.toBeNull()
    advance()
    expect(mobile().queryByText(/llena eres de gracia/)).toBeNull()
    fireEvent.click(title('Ave María'))
    expect(mobile().queryByText(/llena eres de gracia/)).not.toBeNull()
    expect(localStorage.getItem('rv_collapsed_prayers')).toBe('[]')
  })

  it('un valor guardado inválido deja todo abierto', () => {
    localStorage.setItem('rv_collapsed_prayers', '{roto')
    open('/?flow=v2&screen=cierre')
    expect(title('La Salve').getAttribute('aria-expanded')).toBe('true')
  })
})
