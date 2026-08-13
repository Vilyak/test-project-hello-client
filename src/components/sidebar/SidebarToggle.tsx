import type { ButtonHTMLAttributes, ReactNode } from 'react'
import type { SidebarToggleProps, SidebarToggleRenderState } from './types'

/** Кнопка раскрытия/сворачивания. Стейт и колбэк — снаружи. */
export function SidebarToggle({
  expanded,
  onToggle,
  children,
  className,
  ...rest
}: SidebarToggleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SidebarToggleProps | 'children'>) {
  const content =
    typeof children === 'function'
      ? (children as (s: SidebarToggleRenderState) => ReactNode)({ expanded })
      : (children ?? (expanded ? '⟨' : '⟩'))

  return (
    <button type="button" className={className} onClick={onToggle} {...rest}>
      {content}
    </button>
  )
}
