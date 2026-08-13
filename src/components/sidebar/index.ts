import { SidebarRoot } from './SidebarRoot'
import { SidebarList } from './SidebarList'
import { SidebarItem } from './SidebarItem'
import { SidebarGroup } from './SidebarGroup'
import { SidebarSubMenu } from './SidebarSubMenu'
import { SidebarToggle } from './SidebarToggle'

export const Sidebar = Object.assign(SidebarRoot, {
  List: SidebarList,
  Item: SidebarItem,
  Group: SidebarGroup,
  SubMenu: SidebarSubMenu,
  Toggle: SidebarToggle,
})

export type {
  SidebarRootProps,
  SidebarListProps,
  SidebarItemProps,
  SidebarGroupProps,
  SidebarSubMenuProps,
  SidebarToggleProps,
  SidebarItemRenderState,
  SidebarToggleRenderState,
  SidebarGroupRenderState,
} from './types'
