import { useState } from 'react'
import type { FormEvent } from 'react'
import { getStayCities } from '../data/stays'
import { navigate } from '../router'
import { toFaDigits } from '../utils/format'
import Icon from './Icon'

function todayISO(offsetDays = 0): string {
  const date = new Date()
  date.setDate(date.getDate() + offsetDays)
  return date.toISOString().slice(0, 10)
}

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export function SearchBar() {
  const [city, setCity] = useState('')
  const [checkIn, setCheckIn] = useState(todayISO(1))
  const [checkOut, setCheckOut] = useState(todayISO(3))
  const [guests, setGuests] = useState(2)
  const cities = getStayCities()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (city) params.set('city', city)
    if (guests > 1) params.set('guests', String(guests))
    const query = params.toString()
    navigate(query ? `/stays?${query}` : '/stays')
  }

  return (
    <form className="searchbar" onSubmit={handleSubmit} role="search" aria-label="جست‌وجوی اقامتگاه">
      <div className="searchbar__field">
        <label htmlFor="sb-city">مقصد</label>
        <div className="searchbar__control">
          <Icon name="mapPin" />
          <select id="sb-city" value={city} onChange={(event) => setCity(event.target.value)}>
            <option value="">همه شهرها</option>
            {cities.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="searchbar__field">
        <label htmlFor="sb-checkin">تاریخ ورود</label>
        <div className="searchbar__control">
          <Icon name="calendar" />
          <input
            id="sb-checkin"
            type="date"
            value={checkIn}
            min={todayISO()}
            onChange={(event) => setCheckIn(event.target.value)}
          />
        </div>
      </div>

      <div className="searchbar__field">
        <label htmlFor="sb-checkout">تاریخ خروج</label>
        <div className="searchbar__control">
          <Icon name="calendar" />
          <input
            id="sb-checkout"
            type="date"
            value={checkOut}
            min={checkIn}
            onChange={(event) => setCheckOut(event.target.value)}
          />
        </div>
      </div>

      <div className="searchbar__field">
        <label htmlFor="sb-guests">مسافران</label>
        <div className="searchbar__control">
          <Icon name="users" />
          <select
            id="sb-guests"
            value={guests}
            onChange={(event) => setGuests(Number(event.target.value))}
          >
            {GUEST_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {toFaDigits(count)} نفر
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn--accent searchbar__submit">
        <Icon name="search" />
        جست‌وجو
      </button>
    </form>
  )
}

export default SearchBar
