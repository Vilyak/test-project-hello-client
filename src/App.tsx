import { Navigate, Route, Routes } from 'react-router-dom'
import { AppSidebar } from './components/AppSidebar'
import { DemoPage } from './pages/DemoPage'
import { ROUTES } from './constants/routes'

export default function App() {
  return (
    <div className="flex h-full min-h-0 bg-white">
      <AppSidebar />
      <main className="min-w-0 flex-1 overflow-auto">
        <Routes>
          <Route path={ROUTES.HOME} element={<DemoPage title="Home" />} />
          <Route path={ROUTES.FLEET} element={<DemoPage title="Fleet" />} />
          <Route path={ROUTES.ANALYTICS} element={<DemoPage title="Analytics" />} />
          <Route path={ROUTES.SHOP_FRUIT} element={<DemoPage title="Shop · Fruit" />} />
          <Route path={ROUTES.SHOP_VEG} element={<DemoPage title="Shop · Vegetables" />} />
          <Route path={ROUTES.SHOP_DEALS} element={<DemoPage title="Shop · Deals" />} />
          <Route path={ROUTES.BILLING} element={<DemoPage title="Billing" />} />
          <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
        </Routes>
      </main>
    </div>
  )
}
