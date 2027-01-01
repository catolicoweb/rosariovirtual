import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react'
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
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('Rosario en video', () => {
  it('portada, página de videos, reproductor y pantalla final', async () => {
    let onStateChange: (e: { data: number }) => void = () => {}
    vi.stubGlobal('YT', {
      Player: class {
        constructor(_el: unknown, opts: { events: { onStateChange: typeof onStateChange } }) { onStateChange = opts.events.onStateChange }
      },
    })
    localStorage.setItem('rv_idioma', 'es')
    const { container } = render(<App />)

    fireEvent.click(screen.getAllByRole('button', { name: /Rosario en video/ })[0])
    await act(() => vi.advanceTimersByTimeAsync(400))
    expect(window.location.pathname).toBe('/videos')
    expect(screen.getByRole('heading', { name: 'Misterios Gozosos' })).toBeTruthy()
    expect(container.querySelector('iframe')).toBeNull() // YouTube no se carga hasta tocar play

    fireEvent.click(screen.getByRole('button', { name: 'Ver el video de los Misterios Gozosos' }))
    await act(() => vi.advanceTimersByTimeAsync(0))
    expect(container.querySelector('iframe')?.src).toContain(`/embed/${VIDEOS_ROSARIO.gozosos.id}?`)

    act(() => onStateChange({ data: 1 })) // reproduciendo: sigue en la página
    await act(() => vi.advanceTimersByTimeAsync(400))
    expect(container.querySelector('iframe')).toBeTruthy()

    act(() => onStateChange({ data: 0 })) // terminó
    await act(() => vi.advanceTimersByTimeAsync(400))
    expect(container.querySelector('iframe')).toBeNull()
    expect(screen.getAllByText('Rezaste el Santo Rosario').length).toBeGreaterThan(0)
    fireEvent.click(screen.getAllByRole('link', { name: /Suscríbete/ })[0])

    const params = { mystery_name: 'Misterios Gozosos' }
    expect(gtag).toHaveBeenCalledWith('event', 'youtube_video_click', expect.objectContaining(params))
    expect(gtag).toHaveBeenCalledWith('event', 'youtube_video_play', expect.objectContaining(params))
    expect(gtag).toHaveBeenCalledWith('event', 'youtube_video_complete', expect.objectContaining({ ...params, rosary_type: 'video' }))
    expect(gtag).toHaveBeenCalledWith('event', 'youtube_subscribe_click', expect.objectContaining({ subscribe_source: 'final_video' }))
    // La medición del rezo guiado queda igual.
    for (const name of ['rosary_start', 'rosary_complete']) expect(gtag).not.toHaveBeenCalledWith('event', name, expect.anything())
  })

  it('elegir otros misterios cambia la pintura sin arrancar el video', () => {
    window.history.pushState({}, '', '/videos')
    const { container } = render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Ver el video de los Misterios Gozosos' }))
    expect(container.querySelector('iframe')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /Misterios Luminosos/ }))
    expect(container.querySelector('iframe')).toBeNull()
    expect(screen.getByRole('button', { name: 'Ver el video de los Misterios Luminosos' })).toBeTruthy()
  })

  it('/videos se puede abrir directo y Volver lleva a la home', async () => {
    window.history.pushState({}, '', '/videos')
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Volver' }))
    await act(() => vi.advanceTimersByTimeAsync(400))
    expect(window.location.pathname).toBe('/')
  })

  it('no aparece en inglés', () => {
    localStorage.setItem('rv_idioma', 'en')
    render(<App />)
    expect(screen.queryByRole('button', { name: /Rosario en video/ })).toBeNull()
  })

  it('al terminar invita a suscribirse, con la confirmación de YouTube, y mide el toque', () => {
    localStorage.setItem('rv_idioma', 'es')
    window.history.pushState({}, '', '/?flow=v2&screen=final')
    render(<App />)
    const link = screen.getAllByRole('link', { name: /Suscríbete/ })[0]
    expect(link.getAttribute('href')).toBe('https://www.youtube.com/@rosario_virtual?sub_confirmation=1')
    fireEvent.click(link)
    expect(gtag).toHaveBeenCalledWith('event', 'youtube_subscribe_click', expect.anything())
  })
})
