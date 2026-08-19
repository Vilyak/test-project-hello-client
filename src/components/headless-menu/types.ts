import type { ReactNode } from 'react'

export type ItemRenderState = {
  active: boolean
  expanded: boolean
  open: boolean
}

export type TriggerRenderState = {
  active: boolean
  expanded: boolean
  open: boolean
}

export type ToggleRenderState = {
  expanded: boolean
}

export type HeadlessMenuRootProps = {
  children: ReactNode
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  className?: string
}

export type HeadlessMenuListProps = {
  children: ReactNode
  className?: string
}

export type HeadlessMenuItemProps = {
  active?: boolean
  children: ((state: ItemRenderState) => ReactNode) | ReactNode
  className?: string
}

export type HeadlessMenuGroupProps = {
  children: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}

export type HeadlessMenuTriggerProps = {
  children: ((state: TriggerRenderState) => ReactNode) | ReactNode
  className?: string
}

export type HeadlessMenuSubMenuProps = {
  children: ReactNode
  className?: string
}

export type HeadlessMenuToggleProps = {
  children?: ((state: ToggleRenderState) => ReactNode) | ReactNode
  className?: string
}
