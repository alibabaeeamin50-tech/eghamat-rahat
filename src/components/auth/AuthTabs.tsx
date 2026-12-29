import { Link } from '../../router'

type AuthTabsProps = {
  active: 'login' | 'register'
}

const TABS = [
  { id: 'login' as const, to: '/login', label: 'ورود' },
  { id: 'register' as const, to: '/register', label: 'ثبت‌نام' },
]

/** Segmented switch between the login and register screens. */
export function AuthTabs({ active }: AuthTabsProps) {
  return (
    <nav className="auth-tabs" aria-label="ورود یا ثبت‌نام">
      <div className="pill-tabs">
        {TABS.map((tab) => (
          <Link
            key={tab.id}
            to={tab.to}
            className={`pill-tabs__item${tab.id === active ? ' is-active' : ''}`}
            aria-current={tab.id === active ? 'page' : undefined}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default AuthTabs
