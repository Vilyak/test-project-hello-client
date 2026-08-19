import { clsx } from 'clsx'

export function itemClass({ active, expanded }: { active: boolean; expanded: boolean }) {
  return clsx(
    'flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors',
    expanded ? 'justify-start' : 'justify-center',
    active ? 'bg-sky-100 text-sky-700' : 'text-slate-700 hover:bg-slate-100',
  )
}

export function isPathActive(pathname: string, to: string) {
  if (to === '/') return pathname === '/'
  return pathname === to || pathname.startsWith(`${to}/`)
}
