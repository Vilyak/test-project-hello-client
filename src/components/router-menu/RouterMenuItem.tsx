import { NavLink, useLocation } from 'react-router-dom'
import { HeadlessMenu, useHeadlessGroup } from '../headless-menu'
import { isPathActive, itemClass } from './itemClass'
import type { RouterMenuItemProps } from './types'

export function RouterMenuItem({ label, to, icon }: RouterMenuItemProps) {
  const { pathname } = useLocation()
  const group = useHeadlessGroup()
  const inSubMenu = group?.isInsideSubMenu ?? false
  const active = isPathActive(pathname, to)

  return (
    <HeadlessMenu.Item active={active}>
      {({ active: isActive, expanded }) => {
        const showLabel = inSubMenu || expanded
        return (
          <NavLink
            to={to}
            end={to === '/'}
            className={itemClass({
              active: isActive,
              expanded: inSubMenu || expanded,
            })}
          >
            {icon}
            {showLabel ? <span>{label}</span> : null}
          </NavLink>
        )
      }}
    </HeadlessMenu.Item>
  )
}
