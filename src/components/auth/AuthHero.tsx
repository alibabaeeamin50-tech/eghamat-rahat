import { unsplash } from '../../data/stayTypes'
import Icon from '../Icon'
import SmartImage from '../SmartImage'

const HERO_IMAGE = unsplash('1566073771259-6a8506099945', 1400)

const BENEFITS = [
  { icon: 'shieldCheck' as const, text: 'رزرو آنلاین با تأیید فوری و پرداخت امن' },
  { icon: 'headset' as const, text: 'پشتیبانی ۲۴ ساعته، در تمام ساعات سفر' },
  { icon: 'sparkles' as const, text: 'لغو رایگان تا ۴۸ ساعت قبل از ورود' },
]

const STATS = [
  { value: '۶۴۰+', label: 'اقامتگاه فعال' },
  { value: '۱۲٬۰۰۰', label: 'مهمان راضی' },
  { value: '۴.۹', label: 'میانگین امتیاز' },
]

/** Marketing side of the auth screen: image, value props and social proof. */
export function AuthHero() {
  return (
    <aside className="auth-hero" aria-hidden="false">
      <div className="auth-hero__bg">
        <SmartImage src={HERO_IMAGE} alt="نمایی از یک اقامتگاه لوکس" loading="eager" />
      </div>
      <div className="auth-hero__overlay" />

      <div className="auth-hero__top">
        <span className="auth-hero__badge">
          <Icon name="sparkles" />
          اقامت راحت
        </span>

        <h2>
          سفرت را راحت شروع کن،
          <br />
          ما بقیه‌اش را ترتیب می‌دهیم
        </h2>

        <p>
          از ویلاهای ساحلی و هتل‌های شهری تا اقامتگاه‌های بوم‌گردی؛ با تضمین بهترین قیمت،
          عکس‌های واقعی و میزبان‌های تأییدشده.
        </p>

        <ul className="auth-hero__list">
          {BENEFITS.map((benefit) => (
            <li key={benefit.text} className="auth-hero__item">
              <span className="auth-hero__item-icon">
                <Icon name={benefit.icon} />
              </span>
              {benefit.text}
            </li>
          ))}
        </ul>
      </div>

      <dl className="auth-hero__stats">
        {STATS.map((stat) => (
          <div key={stat.label} className="auth-hero__stat">
            <dt>{stat.value}</dt>
            <dd>{stat.label}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}

export default AuthHero
