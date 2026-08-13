import { useEffect, useState } from 'react'
import { clsx } from 'clsx'

const STORAGE_KEY = 'sidebar-expanded'

function readStoredExpanded(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return true
    return raw === 'true'
  } catch {
    return true
  }
}

/** Стейт «широкий / узкий» с записью в localStorage. */
export function useSidebarExpanded() {
  const [expanded, setExpanded] = useState(readStoredExpanded)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(expanded))
    } catch {
      /* private mode */
    }
  }, [expanded])

  return [expanded, setExpanded] as const
}

/** Классы пункта меню — только стили. */
export function itemClass({
  active,
  expanded,
}: {
  active: boolean
  expanded: boolean
}) {
  return clsx(
    'flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors',
    expanded ? 'justify-start' : 'justify-center',
    active ? 'bg-sky-100 text-sky-700' : 'text-slate-700 hover:bg-slate-100',
  )
}
