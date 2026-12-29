import type { AnchorHTMLAttributes } from 'react'
import { useEffect, useState } from 'react'

export type HashLocation = {
  path: string
  query: URLSearchParams
}

function normalizePath(to: string): string {
  if (!to || to === '/') return '/'
  const withSlash = to.startsWith('/') ? to : `/${to}`
  return withSlash.replace(/\/+$/, '') || '/'
}

function readLocation(): HashLocation {
  const raw = window.location.hash.replace(/^#/, '')
  const [pathPart, queryPart = ''] = (raw || '/').split('?')
  return { path: normalizePath(pathPart), query: new URLSearchParams(queryPart) }
}

export function useHashLocation(): HashLocation {
  const [location, setLocation] = useState<HashLocation>(readLocation)

  useEffect(() => {
    const handleChange = () => setLocation(readLocation())
    window.addEventListener('hashchange', handleChange)
    return () => window.removeEventListener('hashchange', handleChange)
  }, [])

  return location
}

export function navigate(to: string): void {
  const [pathPart, queryPart] = to.split('?')
  const next = `#${normalizePath(pathPart)}${queryPart ? `?${queryPart}` : ''}`
  if (window.location.hash === next) return
  window.location.hash = next
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string
}

export function Link({ to, children, ...rest }: LinkProps) {
  const [pathPart, queryPart] = to.split('?')
  const href = `#${normalizePath(pathPart)}${queryPart ? `?${queryPart}` : ''}`
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  )
}
