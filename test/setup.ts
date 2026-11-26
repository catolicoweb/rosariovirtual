import { vi, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// framer-motion animates via rAF/timers; under fake timers that stalls transitions.
// For analytics tests we only care about the event side-effects, so render motion.*
// as plain elements that forward refs and drop motion-only props.
vi.mock('framer-motion', async () => {
  const React = await import('react')
  const MOTION_PROPS = new Set([
    'initial', 'animate', 'exit', 'transition', 'variants', 'whileHover',
    'whileTap', 'whileInView', 'viewport', 'layout', 'layoutId', 'drag',
    'onAnimationComplete', 'onAnimationStart',
  ])
  const motion = new Proxy(
    {},
    {
      get: (_t, tag: string) =>
        React.forwardRef((props: Record<string, unknown>, ref: unknown) => {
          const clean: Record<string, unknown> = {}
          for (const k of Object.keys(props)) if (!MOTION_PROPS.has(k)) clean[k] = props[k]
          return React.createElement(tag, { ...clean, ref })
        }),
    },
  )
  return {
    motion,
    AnimatePresence: ({ children }: { children: unknown }) => children,
    useReducedMotion: () => true,
  }
})

// jsdom lacks ResizeObserver, used by BeadTrail/RosaryRail on mount.
if (!('ResizeObserver' in window)) {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  ;(window as unknown as { ResizeObserver: unknown }).ResizeObserver = ResizeObserverStub
  ;(globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = ResizeObserverStub
}

// jsdom lacks these; the app calls them during layout/transitions.
if (!window.matchMedia) {
  window.matchMedia = () =>
    ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }) as unknown as MediaQueryList
}
window.scrollTo = window.scrollTo ?? (() => {})

afterEach(() => {
  cleanup()
})
