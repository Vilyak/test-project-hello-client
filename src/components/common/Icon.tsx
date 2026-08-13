import type { ReactNode } from 'react'

export function Icon({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-5 shrink-0 items-center justify-center text-sm font-semibold">
      {children}
    </span>
  )
}
