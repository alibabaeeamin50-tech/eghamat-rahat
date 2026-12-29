import type { AmenityKey } from '../data/amenities'
import type { Stay } from '../data/stays'
import type { StayType } from '../data/stayTypes'

export type SortKey = 'rating' | 'priceAsc' | 'priceDesc' | 'reviews'

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'rating', label: 'بیشترین امتیاز' },
  { key: 'priceAsc', label: 'ارزان‌ترین' },
  { key: 'priceDesc', label: 'گران‌ترین' },
  { key: 'reviews', label: 'محبوب‌ترین' },
]

export type StayFilters = {
  query: string
  type: StayType | 'all'
  city: string
  maxPrice: number
  minRating: number
  guests: number
  amenities: AmenityKey[]
  sort: SortKey
}

export const PRICE_CEILING = 6_000_000

export function createDefaultFilters(): StayFilters {
  return {
    query: '',
    type: 'all',
    city: '',
    maxPrice: PRICE_CEILING,
    minRating: 0,
    guests: 0,
    amenities: [],
    sort: 'rating',
  }
}

function matchesQuery(stay: Stay, query: string): boolean {
  if (!query.trim()) return true
  const needle = query.trim().toLowerCase()
  return (
    stay.title.toLowerCase().includes(needle) ||
    stay.city.toLowerCase().includes(needle) ||
    stay.province.toLowerCase().includes(needle)
  )
}

export function filterStays(stays: Stay[], filters: StayFilters): Stay[] {
  const filtered = stays.filter((stay) => {
    if (!matchesQuery(stay, filters.query)) return false
    if (filters.type !== 'all' && stay.type !== filters.type) return false
    if (filters.city && stay.city !== filters.city) return false
    if (stay.pricePerNight > filters.maxPrice) return false
    if (stay.rating < filters.minRating) return false
    if (filters.guests > 0 && stay.guests < filters.guests) return false
    for (const amenity of filters.amenities) {
      if (!stay.amenities.includes(amenity)) return false
    }
    return true
  })

  const sorted = [...filtered]
  switch (filters.sort) {
    case 'priceAsc':
      sorted.sort((a, b) => a.pricePerNight - b.pricePerNight)
      break
    case 'priceDesc':
      sorted.sort((a, b) => b.pricePerNight - a.pricePerNight)
      break
    case 'reviews':
      sorted.sort((a, b) => b.reviews - a.reviews)
      break
    default:
      sorted.sort((a, b) => b.rating - a.rating)
  }
  return sorted
}
