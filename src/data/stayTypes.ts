import type { IconName } from '../components/Icon'

export type StayType = 'villa' | 'apartment' | 'hotel' | 'suite' | 'ecolodge'

export type StayTypeMeta = {
  key: StayType
  label: string
  icon: IconName
}

export const STAY_TYPES: Record<StayType, StayTypeMeta> = {
  villa: { key: 'villa', label: 'ویلا', icon: 'home' },
  apartment: { key: 'apartment', label: 'آپارتمان', icon: 'building' },
  hotel: { key: 'hotel', label: 'هتل', icon: 'bed' },
  suite: { key: 'suite', label: 'سوئیت', icon: 'sofa' },
  ecolodge: { key: 'ecolodge', label: 'اقامتگاه بوم‌گردی', icon: 'leaf' },
}

export const STAY_TYPE_LIST = Object.values(STAY_TYPES)

/**
 * Photo helper. Returns the locally bundled copy of an Unsplash photo
 * (downloaded by scripts/download-images.ps1) so the site loads with no
 * dependency on the external CDN. `width` is ignored and kept for call-site
 * compatibility.
 *
 * Uses import.meta.env.BASE_URL so the path works both locally (/) and when
 * deployed under a sub-path like /eghamat-rahat/.
 */
export function unsplash(photoId: string, width: number): string {
  void width
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return `${base}/images/photo-${photoId}.jpg`
}
