import { useEffect, useRef, useState } from 'react'
import type { AuthUser } from '../auth/AuthProvider'
import Icon from './Icon'

type UserMenuProps = {
  user: AuthUser
  onLogout: () => void
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '؟'
  if (parts.length === 1) return parts[0].slice(0, 2)
  return `${parts[0].slice(0, 1)}${parts[1].slice(0, 1)}`
}

/**
 * Header account button: shows the signed-in guest and a small popover
 * with their identity plus a sign-out action.
 */
export function UserMenu({ user, onLogout }: UserMenuProps) {
  const [isOpen, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div className="usermenu" ref={rootRef}>
      <button
        type="button"
        className="usermenu__trigger header__desktop-only"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <span className="avatar avatar--sm">{initialsOf(user.name)}</span>
        <span className="usermenu__name">{user.name}</span>
        <Icon name="chevronDown" />
      </button>

      {isOpen && (
        <div className="usermenu__pop" role="menu">
          <div className="usermenu__head">
            <span className="avatar avatar--sm">{initialsOf(user.name)}</span>
            <span>
              <strong>{user.name}</strong>
              <span dir="ltr">{user.email}</span>
            </span>
          </div>

          <button
            type="button"
            className="usermenu__item usermenu__item--danger"
            role="menuitem"
            onClick={() => {
              setOpen(false)
              onLogout()
            }}
          >
            <Icon name="logOut" />
            خروج از حساب
          </button>
        </div>
      )}
    </div>
  )
}

export default UserMenu
