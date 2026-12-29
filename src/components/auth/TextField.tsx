import Icon from '../Icon'
import type { IconName } from '../Icon'

export type TextFieldProps = {
  id: string
  label: string
  icon: IconName
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'email' | 'tel'
  placeholder?: string
  error?: string
  hint?: string
  autoComplete?: string
  inputMode?: 'text' | 'email' | 'tel'
  dir?: 'ltr' | 'rtl'
  isRequired?: boolean
}

/**
 * Labelled text input with an inline icon, inline validation message
 * and support for right-to-left or latin (email / phone) content.
 */
export function TextField({
  id,
  label,
  icon,
  value,
  onChange,
  type = 'text',
  placeholder,
  error,
  hint,
  autoComplete,
  inputMode,
  dir,
  isRequired = false,
}: TextFieldProps) {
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

      <div className="input-affix">
        <span className="input-affix__icon">
          <Icon name={icon} />
        </span>
        <input
          id={id}
          className="input"
          type={type}
          dir={dir}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
        />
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

export default TextField
