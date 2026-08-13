import { NavLink, useLocation } from 'react-router-dom'
import { clsx } from 'clsx'
import { Icon } from './common/Icon'
import { itemClass, useSidebarExpanded } from '../hooks/useSidebarExpanded'
import { ROUTES } from '../constants/routes'
import { Sidebar } from './sidebar'

/**
 * Потребитель: здесь роутер и стили.
 * Headless-компоненты помогают с open/hover логикой группы.
 */
export function AppSidebar() {
  const { pathname } = useLocation()
  const [expanded, setExpanded] = useSidebarExpanded()

  // Активность раздела Shop считаем сами из URL
  const shopActive = pathname.startsWith(ROUTES.SHOP)

  return (
    <Sidebar
      className={clsx(
        'flex h-full flex-col border-r border-slate-200 bg-amber-50 transition-[width] duration-200',
        expanded ? 'w-56' : 'w-14',
      )}
    >
      <Sidebar.List className="flex flex-1 flex-col gap-1 p-2">
        <Sidebar.Item active={pathname === ROUTES.HOME} expanded={expanded}>
          {({ active, expanded: wide }) => (
            <NavLink to={ROUTES.HOME} end className={itemClass({ active, expanded: wide })}>
              <Icon>H</Icon>
              {wide ? <span>Home</span> : null}
            </NavLink>
          )}
        </Sidebar.Item>

        <Sidebar.Item active={pathname.startsWith(ROUTES.FLEET)} expanded={expanded}>
          {({ active, expanded: wide }) => (
            <NavLink to={ROUTES.FLEET} className={itemClass({ active, expanded: wide })}>
              <Icon>F</Icon>
              {wide ? <span>Fleet</span> : null}
            </NavLink>
          )}
        </Sidebar.Item>

        <Sidebar.Item active={pathname.startsWith(ROUTES.ANALYTICS)} expanded={expanded}>
          {({ active, expanded: wide }) => (
            <NavLink to={ROUTES.ANALYTICS} className={itemClass({ active, expanded: wide })}>
              <Icon>A</Icon>
              {wide ? <span>Analytics</span> : null}
            </NavLink>
          )}
        </Sidebar.Item>

        <Sidebar.Group
          className="relative"
          expanded={expanded}
          active={shopActive}
        >
          {({ open, toggle, active }) => (
            <>
              <Sidebar.Item
                active={active}
                expanded={expanded}
                open={open}
                onClick={toggle}
                className="w-full cursor-pointer"
              >
                {({ active: isActive, expanded: wide, open: isOpen }) => (
                  <span className={itemClass({ active: isActive, expanded: wide })}>
                    <Icon>S</Icon>
                    {wide ? <span className="flex-1">Shop</span> : null}
                    {wide ? (
                      <span className="text-xs text-slate-500">
                        {isOpen ? '▾' : '▸'}
                      </span>
                    ) : null}
                  </span>
                )}
              </Sidebar.Item>

              <Sidebar.SubMenu
                open={open}
                className={clsx(
                  'flex flex-col gap-1',
                  expanded
                    ? 'mt-1 ml-4 border-l border-slate-200 pl-2'
                    : 'absolute top-0 left-full z-20 min-w-40 rounded-md border border-slate-200 bg-white p-2 shadow-md',
                )}
              >
                <Sidebar.Item active={pathname === ROUTES.SHOP_FRUIT} expanded>
                  {({ active: isActive }) => (
                    <NavLink
                      to={ROUTES.SHOP_FRUIT}
                      className={itemClass({ active: isActive, expanded: true })}
                    >
                      Fruit
                    </NavLink>
                  )}
                </Sidebar.Item>
                <Sidebar.Item active={pathname === ROUTES.SHOP_VEG} expanded>
                  {({ active: isActive }) => (
                    <NavLink
                      to={ROUTES.SHOP_VEG}
                      className={itemClass({ active: isActive, expanded: true })}
                    >
                      Vegetables
                    </NavLink>
                  )}
                </Sidebar.Item>
                <Sidebar.Item active={pathname === ROUTES.SHOP_DEALS} expanded>
                  {({ active: isActive }) => (
                    <NavLink
                      to={ROUTES.SHOP_DEALS}
                      className={itemClass({ active: isActive, expanded: true })}
                    >
                      Deals
                    </NavLink>
                  )}
                </Sidebar.Item>
              </Sidebar.SubMenu>
            </>
          )}
        </Sidebar.Group>

        <Sidebar.Item active={pathname.startsWith(ROUTES.BILLING)} expanded={expanded}>
          {({ active, expanded: wide }) => (
            <NavLink to={ROUTES.BILLING} className={itemClass({ active, expanded: wide })}>
              <Icon>$</Icon>
              {wide ? <span>Billing</span> : null}
            </NavLink>
          )}
        </Sidebar.Item>
      </Sidebar.List>

      <div className="border-t border-slate-200 p-2">
        <Sidebar.Toggle
          expanded={expanded}
          onToggle={() => setExpanded((v) => !v)}
          className="flex w-full cursor-pointer items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100"
        >
          {({ expanded: wide }) => (
            <span className="text-sm font-medium">{wide ? '⟨' : '⟩'}</span>
          )}
        </Sidebar.Toggle>
      </div>
    </Sidebar>
  )
}
