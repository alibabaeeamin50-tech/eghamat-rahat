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

const LOCAL_IMAGES_BASE = '/images'

/**
 * Photo helper. Returns the locally bundled copy of an Unsplash photo
 * (downloaded by scripts/download-images.ps1) so the site loads with no
 * dependency on the external CDN. `width` is ignored and kept for call-site
 * compatibility.
 */
export function unsplash(photoId: string, width: number): string {
  void width
  return `${LOCAL_IMAGES_BASE}/photo-${photoId}.jpg`
}
