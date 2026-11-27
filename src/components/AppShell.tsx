import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export default function AppShell({ children }: Props) {
  return (
    <div
      className="min-h-screen px-5 pb-44"
      style={{ paddingTop: 'calc(2rem + env(safe-area-inset-top))' }}
    >
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
        {children}
      </div>
    </div>
  )
}
