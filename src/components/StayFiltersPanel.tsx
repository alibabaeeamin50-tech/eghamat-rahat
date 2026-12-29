import { AMENITIES, AMENITY_KEYS } from '../data/amenities'
import { STAY_TYPE_LIST } from '../data/stayTypes'
import { formatNumber, toFaDigits } from '../utils/format'
import { PRICE_CEILING, type StayFilters } from '../utils/stayFilters'
import Icon from './Icon'

export type StayFiltersPanelProps = {
  filters: StayFilters
  cities: string[]
  onChange: (patch: Partial<StayFilters>) => void
  onReset: () => void
}

const RATING_OPTIONS = [0, 4, 4.5]
const GUEST_OPTIONS = [0, 2, 4, 6, 8]

function toggleAmenity(list: StayFilters['amenities'], key: StayFilters['amenities'][number]) {
  return list.includes(key) ? list.filter((item) => item !== key) : [...list, key]
}

export function StayFiltersPanel({ filters, cities, onChange, onReset }: StayFiltersPanelProps) {
  return (
    <aside className="filters" aria-label="فیلتر اقامتگاه‌ها">
      <div className="filters__head">
        <h2>
          <Icon name="filter" />
          فیلترها
        </h2>
        <button type="button" className="btn btn--ghost btn--sm" onClick={onReset}>
          پاک کردن
        </button>
      </div>

      <div className="filters__group">
        <label className="field__label" htmlFor="filter-query">
          جست‌وجو
        </label>
        <div className="input-affix">
          <span className="input-affix__icon">
            <Icon name="search" />
          </span>
          <input
            id="filter-query"
            className="input"
            type="search"
            placeholder="نام اقامتگاه یا شهر"
            value={filters.query}
            onChange={(event) => onChange({ query: event.target.value })}
          />
        </div>
      </div>

      <div className="filters__group">
        <span className="field__label">نوع اقامتگاه</span>
        <div className="filters__chips">
          <button
            type="button"
            className={`chip${filters.type === 'all' ? ' is-active' : ''}`}
            onClick={() => onChange({ type: 'all' })}
          >
            همه
          </button>
          {STAY_TYPE_LIST.map((type) => (
            <button
              key={type.key}
              type="button"
              className={`chip${filters.type === type.key ? ' is-active' : ''}`}
              onClick={() => onChange({ type: type.key })}
            >
              <Icon name={type.icon} />
              {type.label}
            </button>
          ))}
        </div>
      </div>

      <div className="filters__group">
        <label className="field__label" htmlFor="filter-city">
          شهر
        </label>
        <select
          id="filter-city"
          className="select"
          value={filters.city}
          onChange={(event) => onChange({ city: event.target.value })}
        >
          <option value="">همه شهرها</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__group">
        <label className="field__label" htmlFor="filter-guests">
          تعداد مهمان
        </label>
        <select
          id="filter-guests"
          className="select"
          value={filters.guests}
          onChange={(event) => onChange({ guests: Number(event.target.value) })}
        >
          {GUEST_OPTIONS.map((count) => (
            <option key={count} value={count}>
              {count === 0 ? 'مهم نیست' : `${toFaDigits(count)} نفر و بیشتر`}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__group">
        <div className="row-between">
          <label className="field__label" htmlFor="filter-price">
            حداکثر قیمت شبانه
          </label>
          <span className="filters__value num">{formatNumber(filters.maxPrice)} تومان</span>
        </div>
        <input
          id="filter-price"
          className="range"
          type="range"
          min={1_000_000}
          max={PRICE_CEILING}
          step={100_000}
          value={filters.maxPrice}
          onChange={(event) => onChange({ maxPrice: Number(event.target.value) })}
        />
        <div className="filters__range-labels">
          <span>{formatNumber(1_000_000)}</span>
          <span>{formatNumber(PRICE_CEILING)}</span>
        </div>
      </div>

      <div className="filters__group">
        <label className="field__label" htmlFor="filter-rating">
          حداقل امتیاز
        </label>
        <select
          id="filter-rating"
          className="select"
          value={filters.minRating}
          onChange={(event) => onChange({ minRating: Number(event.target.value) })}
        >
          {RATING_OPTIONS.map((rating) => (
            <option key={rating} value={rating}>
              {rating === 0 ? 'همه' : `${toFaDigits(rating)} و بالاتر`}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__group">
        <span className="field__label">امکانات</span>
        <div className="filters__amenities">
          {AMENITY_KEYS.map((key) => {
            const amenity = AMENITIES[key]
            const isChecked = filters.amenities.includes(key)
            return (
              <label key={key} className="check">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onChange({ amenities: toggleAmenity(filters.amenities, key) })}
                />
                <span className="check__box">
                  <Icon name="check" />
                </span>
                <span className="filters__amenity-label">
                  <Icon name={amenity.icon} />
                  {amenity.label}
                </span>
              </label>
            )
          })}
        </div>
      </div>
    </aside>
  )
}

export default StayFiltersPanel
