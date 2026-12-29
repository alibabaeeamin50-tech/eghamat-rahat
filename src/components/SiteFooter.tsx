import { Link } from '../router'
import Icon from './Icon'

const QUICK_LINKS = [
  { to: '/', label: 'صفحه اصلی', icon: 'home' as const },
  { to: '/stays', label: 'همه اقامتگاه‌ها', icon: 'search' as const },
  { to: '/about', label: 'درباره اقامت راحت', icon: 'info' as const },
  { to: '/contact', label: 'تماس با ما', icon: 'phone' as const },
]

const SERVICES = [
  { label: 'رزرو ویلا و هتل', to: '/stays' },
  { label: 'اقامتگاه بوم‌گردی', to: '/stays?type=ecolodge' },
  { label: 'میزبانی از مهمان', to: '/contact' },
  { label: 'پرسش‌های پرتکرار', to: '/contact' },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <span className="brand">
              <span className="brand__mark">
                <Icon name="home" />
              </span>
              <span className="brand__text">
                <span className="brand__name">اقامت راحت</span>
                <span className="brand__tag">سفر، راحت و بی‌دغدغه</span>
              </span>
            </span>
            <p className="footer__about">
              اقامت راحت پلی است میان میزبان‌های معتبر و مسافرانی که به دنبال اقامتی امن، تمیز و با قیمت
              منصفانه در گوشه‌گوشه ایران هستند.
            </p>
            <div className="footer__socials">
              <a className="footer__social" href="https://instagram.com" aria-label="اینستاگرام" target="_blank" rel="noreferrer">
                <Icon name="instagram" />
              </a>
              <a className="footer__social" href="https://t.me" aria-label="تلگرام" target="_blank" rel="noreferrer">
                <Icon name="telegram" />
              </a>
              <a className="footer__social" href="https://example.com" aria-label="وب‌سایت" target="_blank" rel="noreferrer">
                <Icon name="globe" />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4>دسترسی سریع</h4>
            <ul>
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>
                    <Icon name={link.icon} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>خدمات</h4>
            <ul>
              {SERVICES.map((service) => (
                <li key={service.label}>
                  <Link to={service.to}>
                    <Icon name="chevronLeft" />
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>تماس با ما</h4>
            <ul>
              <li className="footer__contact-item">
                <Icon name="mapPin" />
                <span>تهران، خیابان ولیعصر، برج اقامت، طبقه هفتم</span>
              </li>
              <li className="footer__contact-item">
                <Icon name="phone" />
                <span dir="ltr">۰۲۱-۹۱۰۰۰۰۰۰</span>
              </li>
              <li className="footer__contact-item">
                <Icon name="mail" />
                <span dir="ltr">hi@eghamat-rahat.ir</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© ۱۴۰۳ اقامت راحت. تمامی حقوق محفوظ است.</span>
          <div className="footer__badges">
            <span className="footer__badge">
              <Icon name="shieldCheck" />
              درگاه پرداخت امن
            </span>
            <span className="footer__badge">
              <Icon name="headset" />
              پشتیبانی ۲۴ ساعته
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
