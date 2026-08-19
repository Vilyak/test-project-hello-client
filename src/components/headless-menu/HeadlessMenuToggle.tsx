import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { useHeadlessMenu } from './context'
import type { HeadlessMenuToggleProps, ToggleRenderState } from './types'

export function HeadlessMenuToggle({
  children,
  className,
  ...rest
}: HeadlessMenuToggleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof HeadlessMenuToggleProps | 'children'>) {
  const { expanded, setExpanded } = useHeadlessMenu()

  const content =
    typeof children === 'function'
      ? (children as (s: ToggleRenderState) => ReactNode)({ expanded })
      : (children ?? (expanded ? '⟨' : '⟩'))

  return (
    <button
      type="button"
      className={className}
      data-expanded={expanded ? '' : undefined}
      onClick={() => setExpanded(!expanded)}
      {...rest}
    >
      {content}
    </button>
  )
}
