import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthProvider'
import { useTheme } from '../hooks/useTheme'
import { Link, useHashLocation } from '../router'
import Icon from './Icon'
import type { IconName } from './Icon'
import UserMenu from './UserMenu'

type NavItem = {
  to: string
  label: string
  icon: IconName
  isActive: (path: string) => boolean
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'خانه', icon: 'home', isActive: (path) => path === '/' },
  { to: '/stays', label: 'اقامتگاه‌ها', icon: 'search', isActive: (path) => path.startsWith('/stays') },
  { to: '/about', label: 'درباره ما', icon: 'info', isActive: (path) => path === '/about' },
  { to: '/contact', label: 'تماس با ما', icon: 'phone', isActive: (path) => path === '/contact' },
]

export function SiteHeader() {
  const { path } = useHashLocation()
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [isDrawerOpen, setDrawerOpen] = useState(false)
  const [isScrolled, setScrolled] = useState(false)

  useEffect(() => {
    setDrawerOpen(false)
  }, [path])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', isDrawerOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [isDrawerOpen])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isDark = theme === 'dark'

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <span className="topbar__msg">
            <Icon name="sparkles" />
            <span>
              تخفیف پاییزی تا <strong>۲۰٪</strong> روی اقامتگاه‌های منتخب
            </span>
          </span>
          <div className="topbar__contacts">
            <a href="tel:+982191000000">
              <Icon name="phone" />
              ۰۲۱-۹۱۰۰۰۰۰۰
            </a>
            <a href="mailto:hi@eghamat-rahat.ir">
              <Icon name="mail" />
              hi@eghamat-rahat.ir
            </a>
          </div>
        </div>
      </div>

      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="container header__inner">
          <Link to="/" className="brand" aria-label="اقامت راحت — صفحه اصلی">
            <span className="brand__mark">
              <Icon name="home" />
            </span>
            <span className="brand__text">
              <span className="brand__name">اقامت راحت</span>
              <span className="brand__tag">سفر، راحت و بی‌دغدغه</span>
            </span>
          </Link>

          <nav className="nav" aria-label="منوی اصلی">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`nav__link${item.isActive(path) ? ' is-active' : ''}`}
              >
                <Icon name={item.icon} />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={isDark ? 'فعال کردن تم روشن' : 'فعال کردن تم تاریک'}
              title={isDark ? 'تم روشن' : 'تم تاریک'}
            >
              <Icon name={isDark ? 'sun' : 'moon'} />
            </button>

            <Link to="/contact" className="btn btn--ghost btn--sm header__desktop-only">
              میزبان شوید
            </Link>

            <span className="header__divider" aria-hidden="true" />

            {user ? (
              <UserMenu user={user} onLogout={logout} />
            ) : (
              <Link to="/login" className="btn btn--primary btn--sm header__desktop-only">
                <Icon name="user" />
                ورود / ثبت‌نام
              </Link>
            )}

            <button
              type="button"
              className="icon-btn burger"
              onClick={() => setDrawerOpen(true)}
              aria-label="باز کردن منو"
              aria-expanded={isDrawerOpen}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      {isDrawerOpen && (
        <>
          <div className="drawer-overlay" onClick={() => setDrawerOpen(false)} />
          <aside className="drawer" aria-label="منوی موبایل">
            <div className="mobile-drawer__head">
              <span className="brand">
                <span className="brand__mark">
                  <Icon name="home" />
                </span>
                <span className="brand__name">اقامت راحت</span>
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="بستن منو"
              >
                <Icon name="close" />
              </button>
            </div>

            <nav className="mobile-drawer__body" aria-label="منوی موبایل">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`mobile-nav__link${item.isActive(path) ? ' is-active' : ''}`}
                >
                  <Icon name={item.icon} />
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mobile-drawer__foot">
              <div className="row gap-3">
                <a href="tel:+982191000000" className="btn btn--outline btn--sm grow">
                  <Icon name="phone" />
                  ۰۲۱-۹۱۰۰۰۰۰۰
                </a>
              </div>
              {user ? (
                <button type="button" className="btn btn--outline btn--block" onClick={logout}>
                  <Icon name="logOut" />
                  خروج از حساب ({user.name})
                </button>
              ) : (
                <Link to="/login" className="btn btn--primary btn--block">
                  <Icon name="user" />
                  ورود / ثبت‌نام
                </Link>
              )}
            </div>
          </aside>
        </>
      )}
    </>
  )
}

export default SiteHeader
