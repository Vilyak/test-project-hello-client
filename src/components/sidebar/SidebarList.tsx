import type { HTMLAttributes } from 'react'
import type { SidebarListProps } from './types'

export function SidebarList({
  children,
  className,
  ...rest
}: SidebarListProps & Omit<HTMLAttributes<HTMLDivElement>, keyof SidebarListProps>) {
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  )
}
