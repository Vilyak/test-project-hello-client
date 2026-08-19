import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type HTMLAttributes,
} from 'react'
import {
  GroupProvider,
  useActiveRegistry,
  useControllableState,
  useHeadlessMenu,
} from './context'
import type { HeadlessMenuGroupProps } from './types'

export function HeadlessMenuGroup({
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  ...rest
}: HeadlessMenuGroupProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof HeadlessMenuGroupProps>) {
  const { expanded } = useHeadlessMenu()
  const { hasActiveChild, registerActive } = useActiveRegistry()

  const [userOpen, setUserOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })

  const open = expanded ? userOpen || hasActiveChild : userOpen

  const setOpen = useCallback(
    (next: boolean) => {
      if (!next && hasActiveChild && expanded) {
        setUserOpen(true)
        return
      }
      setUserOpen(next)
    },
    [hasActiveChild, expanded, setUserOpen],
  )

  const wasExpanded = useRef(expanded)

  useEffect(() => {
    if (wasExpanded.current && !expanded) setUserOpen(false)
    wasExpanded.current = expanded
  }, [expanded, setUserOpen])

  useEffect(() => {
    if (expanded && hasActiveChild) setUserOpen(true)
  }, [expanded, hasActiveChild, setUserOpen])

  const rootRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  useEffect(() => () => clearCloseTimer(), [])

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

  const groupValue = useMemo(
    () => ({
      open,
      setOpen,
      hasActiveChild,
      registerActive,
      isInsideSubMenu: false,
    }),
    [open, setOpen, hasActiveChild, registerActive],
  )

  return (
    <GroupProvider value={groupValue}>
      <div
        ref={rootRef}
        className={className}
        data-open={open ? '' : undefined}
        data-active={hasActiveChild ? '' : undefined}
        data-expanded={expanded ? '' : undefined}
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
        {children}
      </div>
    </GroupProvider>
  )
}
