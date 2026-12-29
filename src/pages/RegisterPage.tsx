import { useState } from 'react'
import type { FormEvent } from 'react'
import { useAuth } from '../auth/AuthProvider'
import {
  evaluatePassword,
  isValidEmail,
  isValidMobile,
  isValidName,
  isValidPassword,
} from '../auth/authRules'
import AuthLayout from '../components/auth/AuthLayout'
import AuthTabs from '../components/auth/AuthTabs'
import PasswordField from '../components/auth/PasswordField'
import TextField from '../components/auth/TextField'
import Icon from '../components/Icon'
import { Link, navigate, useHashLocation } from '../router'

const SUBMIT_DELAY_MS = 650
const EMPTY_FORM: RegisterForm = { name: '', email: '', phone: '', password: '', confirm: '' }

type RegisterForm = {
  name: string
  email: string
  phone: string
  password: string
  confirm: string
}

type RegisterErrors = Partial<Record<keyof RegisterForm | 'terms', string>>

function validateRegister(form: RegisterForm, hasAcceptedTerms: boolean): RegisterErrors {
  const errors: RegisterErrors = {}

  if (!form.name.trim()) errors.name = 'نام و نام خانوادگی را وارد کنید.'
  else if (!isValidName(form.name)) errors.name = 'نام باید حداقل ۳ کاراکتر باشد.'

  if (!form.email.trim()) errors.email = 'ایمیل را وارد کنید.'
  else if (!isValidEmail(form.email)) errors.email = 'ایمیل معتبر نیست.'

  if (!form.phone.trim()) errors.phone = 'شماره موبایل را وارد کنید.'
  else if (!isValidMobile(form.phone)) errors.phone = 'شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود.'

  if (!form.password) errors.password = 'رمز عبور را وارد کنید.'
  else if (!isValidPassword(form.password)) errors.password = 'رمز عبور باید حداقل ۸ کاراکتر باشد.'

  if (!form.confirm) errors.confirm = 'تکرار رمز عبور را وارد کنید.'
  else if (form.confirm !== form.password) errors.confirm = 'رمز عبور و تکرار آن یکسان نیستند.'

  if (!hasAcceptedTerms) errors.terms = 'برای ادامه، قوانین و مقررات را بپذیرید.'

  return errors
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function RegisterPage() {
  const { register } = useAuth()
  const { query } = useHashLocation()
  const [form, setForm] = useState<RegisterForm>(EMPTY_FORM)
  const [hasAcceptedTerms, setAcceptedTerms] = useState(false)
  const [errors, setErrors] = useState<RegisterErrors>({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setSubmitting] = useState(false)

  const strength = evaluatePassword(form.password)
  const requestedPath = query.get('next') ?? ''
  const nextPath = requestedPath.startsWith('/') ? requestedPath : '/'

  function updateField(field: keyof RegisterForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setFormError('')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateRegister(form, hasAcceptedTerms)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setFormError('')
    await wait(SUBMIT_DELAY_MS)

    const result = register({
      name: form.name,
      email: form.email,
      phone: form.phone,
      password: form.password,
    })

    if (!result.ok) {
      setSubmitting(false)
      setFormError(result.message)
      return
    }

    navigate(nextPath)
  }

  return (
    <AuthLayout>
      <AuthTabs active="register" />

      <header className="auth-card__head">
        <h1>ساخت حساب کاربری</h1>
        <p>در کمتر از یک دقیقه ثبت‌نام کنید و رزرو بعدی‌تان را شروع کنید.</p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-grid">
          <TextField
            id="register-name"
            label="نام و نام خانوادگی"
            icon="user"
            placeholder="مثلاً مریم رضایی"
            autoComplete="name"
            isRequired
            value={form.name}
            error={errors.name}
            onChange={(value) => updateField('name', value)}
          />

          <TextField
            id="register-phone"
            label="شماره موبایل"
            icon="smartphone"
            type="tel"
            dir="ltr"
            inputMode="tel"
            placeholder="0912 345 6789"
            autoComplete="tel"
            isRequired
            value={form.phone}
            error={errors.phone}
            onChange={(value) => updateField('phone', value)}
          />

          <div className="auth-grid__full">
            <TextField
              id="register-email"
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
          </div>

          <div className="auth-grid__full">
            <PasswordField
              id="register-password"
              label="رمز عبور"
              placeholder="حداقل ۸ کاراکتر"
              autoComplete="new-password"
              isRequired
              value={form.password}
              error={errors.password}
              onChange={(value) => updateField('password', value)}
            />

            {form.password.length > 0 && (
              <div className="auth-strength" data-score={strength.score}>
                <div className="auth-strength__bars" aria-hidden="true">
                  <span className="auth-strength__bar" />
                  <span className="auth-strength__bar" />
                  <span className="auth-strength__bar" />
                  <span className="auth-strength__bar" />
                </div>
                <span className="auth-strength__label">قدرت رمز: {strength.label}</span>
              </div>
            )}
          </div>

          <div className="auth-grid__full">
            <PasswordField
              id="register-confirm"
              label="تکرار رمز عبور"
              placeholder="رمز عبور را دوباره وارد کنید"
              autoComplete="new-password"
              isRequired
              value={form.confirm}
              error={errors.confirm}
              onChange={(value) => updateField('confirm', value)}
            />
          </div>
        </div>

        <label className="check">
          <input
            type="checkbox"
            checked={hasAcceptedTerms}
            onChange={(event) => {
              setAcceptedTerms(event.target.checked)
              setErrors((current) => ({ ...current, terms: undefined }))
            }}
          />
          <span className="check__box">
            <Icon name="check" />
          </span>
          <span>
            <Link to="/about" className="auth-link">
              قوانین و مقررات
            </Link>{' '}
            اقامت راحت را خوانده‌ام و می‌پذیرم.
          </span>
        </label>
        {errors.terms && (
          <span className="field__error" role="alert">
            {errors.terms}
          </span>
        )}

        {formError && (
          <div className="notice notice--danger" role="alert">
            <Icon name="info" />
            <span>{formError}</span>
          </div>
        )}

        <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={isSubmitting}>
          {isSubmitting ? <span className="spinner" /> : <Icon name="userPlus" />}
          {isSubmitting ? 'در حال ساخت حساب…' : 'ثبت‌نام و شروع'}
        </button>
      </form>

      <p className="auth-card__foot">
        قبلاً ثبت‌نام کرده‌اید؟{' '}
        <Link to="/login" className="auth-link">
          وارد حساب خود شوید
        </Link>
      </p>
    </AuthLayout>
  )
}

export default RegisterPage
