import { useEffect, useId, type HTMLAttributes, type ReactNode } from 'react'
import { useHeadlessGroup, useHeadlessMenu } from './context'
import type { HeadlessMenuItemProps, ItemRenderState } from './types'

export function HeadlessMenuItem({
  active = false,
  children,
  className,
  ...rest
}: HeadlessMenuItemProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof HeadlessMenuItemProps | 'children'>) {
  const { expanded } = useHeadlessMenu()
  const group = useHeadlessGroup()
  const id = useId()
  const insideSubMenu = group?.isInsideSubMenu ?? false

  useEffect(() => {
    if (!group || !insideSubMenu) return
    group.registerActive(id, active)
    return () => group.registerActive(id, false)
  }, [group, insideSubMenu, id, active])

  const state: ItemRenderState = {
    active,
    expanded,
    open: false,
  }

  const content =
    typeof children === 'function'
      ? (children as (s: ItemRenderState) => ReactNode)(state)
      : children

  return (
    <div className={className} data-active={active ? '' : undefined} {...rest}>
      {content}
    </div>
  )
}
