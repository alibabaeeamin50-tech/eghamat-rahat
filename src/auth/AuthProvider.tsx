import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type AuthUser = {
  name: string
  email: string
  phone?: string
}

type StoredAccount = AuthUser & { password: string }

export type LoginPayload = {
  email: string
  password: string
  remember: boolean
}

export type RegisterPayload = {
  name: string
  email: string
  phone: string
  password: string
}

export type AuthResult = { ok: true } | { ok: false; message: string }

type AuthContextValue = {
  user: AuthUser | null
  login: (payload: LoginPayload) => AuthResult
  register: (payload: RegisterPayload) => AuthResult
  logout: () => void
}

const ACCOUNTS_KEY = 'eghamat-rahat-accounts'
const SESSION_KEY = 'eghamat-rahat-session'

export const DEMO_ACCOUNT: LoginPayload = {
  email: 'demo@eghamat-rahat.ir',
  password: '123456',
  remember: false,
}

const DEMO_NAME = 'مهمان نمایشی'

const AuthContext = createContext<AuthContextValue | null>(null)

function readJson<T>(storage: Storage, key: string): T | null {
  try {
    const raw = storage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

function readAccounts(): StoredAccount[] {
  const stored = readJson<StoredAccount[]>(localStorage, ACCOUNTS_KEY)
  if (Array.isArray(stored) && stored.length > 0) return stored

  const demo: StoredAccount = {
    name: DEMO_NAME,
    email: DEMO_ACCOUNT.email,
    password: DEMO_ACCOUNT.password,
  }
  writeAccounts([demo])
  return [demo]
}

function writeAccounts(accounts: StoredAccount[]): void {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
  } catch {
    /* storage is unavailable — the session simply stays in memory */
  }
}

function readSession(): AuthUser | null {
  const stored =
    readJson<AuthUser>(localStorage, SESSION_KEY) ?? readJson<AuthUser>(sessionStorage, SESSION_KEY)
  if (!stored || typeof stored.email !== 'string' || typeof stored.name !== 'string') return null
  return stored
}

function writeSession(user: AuthUser, remember: boolean): void {
  const target = remember ? localStorage : sessionStorage
  const other = remember ? sessionStorage : localStorage
  try {
    other.removeItem(SESSION_KEY)
    target.setItem(SESSION_KEY, JSON.stringify(user))
  } catch {
    /* ignore quota / private-mode errors */
  }
}

function clearSession(): void {
  try {
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
  } catch {
    /* ignore */
  }
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readSession)

  const login = useCallback(({ email, password, remember }: LoginPayload): AuthResult => {
    const target = normalizeEmail(email)
    const account = readAccounts().find((item) => normalizeEmail(item.email) === target)

    if (!account || account.password !== password) {
      return { ok: false, message: 'ایمیل یا رمز عبور نادرست است.' }
    }

    const nextUser: AuthUser = { name: account.name, email: account.email, phone: account.phone }
    setUser(nextUser)
    writeSession(nextUser, remember)
    return { ok: true }
  }, [])

  const register = useCallback((payload: RegisterPayload): AuthResult => {
    const accounts = readAccounts()
    const target = normalizeEmail(payload.email)

    if (accounts.some((item) => normalizeEmail(item.email) === target)) {
      return { ok: false, message: 'این ایمیل قبلاً ثبت شده است. وارد شوید.' }
    }

    const account: StoredAccount = {
      name: payload.name.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      password: payload.password,
    }

    writeAccounts([...accounts, account])
    const nextUser: AuthUser = { name: account.name, email: account.email, phone: account.phone }
    setUser(nextUser)
    writeSession(nextUser, true)
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({ user, login, register, logout }),
    [user, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>')
  return context
}
