import { useCallback, useState } from 'react'

const STORAGE_KEY = 'rv_collapsed_prayers'

export type PrayerFold = {
  isCollapsed: (prayerId: string) => boolean
  toggle: (prayerId: string) => void
}

function readCollapsed(): string[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
  } catch {
    return []
  }
}

// Which prayers the person folded because they know them by heart. Kept per
// prayer (folding one Hail Mary folds them all) and remembered between visits.
export function useCollapsedPrayers(): PrayerFold {
  const [collapsed, setCollapsed] = useState<string[]>(readCollapsed)

  const toggle = useCallback((prayerId: string) => {
    const next = collapsed.includes(prayerId)
      ? collapsed.filter((id) => id !== prayerId)
      : [...collapsed, prayerId]
    setCollapsed(next)
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch { /* noop */ }
  }, [collapsed])

  return { isCollapsed: (prayerId) => collapsed.includes(prayerId), toggle }
}
