import type { ReactNode } from 'react'

export type RouterMenuProps = {
  children: ReactNode
}

export type RouterMenuItemProps = {
  label: string
  to: string
  icon?: ReactNode
}

export type RouterMenuGroupProps = {
  label: string
  icon?: ReactNode
  children: ReactNode
}
