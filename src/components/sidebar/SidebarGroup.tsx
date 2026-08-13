import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
} from 'react'
import type { SidebarGroupProps } from './types'

/**
 * Группа с подменю.
 *
 * Стейт open может быть:
 * - внутри (useState) — по умолчанию
 * - снаружи (open + onOpenChange)
 *
 * `active` — считает потребитель из роутера. Если active и сайдбар широкий,
 * подменю остаётся открытым.
 */
export function SidebarGroup({
  children,
  expanded,
  active = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  ...rest
}: SidebarGroupProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof SidebarGroupProps | 'children'>) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen)

  // Controlled: есть open снаружи. Uncontrolled: свой useState.
  const isControlled = openProp !== undefined
  const userOpen = isControlled ? openProp : internalOpen

  const setUserOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange],
  )

  // Широкий режим + активный ребёнок → всегда открыто
  const open = expanded ? userOpen || active : userOpen

  const toggle = () => {
    if (expanded && active && open) return
    setUserOpen(!open)
  }

  // Свернули сайдбар → закрыть flyout
  useEffect(() => {
    if (!expanded) setUserOpen(false)
  }, [expanded, setUserOpen])

  // Появился активный ребёнок в широком режиме, значит открываем
  useEffect(() => {
    if (expanded && active) setUserOpen(true)
  }, [expanded, active, setUserOpen])

  const rootRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  useEffect(() => () => clearCloseTimer(), [])

  // Клик снаружи закрывает flyout
  useEffect(() => {
    if (expanded || !open) return

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        clearCloseTimer()
        setUserOpen(false)
      }
    }

    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [expanded, open, setUserOpen])

  return (
    <div
      ref={rootRef}
      className={className}
      data-open={open ? '' : undefined}
      data-active={active ? '' : undefined}
      onMouseEnter={() => {
        if (!expanded) {
          clearCloseTimer()
          setUserOpen(true)
        }
      }}
      onMouseLeave={() => {
        if (!expanded) {
          clearCloseTimer()
          closeTimerRef.current = setTimeout(() => setUserOpen(false), 150)
        }
      }}
      {...rest}
    >
      {children({ open, toggle, expanded, active })}
    </div>
  )
}
