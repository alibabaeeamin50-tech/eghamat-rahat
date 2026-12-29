import { useState } from 'react'
import type { FormEvent } from 'react'
import { DEMO_ACCOUNT, useAuth } from '../auth/AuthProvider'
import type { AuthResult } from '../auth/AuthProvider'
import { isValidEmail } from '../auth/authRules'
import AuthLayout from '../components/auth/AuthLayout'
import AuthTabs from '../components/auth/AuthTabs'
import PasswordField from '../components/auth/PasswordField'
import TextField from '../components/auth/TextField'
import Icon from '../components/Icon'
import { Link, navigate, useHashLocation } from '../router'

const SUBMIT_DELAY_MS = 550

type LoginForm = {
  email: string
  password: string
}

type LoginErrors = Partial<Record<keyof LoginForm, string>>

type Message = {
  tone: 'danger' | 'info'
  text: string
}

const EMPTY_FORM: LoginForm = { email: '', password: '' }

function validateLogin(form: LoginForm): LoginErrors {
  const errors: LoginErrors = {}
  if (!form.email.trim()) errors.email = 'ایمیل را وارد کنید.'
  else if (!isValidEmail(form.email)) errors.email = 'ایمیل معتبر نیست.'
  if (!form.password) errors.password = 'رمز عبور را وارد کنید.'
  return errors
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function LoginPage() {
  const { login } = useAuth()
  const { query } = useHashLocation()
  const [form, setForm] = useState<LoginForm>(EMPTY_FORM)
  const [remember, setRemember] = useState(true)
  const [errors, setErrors] = useState<LoginErrors>({})
  const [message, setMessage] = useState<Message | null>(null)
  const [isSubmitting, setSubmitting] = useState(false)

  const requestedPath = query.get('next') ?? ''
  const nextPath = requestedPath.startsWith('/') ? requestedPath : '/'

  function updateField(field: keyof LoginForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setMessage(null)
  }

  function fillDemoAccount() {
    setForm({ email: DEMO_ACCOUNT.email, password: DEMO_ACCOUNT.password })
    setErrors({})
    setMessage(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateLogin(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setMessage(null)
    await wait(SUBMIT_DELAY_MS)

    const result: AuthResult = login({ email: form.email, password: form.password, remember })
    if (!result.ok) {
      setSubmitting(false)
      setMessage({ tone: 'danger', text: result.message })
      return
    }

    navigate(nextPath)
  }

  return (
    <AuthLayout>
      <AuthTabs active="login" />

      <header className="auth-card__head">
        <h1>ورود به حساب کاربری</h1>
        <p>برای پیگیری رزروها، دیدن اقامتگاه‌های ذخیره‌شده و ثبت نظر وارد شوید.</p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <TextField
          id="login-email"
          label="ایمیل"
          icon="mail"
          type="email"
          dir="ltr"
          inputMode="email"
          placeholder="name@example.com"
          autoComplete="email"
          isRequired
          value={form.email}
          error={errors.email}
          onChange={(value) => updateField('email', value)}
        />

        <PasswordField
          id="login-password"
          label="رمز عبور"
          placeholder="رمز عبور خود را وارد کنید"
          autoComplete="current-password"
          isRequired
          value={form.password}
          error={errors.password}
          onChange={(value) => updateField('password', value)}
        />

        <div className="auth-form__row">
          <label className="check">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            <span className="check__box">
              <Icon name="check" />
            </span>
            <span>مرا به خاطر بسپار</span>
          </label>

          <button
            type="button"
            className="auth-link"
            onClick={() =>
              setMessage({
                tone: 'info',
                text: 'برای بازیابی رمز عبور با پشتیبانی تماس بگیرید: ۰۲۱-۹۱۰۰۰۰۰۰',
              })
            }
          >
            رمز عبور را فراموش کرده‌اید؟
          </button>
        </div>

        {message && (
          <div className={`notice notice--${message.tone}`} role="alert">
            <Icon name={message.tone === 'danger' ? 'info' : 'headset'} />
            <span>{message.text}</span>
          </div>
        )}

        <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={isSubmitting}>
          {isSubmitting ? <span className="spinner" /> : <Icon name="logIn" />}
          {isSubmitting ? 'در حال ورود…' : 'ورود به حساب'}
        </button>
      </form>

      <div className="auth-demo">
        <div className="auth-demo__text">
          <span className="auth-demo__title">
            <Icon name="info" />
            حساب نمایشی
          </span>
          <span className="auth-demo__cred" dir="ltr">
            demo@eghamat-rahat.ir · 123456
          </span>
        </div>
        <button type="button" className="btn btn--soft btn--sm" onClick={fillDemoAccount}>
          پر کردن خودکار
        </button>
      </div>

      <p className="auth-card__foot">
        هنوز حساب کاربری ندارید؟{' '}
        <Link to="/register" className="auth-link">
          همین حالا ثبت‌نام کنید
        </Link>
      </p>
    </AuthLayout>
  )
}

export default LoginPage
