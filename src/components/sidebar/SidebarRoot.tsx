import type { HTMLAttributes } from 'react'
import type { SidebarRootProps } from './types'

export function SidebarRoot({
  children,
  className,
  ...rest
}: SidebarRootProps & Omit<HTMLAttributes<HTMLDivElement>, keyof SidebarRootProps>) {
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  )
}
