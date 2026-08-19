import type { HTMLAttributes } from 'react'
import type { HeadlessMenuListProps } from './types'

export function HeadlessMenuList({
  children,
  className,
  ...rest
}: HeadlessMenuListProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof HeadlessMenuListProps>) {
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  )
}
