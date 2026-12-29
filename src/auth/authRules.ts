export type PasswordStrength = {
  score: 0 | 1 | 2 | 3 | 4
  label: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MOBILE_PATTERN = /^09\d{9}$/
const MIN_NAME_LENGTH = 3
const MIN_PASSWORD_LENGTH = 8

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹'
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩'
const STRENGTH_LABELS = ['', 'ضعیف', 'متوسط', 'خوب', 'بسیار قوی']

/** Converts Persian/Arabic numerals into ASCII digits so inputs can be validated. */
export function toLatinDigits(value: string): string {
  let result = ''
  for (const character of value) {
    const persianIndex = PERSIAN_DIGITS.indexOf(character)
    const arabicIndex = ARABIC_DIGITS.indexOf(character)
    if (persianIndex >= 0) result += String(persianIndex)
    else if (arabicIndex >= 0) result += String(arabicIndex)
    else result += character
  }
  return result
}

export function normalizeMobile(mobile: string): string {
  return toLatinDigits(mobile).replace(/[\s-]/g, '')
}

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim())
}

export function isValidMobile(mobile: string): boolean {
  return MOBILE_PATTERN.test(normalizeMobile(mobile))
}

export function isValidName(name: string): boolean {
  return name.trim().length >= MIN_NAME_LENGTH
}

export function isValidPassword(password: string): boolean {
  return password.length >= MIN_PASSWORD_LENGTH
}

export function evaluatePassword(password: string): PasswordStrength {
  if (!password) return { score: 0, label: '' }

  let points = 0
  if (password.length >= MIN_PASSWORD_LENGTH) points += 1
  if (password.length >= 12) points += 1
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) points += 1
  if (/\d/.test(password)) points += 1
  if (/[^\w\s]/.test(password)) points += 1

  const score = Math.min(4, points) as PasswordStrength['score']
  return { score, label: STRENGTH_LABELS[score] }
}
