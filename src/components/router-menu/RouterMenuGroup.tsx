import { clsx } from 'clsx'
import type { ReactNode } from 'react'
import { HeadlessMenu, useHeadlessMenu } from '../headless-menu'
import { itemClass } from './itemClass'
import type { RouterMenuGroupProps } from './types'

export function RouterMenuGroup({ label, icon, children }: RouterMenuGroupProps) {
  return (
    <HeadlessMenu.Group className="relative">
      <HeadlessMenu.Trigger className="w-full cursor-pointer">
        {({ active, expanded, open }) => (
          <span className={itemClass({ active, expanded })}>
            {icon}
            {expanded ? <span className="flex-1">{label}</span> : null}
            {expanded ? (
              <span className="text-xs text-slate-500">{open ? '▾' : '▸'}</span>
            ) : null}
          </span>
        )}
      </HeadlessMenu.Trigger>
      <RouterSubMenu>{children}</RouterSubMenu>
    </HeadlessMenu.Group>
  )
}

function RouterSubMenu({ children }: { children: ReactNode }) {
  const { expanded } = useHeadlessMenu()

  return (
    <HeadlessMenu.SubMenu
      className={clsx(
        'flex flex-col gap-1',
        expanded
          ? 'mt-1 ml-4 border-l border-slate-200 pl-2'
          : 'absolute top-0 left-full z-20 min-w-40 rounded-md border border-slate-200 bg-white p-2 shadow-md',
      )}
    >
      {children}
    </HeadlessMenu.SubMenu>
  )
}
