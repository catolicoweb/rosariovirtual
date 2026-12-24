import type { ReactNode } from 'react'
import type { PrayerFold } from '../../hooks/useCollapsedPrayers'

type Props = {
  // Same id on every screen where the prayer appears, so its state is shared.
  id: string
  title: string
  fold: PrayerFold
  className?: string
  children: ReactNode
}

// A prayer with its gold title. Tapping the title row folds the text away.
export default function PrayerSection({ id, title, fold, className, children }: Props) {
  const collapsed = fold.isCollapsed(id)
  return (
    <div className={className}>
      <h3>
        {/* The negative margin gives a 44px touch target without adding space. */}
        <button
          type="button"
          onClick={() => fold.toggle(id)}
          aria-expanded={!collapsed}
          className="-my-3 flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 text-left text-[#8a6d2f]"
        >
          <span className="text-[13px] font-semibold uppercase tracking-[0.08em]">{title}</span>
          <svg
            width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"
            className={'shrink-0 transition-transform duration-200 ' + (collapsed ? '' : 'rotate-180')}
          >
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h3>
      {collapsed ? null : <div className="mt-1">{children}</div>}
    </div>
  )
}
