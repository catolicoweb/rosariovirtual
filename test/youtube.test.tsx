import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from '../src/App'
import { VIDEOS_ROSARIO } from '../src/data/videosYoutube'

const gtag = vi.fn()

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2027, 0, 4, 12)) // lunes: Misterios Gozosos
  localStorage.clear()
  gtag.mockClear()
  ;(globalThis as unknown as { gtag: unknown }).gtag = gtag
  window.history.pushState({}, '', '/')
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe('Rosario en video', () => {
  it('la home enlaza al video de los misterios del día y mide el toque', () => {
    localStorage.setItem('rv_idioma', 'es')
    render(<App />)
    const link = screen.getAllByRole('link', { name: /Rosario en video/ })[0]
    expect(link.getAttribute('href')).toBe(`https://www.youtube.com/watch?v=${VIDEOS_ROSARIO.gozosos.id}`)
    fireEvent.click(link)
    expect(gtag).toHaveBeenCalledWith('event', 'youtube_video_click', expect.objectContaining({ mystery_name: 'Misterios Gozosos' }))
    expect(gtag).not.toHaveBeenCalledWith('event', 'rosary_start', expect.anything())
  })

  it('no aparece en inglés', () => {
    localStorage.setItem('rv_idioma', 'en')
    render(<App />)
    expect(screen.queryByRole('link', { name: /Rosario en video/ })).toBeNull()
  })

  it('al terminar invita a suscribirse, con la confirmación de YouTube, y mide el toque', () => {
    localStorage.setItem('rv_idioma', 'es')
    window.history.pushState({}, '', '/?flow=v2&screen=final')
    render(<App />)
    const link = screen.getAllByRole('link', { name: /Suscríbete al canal/ })[0]
    expect(link.getAttribute('href')).toBe('https://www.youtube.com/@rosario_virtual?sub_confirmation=1')
    fireEvent.click(link)
    expect(gtag).toHaveBeenCalledWith('event', 'youtube_subscribe_click', expect.anything())
  })
})
