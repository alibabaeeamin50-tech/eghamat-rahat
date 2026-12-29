import { useState } from 'react'
import Icon from '../Icon'

export type PasswordFieldProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  error?: string
  hint?: string
  autoComplete?: string
  isRequired?: boolean
}

/**
 * Password input with a visibility toggle. The toggle is a real button so it
 * stays reachable by keyboard and announces its state to screen readers.
 */
export function PasswordField({
  id,
  label,
  value,
  onChange,
  placeholder,
  error,
  hint,
  autoComplete,
  isRequired = false,
}: PasswordFieldProps) {
  const [isVisible, setVisible] = useState(false)
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
        {isRequired && (
          <span className="req" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="input-affix auth-password">
        <span className="input-affix__icon">
          <Icon name="lock" />
        </span>
        <input
          id={id}
          className="input"
          type={isVisible ? 'text' : 'password'}
          dir="ltr"
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
        />
        <button
          type="button"
          className="auth-eye"
          onClick={() => setVisible((current) => !current)}
          aria-label={isVisible ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'}
          aria-pressed={isVisible}
          tabIndex={0}
        >
          <Icon name={isVisible ? 'eyeOff' : 'eye'} />
        </button>
      </div>

      {error ? (
        <span className="field__error" id={`${id}-error`} role="alert">
          {error}
        </span>
      ) : (
        hint && (
          <span className="field__hint" id={`${id}-hint`}>
            {hint}
          </span>
        )
      )}
    </div>
  )
}

export default PasswordField
