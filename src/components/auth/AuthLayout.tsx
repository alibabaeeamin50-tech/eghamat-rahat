import type { ReactNode } from 'react'
import AuthHero from './AuthHero'

/**
 * Split-screen shell shared by the login and register pages:
 * a raised form card next to the promotional hero panel.
 */
export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="auth-page">
      <div className="auth-shell">
        <section className="auth-card">{children}</section>
        <AuthHero />
      </div>
    </div>
  )
}

export default AuthLayout
