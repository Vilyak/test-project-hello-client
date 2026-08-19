import { useMemo, type HTMLAttributes } from 'react'
import { GroupProvider, useHeadlessGroup, useHeadlessMenu } from './context'
import type { HeadlessMenuSubMenuProps } from './types'

export function HeadlessMenuSubMenu({
  children,
  className,
  ...rest
}: HeadlessMenuSubMenuProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof HeadlessMenuSubMenuProps>) {
  const { expanded } = useHeadlessMenu()
  const group = useHeadlessGroup()

  if (!group) {
    throw new Error('HeadlessMenu.SubMenu нужно рендерить внутри HeadlessMenu.Group')
  }

  const nestedValue = useMemo(
    () => ({ ...group, isInsideSubMenu: true }),
    [group],
  )

  return (
    <GroupProvider value={nestedValue}>
      <div
        className={className}
        data-open={group.open ? '' : undefined}
        data-expanded={expanded ? '' : undefined}
        style={{ display: group.open ? undefined : 'none' }}
        {...rest}
      >
        {children}
      </div>
    </GroupProvider>
  )
}
