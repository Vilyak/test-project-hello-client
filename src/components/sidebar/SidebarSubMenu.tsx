import type { HTMLAttributes } from 'react'
import type { SidebarSubMenuProps } from './types'

export function SidebarSubMenu({
  open,
  children,
  className,
  ...rest
}: SidebarSubMenuProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof SidebarSubMenuProps>) {
  if (!open) return null

  return (
    <div className={className} data-open="" {...rest}>
      {children}
    </div>
  )
}
