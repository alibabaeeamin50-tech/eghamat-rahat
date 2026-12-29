import { useEffect } from 'react'
import { AuthProvider } from './auth/AuthProvider'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import RegisterPage from './pages/RegisterPage'
import StayDetailPage from './pages/StayDetailPage'
import StaysPage from './pages/StaysPage'
import { useHashLocation } from './router'

function renderRoute(path: string, query: URLSearchParams) {
  if (path === '/') return <HomePage />
  if (path === '/stays') return <StaysPage location={{ path, query }} />
  if (path.startsWith('/stays/')) {
    const stayId = decodeURIComponent(path.slice('/stays/'.length))
    return <StayDetailPage stayId={stayId} />
  }
  if (path === '/about') return <AboutPage />
  if (path === '/contact') return <ContactPage />
  if (path === '/login') return <LoginPage />
  if (path === '/register') return <RegisterPage />
  return <NotFoundPage />
}

function App() {
  const { path, query } = useHashLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [path])

  return (
    <AuthProvider>
      <div className="app-shell">
        <SiteHeader />
        <main id="main" className="app-main">
          {renderRoute(path, query)}
        </main>
        <SiteFooter />
      </div>
    </AuthProvider>
  )
}

export default App
