import type { AmenityKey } from './amenities'
import { unsplash, type StayType } from './stayTypes'

export type StayHost = {
  name: string
  joinedYear: number
  responseRate: number
}

export type Stay = {
  id: string
  title: string
  type: StayType
  city: string
  province: string
  pricePerNight: number
  oldPrice?: number
  rating: number
  reviews: number
  guests: number
  bedrooms: number
  beds: number
  baths: number
  area: number
  images: string[]
  amenities: AmenityKey[]
  description: string
  highlights: string[]
  host: StayHost
  badge?: string
}

const IMG = 1200

export const STAYS: Stay[] = [
  {
    id: 'kish-palm-villa',
    title: 'ویلای ساحلی نخل کیش',
    type: 'villa',
    city: 'کیش',
    province: 'هرمزگان',
    pricePerNight: 4_850_000,
    oldPrice: 5_600_000,
    rating: 4.9,
    reviews: 214,
    guests: 8,
    bedrooms: 3,
    beds: 5,
    baths: 2,
    area: 220,
    images: [
      unsplash('1566073771259-6a8506099945', IMG),
      unsplash('1520250497591-112f2f40a3f4', IMG),
      unsplash('1571896349842-33c89424de2d', IMG),
    ],
    amenities: ['wifi', 'parking', 'pool', 'ac', 'kitchen', 'tv', 'bath', 'bbq', 'view'],
    description:
      'ویلایی دو طبقه با استخر روباز و دسترسی چند دقیقه‌ای به ساحل مرجانی کیش. حیاط خصوصی، باربیکیو و چشم‌انداز غروب در تراس طبقه بالا.',
    highlights: ['۳ دقیقه تا ساحل مرجانی', 'استخر روباز آب گرم', 'پذیرایی و تحویل ۲۴ ساعته'],
    host: { name: 'خانواده موسوی', joinedYear: 2021, responseRate: 98 },
    badge: 'انتخاب مسافران',
  },
  {
    id: 'mashhad-hotel-reza',
    title: 'هتل چهارستاره رضا',
    type: 'hotel',
    city: 'مشهد',
    province: 'خراسان رضوی',
    pricePerNight: 2_350_000,
    rating: 4.6,
    reviews: 892,
    guests: 4,
    bedrooms: 1,
    beds: 2,
    baths: 1,
    area: 42,
    images: [
      unsplash('1590490360182-c33d57733427', IMG),
      unsplash('1611892440504-42a792e24d32', IMG),
      unsplash('1631049307264-da0ec9d70304', IMG),
    ],
    amenities: ['wifi', 'parking', 'ac', 'tv', 'bath', 'breakfast', 'kitchen'],
    description:
      'اتاق دوتخته‌ی دنج با صبحانه بوفه و شاتل رایگان به حرم مطهر. دسترسی آسان به بازار رضا و خیابان امام رضا.',
    highlights: ['شاتل رایگان تا حرم', 'صبحانه بوفه رایگان', 'لابی و رستوران ۲۴ ساعته'],
    host: { name: 'گروه هتل‌داری رضا', joinedYear: 2019, responseRate: 100 },
    badge: 'رزرو فوری',
  },
  {
    id: 'ramsar-forest-villa',
    title: 'ویلای جنگلی دوبلکس رامسر',
    type: 'villa',
    city: 'رامسر',
    province: 'مازندران',
    pricePerNight: 3_400_000,
    rating: 4.8,
    reviews: 341,
    guests: 6,
    bedrooms: 2,
    beds: 4,
    baths: 2,
    area: 160,
    images: [
      unsplash('1564501049412-61c2a3083791', IMG),
      unsplash('1582719508461-905c673771fd', IMG),
      unsplash('1551882547-ff40c63fe5fa', IMG),
    ],
    amenities: ['wifi', 'parking', 'kitchen', 'tv', 'bath', 'bbq', 'garden', 'view'],
    description:
      'در دل باغ جنگلی رامسر با فاصله کوتاه از تله‌کابین؛ خانه‌ای آرام با ایوان چوبی و آتش‌بازی شب‌های مه‌آلود.',
    highlights: ['ایوان چوبی رو به جنگل', 'شومینه و هیتر', 'حیاط ۳۰۰ متری با آلاچیق'],
    host: { name: 'مهندس رحیمی', joinedYear: 2020, responseRate: 96 },
  },
  {
    id: 'kelardasht-lake-villa',
    title: 'ویلای مدرن دریاچه کلاردشت',
    type: 'villa',
    city: 'کلاردشت',
    province: 'مازندران',
    pricePerNight: 5_200_000,
    oldPrice: 6_000_000,
    rating: 5,
    reviews: 126,
    guests: 10,
    bedrooms: 4,
    beds: 6,
    baths: 3,
    area: 320,
    images: [
      unsplash('1502672260266-1c1ef2d93688', IMG),
      unsplash('1445019980597-93fa8acb246c', IMG),
      unsplash('1600585154340-be6161a56a0c', IMG),
    ],
    amenities: ['wifi', 'parking', 'pool', 'ac', 'kitchen', 'tv', 'bath', 'bbq', 'view', 'garden'],
    description:
      'ویلایی شیشه‌ای رو به رشته‌کوه البرز با استخر بی‌نهایت. مناسب دورهمی‌های خانوادگی و سفرهای گروهی.',
    highlights: ['استخر بی‌نهایت', 'آتلیه و فضای بازی', 'منظره کامل دماوند'],
    host: { name: 'خانم کاشانی', joinedYear: 2022, responseRate: 99 },
    badge: '۲۰٪ تخفیف',
  },
  {
    id: 'tehran-central-apartment',
    title: 'آپارتمان تمیز ولیعصر',
    type: 'apartment',
    city: 'تهران',
    province: 'تهران',
    pricePerNight: 1_850_000,
    rating: 4.5,
    reviews: 467,
    guests: 4,
    bedrooms: 2,
    beds: 3,
    baths: 1,
    area: 95,
    images: [
      unsplash('1600566753086-00f18fb6b3ea', IMG),
      unsplash('1618221195710-dd6b41faaea6', IMG),
      unsplash('1600210492486-724fe5c67fb0', IMG),
    ],
    amenities: ['wifi', 'parking', 'ac', 'kitchen', 'tv', 'bath'],
    description:
      'آپارتمانی روشن و مرتب نزدیک پارک ملت و خط مترو. مناسب سفرکاری و اقامت‌های کوتاه‌مدت در قلب پایتخت.',
    highlights: ['نزدیک به مترو و پارک ملت', 'پارکینگ سرپوشیده', 'چک‌این آنلاین'],
    host: { name: 'آقای طاهری', joinedYear: 2023, responseRate: 94 },
  },
  {
    id: 'isfahan-naqsh-jahan-suite',
    title: 'سوئیت سنتی نقش جهان',
    type: 'suite',
    city: 'اصفهان',
    province: 'اصفهان',
    pricePerNight: 2_100_000,
    rating: 4.7,
    reviews: 389,
    guests: 4,
    bedrooms: 1,
    beds: 3,
    baths: 1,
    area: 78,
    images: [
      unsplash('1613490493576-7fde63acd811', IMG),
      unsplash('1568605114967-8130f3a36994', IMG),
      unsplash('1542314831-068cd1dbfeeb', IMG),
    ],
    amenities: ['wifi', 'ac', 'kitchen', 'tv', 'bath', 'garden'],
    description:
      'خانه‌ای قاجاری بازسازی‌شده با حیاط مرکزی و حوض فیروزه‌ای، پنج دقیقه پیاده تا میدان نقش جهان.',
    highlights: ['حیاط سنتی با حوض', 'صبحانه خانگی محلی', '۵ دقیقه پیاده تا نقش جهان'],
    host: { name: 'خانم سلطانی', joinedYear: 2021, responseRate: 97 },
  },
  {
    id: 'shiraz-hafeziye-apartment',
    title: 'آپارتمان باغ‌نشین حافظیه',
    type: 'apartment',
    city: 'شیراز',
    province: 'فارس',
    pricePerNight: 1_980_000,
    rating: 4.6,
    reviews: 256,
    guests: 5,
    bedrooms: 2,
    beds: 3,
    baths: 1,
    area: 110,
    images: [
      unsplash('1571003123894-1f0594d2b5d9', IMG),
      unsplash('1566665797739-1674de7a421a', IMG),
      unsplash('1512917774080-9991f1c4c750', IMG),
    ],
    amenities: ['wifi', 'parking', 'ac', 'kitchen', 'tv', 'bath', 'garden'],
    description:
      'آپارتمانی آرام با تراس رو به باغ، چند قدم تا آرامگاه حافظ. پارکینگ اختصاصی و قفل هوشمند.',
    highlights: ['تراس رو به باغ', 'قفل هوشمند و چک‌این سریع', 'دسترسی عالی به رستوران‌های سنتی'],
    host: { name: 'آقای کریمی', joinedYear: 2022, responseRate: 95 },
  },
  {
    id: 'yazd-khan-ecolodge',
    title: 'اقامتگاه بوم‌گردی خانه خان',
    type: 'ecolodge',
    city: 'یزد',
    province: 'یزد',
    pricePerNight: 1_450_000,
    rating: 4.8,
    reviews: 178,
    guests: 6,
    bedrooms: 2,
    beds: 4,
    baths: 1,
    area: 130,
    images: [
      unsplash('1596394516093-501ba68a0ba6', IMG),
      unsplash('1600596542815-ffad4c1539a9', IMG),
      unsplash('1560448204-e02f11c3d0e2', IMG),
    ],
    amenities: ['wifi', 'parking', 'ac', 'bath', 'breakfast', 'garden', 'view'],
    description:
      'خانه‌ای خشتی با حیاط و بادگیر سنتی یزد، در قلب بافت تاریخی. شب‌ها با چای و شیرینی یزدی از روی پشت‌بام ستاره ببینید.',
    highlights: ['بادگیر و حیاط سنتی', 'تور رایگان بافت تاریخی', 'شام و صبحانه محلی'],
    host: { name: 'خانواده اکرمی', joinedYear: 2018, responseRate: 100 },
    badge: 'انتخاب مسافران',
  },
  {
    id: 'anzali-sea-suite',
    title: 'سوئیت ساحلی بندر انزلی',
    type: 'suite',
    city: 'بندر انزلی',
    province: 'گیلان',
    pricePerNight: 2_650_000,
    oldPrice: 3_100_000,
    rating: 4.4,
    reviews: 203,
    guests: 4,
    bedrooms: 1,
    beds: 2,
    baths: 1,
    area: 62,
    images: [
      unsplash('1570129477492-45c003edd2be', IMG),
      unsplash('1493809842364-78817add7ffb', IMG),
      unsplash('1586023492125-27b2c045efd7', IMG),
    ],
    amenities: ['wifi', 'parking', 'ac', 'kitchen', 'tv', 'bath', 'view'],
    description:
      'سوئیتی با بالکن رو به تالاب و پنج دقیقه فاصله از ساحل. بهترین گزینه برای تماشای غروب و پیاده‌روی در بلوار ساحلی.',
    highlights: ['بالکن رو به تالاب', 'نزدیک به بلوار ساحلی', 'دسترسی سریع به بازار ماهی‌فروشان'],
    host: { name: 'خانم فرهادی', joinedYear: 2021, responseRate: 92 },
    badge: '۱۵٪ تخفیف',
  },
  {
    id: 'sarein-thermal-villa',
    title: 'ویلای آب‌گرم سرعین',
    type: 'villa',
    city: 'سرعین',
    province: 'اردبیل',
    pricePerNight: 3_900_000,
    rating: 4.9,
    reviews: 156,
    guests: 8,
    bedrooms: 3,
    beds: 5,
    baths: 2,
    area: 190,
    images: [
      unsplash('1618773928121-c32242e63f39', IMG),
      unsplash('1605559424843-9e4c228bf1c2', IMG),
      unsplash('1550355291-bbee04a92027', IMG),
    ],
    amenities: ['wifi', 'parking', 'pool', 'ac', 'kitchen', 'tv', 'bath', 'bbq', 'view'],
    description:
      'ویلایی گرم و راحت با استخر آب معدنی سرپوشیده در طبقه پایین و منظره سبلان از پنجره‌های اتاق‌های بالایی.',
    highlights: ['استخر آب معدنی سرپوشیده', 'چشم‌انداز کوه سبلان', '۱۹۰ متر زیربنا'],
    host: { name: 'آقای امیری', joinedYear: 2020, responseRate: 98 },
  },
  {
    id: 'lavasan-garden-villa',
    title: 'ویلای باغ‌ویو لواسان',
    type: 'villa',
    city: 'لواسان',
    province: 'تهران',
    pricePerNight: 4_200_000,
    rating: 4.7,
    reviews: 98,
    guests: 7,
    bedrooms: 3,
    beds: 4,
    baths: 2,
    area: 240,
    images: [
      unsplash('1600607687939-ce8a6c25118c', IMG),
      unsplash('1600566752355-35792bedcfea', IMG),
      unsplash('1600607687920-4e2a09cf159d', IMG),
    ],
    amenities: ['wifi', 'parking', 'pool', 'ac', 'kitchen', 'tv', 'bath', 'bbq', 'garden', 'view'],
    description:
      'ویلایی با باغ ۶۰۰ متری و استخر چهارفصل، یک ساعت دورتر از تهران. جای خوبی برای آخر هفته‌های آرام.',
    highlights: ['باغ ۶۰۰ متری', 'استخر چهارفصل', 'نزدیک به سد لتیان'],
    host: { name: 'آقای شریفی', joinedYear: 2022, responseRate: 93 },
  },
  {
    id: 'kish-marina-apartment',
    title: 'آپارتمان مارینا کیش',
    type: 'apartment',
    city: 'کیش',
    province: 'هرمزگان',
    pricePerNight: 2_950_000,
    rating: 4.5,
    reviews: 174,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 1,
    area: 88,
    images: [
      unsplash('1582719508461-905c673771fd', IMG),
      unsplash('1566073771259-6a8506099945', IMG),
    ],
    amenities: ['wifi', 'parking', 'ac', 'kitchen', 'tv', 'bath', 'view'],
    description:
      'آپارتمانی مدرن در برج مارینا با لابی و پارکینگ؛ چند قدم تا بازار مرجان و کشتی‌های تفریحی.',
    highlights: ['لابی و نگهبانی ۲۴ ساعته', 'نزدیک به بازار مرجان', 'تراس رو به اسکله'],
    host: { name: 'خانم بهرامی', joinedYear: 2023, responseRate: 91 },
  },
  {
    id: 'tabriz-eco-house',
    title: 'خانه بوم‌گردی تبریز',
    type: 'ecolodge',
    city: 'تبریز',
    province: 'آذربایجان شرقی',
    pricePerNight: 1_650_000,
    rating: 4.6,
    reviews: 145,
    guests: 5,
    bedrooms: 2,
    beds: 3,
    baths: 1,
    area: 115,
    images: [
      unsplash('1600585154340-be6161a56a0c', IMG),
      unsplash('1613490493576-7fde63acd811', IMG),
    ],
    amenities: ['wifi', 'ac', 'bath', 'breakfast', 'garden', 'kitchen'],
    description:
      'خانه‌ای با معماری آجری و حیاط کوچک در محله‌ی قدیمی تبریز، نزدیک بازار تاریخی و مقبرةالشعرا.',
    highlights: ['معماری اصیل آذربایجانی', 'صبحانه محلی', 'نزدیک به بازار تاریخی تبریز'],
    host: { name: 'خانواده رستگار', joinedYear: 2019, responseRate: 96 },
  },
]

export function getStayById(id: string): Stay | undefined {
  return STAYS.find((stay) => stay.id === id)
}

export function getFeaturedStays(limit = 6): Stay[] {
  return [...STAYS].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, limit)
}

export function getStayCities(): string[] {
  const unique = new Set(STAYS.map((stay) => stay.city))
  return [...unique]
}

export function getCitiesByProvince(province: string): Stay[] {
  return STAYS.filter((stay) => stay.province === province)
}
