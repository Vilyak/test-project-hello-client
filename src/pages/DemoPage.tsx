import { useLocation } from 'react-router-dom'

/** Простая страница, чтобы было видно смену роута и active у меню. */
export function DemoPage({ title }: { title: string }) {
  const { pathname } = useLocation()

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-600">
        Текущий путь:{' '}
        <code className="rounded bg-slate-100 px-1.5 py-0.5">{pathname}</code>
      </p>
    </div>
  )
}
