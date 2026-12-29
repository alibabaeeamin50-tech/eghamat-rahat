const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const

/** Replaces every ASCII digit with its Persian counterpart. */
export function toFaDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)])
}

/** 2500000 → «۲٬۵۰۰٬۰۰۰» */
export function formatNumber(value: number): string {
  const grouped = Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '٬')
  return toFaDigits(grouped)
}

/** 2500000 → «۲٬۵۰۰٬۰۰۰ تومان» */
export function formatToman(value: number): string {
  return `${formatNumber(value)} تومان`
}

/** 4.8 → «۴٫۸» */
export function formatRating(value: number): string {
  return toFaDigits(value.toFixed(1)).replace('.', '٫')
}

/** Percentage helper: 15 → «۱۵٪» */
export function formatPercent(value: number): string {
  return `${toFaDigits(Math.round(value))}٪`
}
