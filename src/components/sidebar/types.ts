import type { ReactNode } from 'react'

/** То, что Item отдаёт в children-функцию — только для стилей. */
export type SidebarItemRenderState = {
  active: boolean
  expanded: boolean
  open: boolean
}

export type SidebarToggleRenderState = {
  expanded: boolean
}

/** То, что Group отдаёт в children-функцию. */
export type SidebarGroupRenderState = {
  /** Подменю сейчас открыто. */
  open: boolean
  /** Переключить open. */
  toggle: () => void
  /** Сайдбар широкий. */
  expanded: boolean
  /** Активен ли этот раздел (задаёт потребитель, обычно из роутера). */
  active: boolean
}

export type SidebarRootProps = {
  children: ReactNode
  className?: string
}

export type SidebarListProps = {
  children: ReactNode
  className?: string
}

export type SidebarItemProps = {
  active?: boolean
  expanded?: boolean
  open?: boolean
  onClick?: () => void
  children: ((state: SidebarItemRenderState) => ReactNode) | ReactNode
  className?: string
}

export type SidebarGroupProps = {
  children: (state: SidebarGroupRenderState) => ReactNode
  /** Широкий / узкий режим — приходит снаружи (useState у потребителя). */
  expanded: boolean
  /**
   * true, если активен любой дочерний роут.
   * Потребитель считает сам: pathname.startsWith('/shop').
   */
  active?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}

export type SidebarSubMenuProps = {
  open: boolean
  children: ReactNode
  className?: string
}

export type SidebarToggleProps = {
  expanded: boolean
  onToggle: () => void
  children?: ((state: SidebarToggleRenderState) => ReactNode) | ReactNode
  className?: string
}
