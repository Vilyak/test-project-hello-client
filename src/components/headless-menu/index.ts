import { HeadlessMenuRoot } from './HeadlessMenuRoot'
import { HeadlessMenuList } from './HeadlessMenuList'
import { HeadlessMenuItem } from './HeadlessMenuItem'
import { HeadlessMenuGroup } from './HeadlessMenuGroup'
import { HeadlessMenuTrigger } from './HeadlessMenuTrigger'
import { HeadlessMenuSubMenu } from './HeadlessMenuSubMenu'
import { HeadlessMenuToggle } from './HeadlessMenuToggle'

export const HeadlessMenu = Object.assign(HeadlessMenuRoot, {
  List: HeadlessMenuList,
  Item: HeadlessMenuItem,
  Group: HeadlessMenuGroup,
  Trigger: HeadlessMenuTrigger,
  SubMenu: HeadlessMenuSubMenu,
  Toggle: HeadlessMenuToggle,
})

export { useHeadlessMenu, useHeadlessGroup } from './context'

export type {
  HeadlessMenuRootProps,
  HeadlessMenuListProps,
  HeadlessMenuItemProps,
  HeadlessMenuGroupProps,
  HeadlessMenuTriggerProps,
  HeadlessMenuSubMenuProps,
  HeadlessMenuToggleProps,
  ItemRenderState,
  TriggerRenderState,
  ToggleRenderState,
} from './types'
