import { clsx } from 'clsx'
import { HeadlessMenu } from '../headless-menu'
import { useSidebarExpanded } from '../../hooks/useSidebarExpanded'
import type { RouterMenuProps } from './types'

export function RouterMenuRoot({ children }: RouterMenuProps) {
  const [expanded, setExpanded] = useSidebarExpanded()

  return (
    <HeadlessMenu
      expanded={expanded}
      onExpandedChange={setExpanded}
      className={clsx(
        'flex h-full flex-col overflow-visible border-r border-slate-200 bg-amber-50 transition-[width] duration-200',
        expanded ? 'w-56' : 'w-14',
      )}
    >
      <HeadlessMenu.List className="flex flex-1 flex-col gap-1 overflow-visible p-2">
        {children}
      </HeadlessMenu.List>
      <div className="border-t border-slate-200 p-2">
        <HeadlessMenu.Toggle className="flex w-full cursor-pointer items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100">
          {({ expanded: wide }) => (
            <span className="text-sm font-medium">{wide ? '⟨' : '⟩'}</span>
          )}
        </HeadlessMenu.Toggle>
      </div>
    </HeadlessMenu>
  )
}
