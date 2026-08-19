import { useEffect, useState } from 'react'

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
