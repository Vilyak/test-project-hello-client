import { Icon } from './common/Icon'
import { RouterMenu } from './router-menu'
import { ROUTES } from '../constants/routes'

/** Бизнес-слой: только дерево пунктов, без active / className / обработчиков. */
export function AppSidebar() {
  return (
    <RouterMenu>
      <RouterMenu.Item label="Home" to={ROUTES.HOME} icon={<Icon>H</Icon>} />
      <RouterMenu.Item label="Fleet" to={ROUTES.FLEET} icon={<Icon>F</Icon>} />
      <RouterMenu.Item label="Analytics" to={ROUTES.ANALYTICS} icon={<Icon>A</Icon>} />
      <RouterMenu.Group label="Shop" icon={<Icon>S</Icon>}>
        <RouterMenu.Item label="Fruit" to={ROUTES.SHOP_FRUIT} />
        <RouterMenu.Item label="Vegetables" to={ROUTES.SHOP_VEG} />
        <RouterMenu.Item label="Deals" to={ROUTES.SHOP_DEALS} />
      </RouterMenu.Group>
      <RouterMenu.Item label="Billing" to={ROUTES.BILLING} icon={<Icon>$</Icon>} />
    </RouterMenu>
  )
}
