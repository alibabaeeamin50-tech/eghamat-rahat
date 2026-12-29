import { unsplash } from './stayTypes'

export type CityCard = {
  id: string
  name: string
  province: string
  image: string
  stayCount: number
  tagline: string
}

export const CITY_CARDS: CityCard[] = [
  {
    id: 'kish',
    name: 'کیش',
    province: 'هرمزگان',
    image: unsplash('1566073771259-6a8506099945', 700),
    stayCount: 148,
    tagline: 'ساحل مرجانی و ویلای لوکس',
  },
  {
    id: 'ramsar',
    name: 'رامسر',
    province: 'مازندران',
    image: unsplash('1564501049412-61c2a3083791', 700),
    stayCount: 212,
    tagline: 'جنگل و دریا در یک قاب',
  },
  {
    id: 'kelardasht',
    name: 'کلاردشت',
    province: 'مازندران',
    image: unsplash('1502672260266-1c1ef2d93688', 700),
    stayCount: 96,
    tagline: 'ویلاهای رو به دماوند',
  },
  {
    id: 'isfahan',
    name: 'اصفهان',
    province: 'اصفهان',
    image: unsplash('1613490493576-7fde63acd811', 700),
    stayCount: 174,
    tagline: 'خانه‌های سنتی و سوئیت',
  },
  {
    id: 'yazd',
    name: 'یزد',
    province: 'یزد',
    image: unsplash('1596394516093-501ba68a0ba6', 700),
    stayCount: 63,
    tagline: 'اقامتگاه‌های بوم‌گردی',
  },
  {
    id: 'mashhad',
    name: 'مشهد',
    province: 'خراسان رضوی',
    image: unsplash('1590490360182-c33d57733427', 700),
    stayCount: 305,
    tagline: 'هتل‌های نزدیک حرم',
  },
]
