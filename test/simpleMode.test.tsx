import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, fireEvent, act, screen, cleanup, within } from '@testing-library/react'
import App from '../src/App'

const open = (path: string) => {
  window.history.pushState({}, '', path)
  render(<App />)
}
// jsdom renders the mobile and desktop layouts at once; test the mobile one.
const mobile = () => within(screen.getByTestId('v2-mobile-shell'))
const advance = () => {
  act(() => { fireEvent.click(screen.getByTestId('prayer-advance')) })
  act(() => { vi.advanceTimersByTime(350) })
}
const toSimple = () => fireEvent.click(mobile().getByRole('button', { name: 'Cambiar al modo simple' }))
const blooming = () => screen.getByTestId('v2-mobile-shell').querySelectorAll('.rv-rose-bloom').length

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
  localStorage.setItem('rv_idioma', 'es')
})
afterEach(() => { vi.useRealTimers() })

describe('Modo simple en celular', () => {
  it('cambia de modo sin perder el lugar y lo recuerda en la próxima visita', () => {
    open('/?flow=v2&screen=decena')
    advance()
    advance()
    expect(mobile().queryByText(/llena eres de gracia/)).not.toBeNull()
    toSimple()
    expect(mobile().queryByText(/llena eres de gracia/)).toBeNull()
    expect(mobile().queryByText('2 de 10')).not.toBeNull()

    cleanup() // nueva visita
    open('/?flow=v2&screen=decena')
    expect(mobile().queryByTestId('simple-rosary')).not.toBeNull()
    fireEvent.click(mobile().getByRole('button', { name: 'Cambiar al modo completo' }))
    expect(mobile().queryByText(/que estás en el cielo/)).not.toBeNull()
  })

  it('brota solo la rosa que se acaba de rezar, no las que ya estaban', () => {
    open('/?flow=v2&screen=decena')
    advance()
    advance()
    toSimple()
    expect(blooming()).toBe(0)
    advance()
    expect(blooming()).toBe(1)
  })
})
