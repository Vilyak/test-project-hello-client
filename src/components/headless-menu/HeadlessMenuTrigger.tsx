import type { HTMLAttributes, ReactNode } from 'react'
import { useHeadlessGroup, useHeadlessMenu } from './context'
import type { HeadlessMenuTriggerProps, TriggerRenderState } from './types'

export function HeadlessMenuTrigger({
  children,
  className,
  ...rest
}: HeadlessMenuTriggerProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof HeadlessMenuTriggerProps | 'children'>) {
  const { expanded } = useHeadlessMenu()
  const group = useHeadlessGroup()

  if (!group) {
    throw new Error('HeadlessMenu.Trigger нужно рендерить внутри HeadlessMenu.Group')
  }

  const { open, hasActiveChild, setOpen } = group
  const active = hasActiveChild

  const handleClick = () => {
    // В широком режиме нельзя закрыть группу, пока активен ребёнок
    if (expanded && hasActiveChild && open) return
    setOpen(!open)
  }

  const state: TriggerRenderState = { active, expanded, open }

  const content =
    typeof children === 'function'
      ? (children as (s: TriggerRenderState) => ReactNode)(state)
      : children

  return (
    <div
      className={className}
      data-active={active ? '' : undefined}
      data-open={open ? '' : undefined}
      onClick={handleClick}
      {...rest}
    >
      {content}
    </div>
  )
}
