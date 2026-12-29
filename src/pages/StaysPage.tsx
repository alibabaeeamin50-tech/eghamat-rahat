import { useEffect, useMemo, useState } from 'react'
import Icon from '../components/Icon'
import StayCard from '../components/StayCard'
import StayFiltersPanel from '../components/StayFiltersPanel'
import { STAYS, getStayCities } from '../data/stays'
import { STAY_TYPES, type StayType } from '../data/stayTypes'
import type { HashLocation } from '../router'
import { Link } from '../router'
import { toFaDigits } from '../utils/format'
import {
  SORT_OPTIONS,
  createDefaultFilters,
  filterStays,
  type SortKey,
  type StayFilters,
} from '../utils/stayFilters'

export type StaysPageProps = {
  location: HashLocation
}

function isStayType(value: string): value is StayType {
  return value in STAY_TYPES
}

function filtersFromQuery(query: URLSearchParams): StayFilters {
  const base = createDefaultFilters()
  const typeParam = query.get('type') ?? ''
  const guestsParam = Number(query.get('guests') ?? 0)
  return {
    ...base,
    type: isStayType(typeParam) ? typeParam : 'all',
    city: query.get('city') ?? '',
    guests: Number.isFinite(guestsParam) && guestsParam > 0 ? guestsParam : 0,
  }
}

export function StaysPage({ location }: StaysPageProps) {
  const [filters, setFilters] = useState<StayFilters>(() => filtersFromQuery(location.query))
  const [isFiltersOpen, setFiltersOpen] = useState(false)

  useEffect(() => {
    setFilters(filtersFromQuery(location.query))
  }, [location.query])

  const cities = useMemo(() => getStayCities(), [])
  const results = useMemo(() => filterStays(STAYS, filters), [filters])

  function patchFilters(patch: Partial<StayFilters>) {
    setFilters((current) => ({ ...current, ...patch }))
  }

  function resetFilters() {
    setFilters(createDefaultFilters())
  }

  const activeTypeLabel = filters.type === 'all' ? 'همه اقامتگاه\u200cها' : STAY_TYPES[filters.type].label

  return (
    <>
      <header className="page-head">
        <div className="container">
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link to="/">خانه</Link>
            <Icon name="chevronLeft" />
            <span className="crumbs__current">اقامتگاه\u200cها</span>
          </nav>
          <h1>{activeTypeLabel}
            {filters.city ? ` در ${filters.city}` : ''}
          </h1>
          <p className="lead">
            {toFaDigits(results.length)} اقامتگاه مطابق فیلترهای شما پیدا شد. با تغییر فیلترها، نتایج
            بلافاصله به‌روزرسانی می\u200cشود.
          </p>
        </div>
      </header>

      <section className="section section-tight">
        <div className={`container stays-layout${isFiltersOpen ? ' is-filters-open' : ''}`}>
          <StayFiltersPanel
            filters={filters}
            cities={cities}
            onChange={patchFilters}
            onReset={resetFilters}
          />

          <div className="stays-main">
            <div className="stays-toolbar">
              <button
                type="button"
                className="btn btn--outline btn--sm filters-toggle"
                onClick={() => setFiltersOpen((open) => !open)}
                aria-expanded={isFiltersOpen}
              >
                <Icon name="filter" />
                فیلترها
              </button>
              <span className="stays-toolbar__count">
                <strong className="num">{toFaDigits(results.length)}</strong> نتیجه
              </span>
              <div className="stays-toolbar__sort">
                <label htmlFor="sort-select">مرتب‌سازی</label>
                <select
                  id="sort-select"
                  className="select"
                  value={filters.sort}
                  onChange={(event) => patchFilters({ sort: event.target.value as SortKey })}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.key} value={option.key}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {results.length > 0 ? (
              <div className="stays-grid stays-grid--results">
                {results.map((stay) => (
                  <StayCard key={stay.id} stay={stay} />
                ))}
              </div>
            ) : (
              <div className="empty">
                <span className="empty__icon">
                  <Icon name="search" />
                </span>
                <h3>اقامتگاهی با این فیلترها پیدا نشد</h3>
                <p>
                  بازه قیمت یا امکانات انتخاب‌شده را تغییر دهید تا نتایج بیشتری ببینید.
                </p>
                <button type="button" className="btn btn--primary" onClick={resetFilters}>
                  پاک کردن فیلترها
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export default StaysPage
