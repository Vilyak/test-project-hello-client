import { useMemo, type HTMLAttributes } from 'react'
import { MenuProvider, useControllableState } from './context'
import type { HeadlessMenuRootProps } from './types'

export function HeadlessMenuRoot({
  children,
  expanded: expandedProp,
  defaultExpanded = true,
  onExpandedChange,
  className,
  ...rest
}: HeadlessMenuRootProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof HeadlessMenuRootProps>) {
  const [expanded, setExpanded] = useControllableState({
    value: expandedProp,
    defaultValue: defaultExpanded,
    onChange: onExpandedChange,
  })

  const value = useMemo(
    () => ({ expanded, setExpanded }),
    [expanded, setExpanded],
  )

  return (
    <MenuProvider value={value}>
      <div
        className={className}
        data-expanded={expanded ? '' : undefined}
        {...rest}
      >
        {children}
      </div>
    </MenuProvider>
  )
}
