import { useMemo, useState } from 'react'
import type { Stay } from '../data/stays'
import { formatNumber, formatToman, toFaDigits } from '../utils/format'
import Icon from './Icon'

export type BookingCardProps = {
  stay: Stay
}

function isoDate(offsetDays: number): string {
  const date = new Date()
  date.setDate(date.getDate() + offsetDays)
  return date.toISOString().slice(0, 10)
}

function countNights(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn).getTime()
  const end = new Date(checkOut).getTime()
  if (!Number.isFinite(start) || !Number.isFinite(end)) return 1
  return Math.max(1, Math.round((end - start) / 86_400_000))
}

export function BookingCard({ stay }: BookingCardProps) {
  const [checkIn, setCheckIn] = useState(isoDate(1))
  const [checkOut, setCheckOut] = useState(isoDate(3))
  const [guests, setGuests] = useState(Math.min(2, stay.guests))
  const [isRequested, setRequested] = useState(false)

  const nights = useMemo(() => countNights(checkIn, checkOut), [checkIn, checkOut])
  const total = nights * stay.pricePerNight

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setRequested(true)
  }

  return (
    <form className="booking-card panel panel-pad" onSubmit={handleSubmit}>
      <div className="booking-card__price">
        <div className="price">
          {stay.oldPrice && <span className="price__old">{formatNumber(stay.oldPrice)}</span>}
          <span className="booking-card__amount">{formatNumber(stay.pricePerNight)}</span>
          <small>تومان / شب</small>
        </div>
        <span className="badge badge--success">
          <Icon name="shieldCheck" />
          رزرو مطمئن
        </span>
      </div>

      <div className="booking-card__grid">
        <div className="field">
          <label className="field__label" htmlFor="booking-checkin">
            تاریخ ورود
          </label>
          <input
            id="booking-checkin"
            className="input"
            type="date"
            value={checkIn}
            min={isoDate(0)}
            onChange={(event) => setCheckIn(event.target.value)}
          />
        </div>
        <div className="field">
          <label className="field__label" htmlFor="booking-checkout">
            تاریخ خروج
          </label>
          <input
            id="booking-checkout"
            className="input"
            type="date"
            value={checkOut}
            min={checkIn}
            onChange={(event) => setCheckOut(event.target.value)}
          />
        </div>
      </div>

      <div className="field">
        <span className="field__label">تعداد مهمان</span>
        <div className="row-between">
          <span className="text-muted text-sm">
            ظرفیت این اقامتگاه {toFaDigits(stay.guests)} نفر است
          </span>
          <div className="stepper">
            <button
              type="button"
              className="stepper__btn"
              aria-label="کاهش تعداد مهمان"
              onClick={() => setGuests((count) => Math.max(1, count - 1))}
              disabled={guests <= 1}
            >
              <Icon name="minus" />
            </button>
            <span className="stepper__value num">{toFaDigits(guests)}</span>
            <button
              type="button"
              className="stepper__btn"
              aria-label="افزایش تعداد مهمان"
              onClick={() => setGuests((count) => Math.min(stay.guests, count + 1))}
              disabled={guests >= stay.guests}
            >
              <Icon name="plus" />
            </button>
          </div>
        </div>
      </div>

      <div className="booking-card__summary">
        <div className="row-between">
          <span>
            {formatNumber(stay.pricePerNight)} تومان × {toFaDigits(nights)} شب
          </span>
          <span className="num">{formatNumber(total)} تومان</span>
        </div>
        <div className="row-between">
          <span>هزینه خدمات</span>
          <span className="num">{formatNumber(0)} تومان</span>
        </div>
        <div className="divider" />
        <div className="row-between booking-card__total">
          <strong>مبلغ قابل پرداخت</strong>
          <strong className="num">{formatToman(total)}</strong>
        </div>
      </div>

      <button type="submit" className="btn btn--accent btn--block btn--lg">
        <Icon name="calendar" />
        درخواست رزرو
      </button>

      {isRequested && (
        <div className="notice notice--success" role="status">
          <Icon name="check" />
          <span>
            درخواست شما ثبت شد. این یک نسخه نمایشی است و پرداختی انجام نمی‌شود.
          </span>
        </div>
      )}

      <p className="booking-card__note text-xs text-muted">
        <Icon name="info" />
        تا ۷۲ ساعت قبل از ورود می‌توانید رزرو را بدون جریمه لغو کنید.
      </p>
    </form>
  )
}

export default BookingCard
