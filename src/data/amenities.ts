import type { IconName } from '../components/Icon'

export type AmenityKey =
  | 'wifi'
  | 'parking'
  | 'pool'
  | 'ac'
  | 'kitchen'
  | 'tv'
  | 'bath'
  | 'bbq'
  | 'breakfast'
  | 'pet'
  | 'view'
  | 'garden'

export type Amenity = {
  key: AmenityKey
  label: string
  icon: IconName
}

export const AMENITIES: Record<AmenityKey, Amenity> = {
  wifi: { key: 'wifi', label: 'اینترنت پرسرعت', icon: 'wifi' },
  parking: { key: 'parking', label: 'پارکینگ اختصاصی', icon: 'car' },
  pool: { key: 'pool', label: 'استخر', icon: 'waves' },
  ac: { key: 'ac', label: 'تهویه مطبوع', icon: 'snowflake' },
  kitchen: { key: 'kitchen', label: 'آشپزخانه مجهز', icon: 'utensils' },
  tv: { key: 'tv', label: 'تلویزیون هوشمند', icon: 'tv' },
  bath: { key: 'bath', label: 'حمام اختصاصی', icon: 'bath' },
  bbq: { key: 'bbq', label: 'باربیکیو', icon: 'flame' },
  breakfast: { key: 'breakfast', label: 'صبحانه رایگان', icon: 'coffee' },
  pet: { key: 'pet', label: 'ورود حیوان خانگی', icon: 'paw' },
  view: { key: 'view', label: 'چشم‌انداز طبیعت', icon: 'mountain' },
  garden: { key: 'garden', label: 'حیاط و فضای سبز', icon: 'leaf' },
}

export const AMENITY_KEYS = Object.keys(AMENITIES) as AmenityKey[]
