import Icon from '../components/Icon'
import SmartImage from '../components/SmartImage'
import { FEATURES } from '../data/content'
import { unsplash } from '../data/stayTypes'
import { Link } from '../router'
import { toFaDigits } from '../utils/format'

const STORY_IMAGE = unsplash('1600566752355-35792bedcfea', 900)

const NUMBERS = [
  { value: '۱۲٬۵۰۰', label: 'اقامتگاه فعال در سراسر ایران' },
  { value: '۵۰٬۰۰۰+', label: 'مسافر همراه' },
  { value: '۳۱', label: 'استان پوشش‌داده‌شده' },
  { value: '۹۸٪', label: 'رضایت مهمانان' },
]

const TIMELINE = [
  { year: '۱۳۹۸', title: 'شروع کار', text: 'اقامت راحت با ۲۰ میزبان در مازندران کار خود را آغاز کرد.' },
  { year: '۱۴۰۰', title: 'توسعه ملی', text: 'پوشش ۱۲ استان و راه‌اندازی پشتیبانی ۲۴ ساعته.' },
  { year: '۱۴۰۲', title: 'بوم‌گردی', text: 'بخش اقامتگاه‌های بوم‌گردی با حمایت از میزبانان محلی راه‌اندازی شد.' },
  { year: '۱۴۰۳', title: 'امروز', text: 'بیش از ۱۲ هزار اقامتگاه فعال با تضمین بهترین قیمت.' },
]

export function AboutPage() {
  return (
    <>
      <header className="page-head">
        <div className="container">
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link to="/">خانه</Link>
            <Icon name="chevronLeft" />
            <span className="crumbs__current">درباره ما</span>
          </nav>
          <h1>ما سفر راحت می‌سازیم</h1>
          <p className="lead">
            اقامت راحت از دل یک سفر خانوادگی متولد شد؛ از این تجربه که پیدا کردن اقامتی مطمئن و
            بی‌دغدغه می‌تواند سخت‌تر از خود سفر باشد.
          </p>
        </div>
      </header>

      <section className="section section-tight">
        <div className="container story">
          <div className="story__text">
            <span className="eyebrow">داستان ما</span>
            <h2>از یک باغ کوچک تا هزاران اقامتگاه</h2>
            <p>
              سال ۱۳۹۸ با یک ویلا در رامسر شروع کردیم. هدف ساده بود: مسافر با دیدن عکس‌های
              اقامتگاه، همان چیزی را در واقعیت ببیند که رزرو کرده است. امروز هزاران میزبان و مسافر
              به اقامت راحت اعتماد می‌کنند.
            </p>
            <p>
              هر اقامتگاه پیش از انتشار بازدید می‌شود و هر رزرو تا زمان ورود مسافر، پشتیبانی
              اختصاصی دارد. ما معتقدیم یک سفر خوب، با اقامتی راحت شروع می‌شود.
            </p>
            <ul className="highlights">
              <li>
                <Icon name="check" />
                بازدید حضوری و تأیید هویت میزبان
              </li>
              <li>
                <Icon name="check" />
                شفاف‌سازی کامل هزینه‌ها، بدون هزینه پنهان
              </li>
              <li>
                <Icon name="check" />
                پشتیبانی فارسی در تمام ساعات شبانه‌روز
              </li>
            </ul>
          </div>
          <div className="story__media">
            <SmartImage src={STORY_IMAGE} alt="نمایی از اقامتگاه اقامت راحت" />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="numbers-grid">
            {NUMBERS.map((item) => (
              <div key={item.label} className="number-card">
                <span className="number-card__value num">{item.value}</span>
                <span className="number-card__label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">ارزش‌های ما</span>
            <h2>چرا به اقامت راحت اعتماد کنید</h2>
          </div>
          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="feature-card">
                <span className="feature-card__icon">
                  <Icon name={feature.icon} />
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">مسیر ما</span>
            <h2>سال‌شمار اقامت راحت</h2>
          </div>
          <ol className="timeline">
            {TIMELINE.map((item) => (
              <li key={item.year} className="timeline__item">
                <span className="timeline__year num">{item.year}</span>
                <div className="timeline__content">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band__text">
              <h2>سوالی دارید؟ ما همه‌روزه پاسخ‌گو هستیم</h2>
              <p>
                تیم پشتیبانی اقامت راحت در {toFaDigits(24)} ساعت شبانه‌روز آماده راهنمایی شماست.
              </p>
            </div>
            <Link to="/contact" className="btn btn--accent btn--lg">
              تماس با ما
              <Icon name="arrowLeft" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutPage
