import type { HTMLAttributes, ReactNode } from 'react'
import type { SidebarItemProps, SidebarItemRenderState } from './types'

export function SidebarItem({
  active = false,
  expanded = true,
  open = false,
  onClick,
  children,
  className,
  ...rest
}: SidebarItemProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof SidebarItemProps | 'children'>) {
  const state: SidebarItemRenderState = { active, expanded, open }

  const content =
    typeof children === 'function'
      ? (children as (s: SidebarItemRenderState) => ReactNode)(state)
      : children

  return (
    <div
      className={className}
      data-active={active ? '' : undefined}
      data-open={open ? '' : undefined}
      onClick={onClick}
      {...rest}
    >
      {content}
    </div>
  )
}
