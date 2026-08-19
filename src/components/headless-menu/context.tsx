import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export function useControllableState({
  value,
  defaultValue,
  onChange,
}: {
  value?: boolean
  defaultValue: boolean
  onChange?: (value: boolean) => void
}): [boolean, (next: boolean) => void] {
  const [internal, setInternal] = useState(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? value : internal

  const setValue = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternal(next)
      onChange?.(next)
    },
    [isControlled, onChange],
  )

  return [current, setValue]
}

type MenuContextValue = {
  expanded: boolean
  setExpanded: (next: boolean) => void
}

const MenuContext = createContext<MenuContextValue | null>(null)

export function MenuProvider({
  value,
  children,
}: {
  value: MenuContextValue
  children: ReactNode
}) {
  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>
}

export function useHeadlessMenu() {
  const ctx = useContext(MenuContext)
  if (!ctx) throw new Error('HeadlessMenu.* нужно рендерить внутри <HeadlessMenu>')
  return ctx
}

export type GroupContextValue = {
  open: boolean
  setOpen: (next: boolean) => void
  hasActiveChild: boolean
  registerActive: (id: string, active: boolean) => void
  isInsideSubMenu: boolean
}

const GroupContext = createContext<GroupContextValue | null>(null)

export function GroupProvider({
  value,
  children,
}: {
  value: GroupContextValue
  children: ReactNode
}) {
  return <GroupContext.Provider value={value}>{children}</GroupContext.Provider>
}

export function useHeadlessGroup() {
  return useContext(GroupContext)
}

export function useActiveRegistry() {
  const [map, setMap] = useState<Record<string, boolean>>({})

  const registerActive = useCallback((id: string, active: boolean) => {
    setMap((prev) => {
      if (prev[id] === active) return prev
      return { ...prev, [id]: active }
    })
  }, [])

  const hasActiveChild = useMemo(() => Object.values(map).some(Boolean), [map])

  return { hasActiveChild, registerActive }
}
