import SearchBar from '../components/SearchBar'
import Icon from '../components/Icon'
import Rating from '../components/Rating'
import SmartImage from '../components/SmartImage'
import StayCard from '../components/StayCard'
import { CITY_CARDS } from '../data/cities'
import { FEATURES, STEPS, TESTIMONIALS } from '../data/content'
import { getFeaturedStays } from '../data/stays'
import { STAY_TYPE_LIST, unsplash } from '../data/stayTypes'
import { Link } from '../router'
import { toFaDigits } from '../utils/format'

const HERO_IMAGE = unsplash('1566073771259-6a8506099945', 1800)

const HERO_STATS = [
  { value: '۱۲٬۵۰۰+', label: 'اقامتگاه فعال' },
  { value: '۹۸٪', label: 'رضایت مهمانان' },
  { value: '۳۱', label: 'استان' },
  { value: '۲۴/۷', label: 'پشتیبانی' },
]

export function HomePage() {
  const featured = getFeaturedStays(6)

  return (
    <>
      <section className="hero-home">
        <div className="hero-home__bg">
          <SmartImage src={HERO_IMAGE} alt="" loading="eager" />
        </div>
        <div className="hero-home__overlay" />
        <div className="container hero-home__inner">
          <span className="eyebrow hero-home__eyebrow">سفر بدون دغدغه</span>
          <h1 className="hero-home__title">
            اقامتی راحت، در هر نقطه‌ای از ایران
          </h1>
          <p className="hero-home__text">
            ویلا، هتل، سوئیت و اقامتگاه بوم‌گردی را با قیمت شفاف و میزبان‌های تأییدشده رزرو کنید. از
            جنگل‌های شمال تا سواحل کیش، اقامت راحت انتخاب شماست.
          </p>
          <SearchBar />
          <ul className="hero-home__stats">
            {HERO_STATS.map((stat) => (
              <li key={stat.label} className="hero-stat">
                <span className="hero-stat__value num">{stat.value}</span>
                <span className="hero-stat__label">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="type-row">
            {STAY_TYPE_LIST.map((type) => (
              <Link key={type.key} to={`/stays?type=${type.key}`} className="chip">
                <Icon name={type.icon} />
                {type.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--between">
            <div className="section-head">
              <span className="eyebrow">پیشنهاد ویژه</span>
              <h2>اقامتگاه‌های محبوب مسافران</h2>
              <p>اقامتگاه‌هایی با بالاترین امتیاز و بیشترین رضایت مهمانان در ماه گذشته.</p>
            </div>
            <Link to="/stays" className="btn btn--outline btn--sm">
              مشاهده همه
              <Icon name="chevronLeft" />
            </Link>
          </div>

          <div className="stays-grid">
            {featured.map((stay) => (
              <StayCard key={stay.id} stay={stay} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">مقصدهای محبوب</span>
            <h2>از کجا شروع کنیم؟</h2>
            <p>مقصد سفرتان را انتخاب کنید و ببینید چه اقامتگاه‌هایی در انتظار شما هستند.</p>
          </div>

          <div className="dest-grid">
            {CITY_CARDS.map((city) => (
              <Link key={city.id} to={`/stays?city=${encodeURIComponent(city.name)}`} className="dest-card">
                <SmartImage src={city.image} alt={city.name} />
                <span className="dest-card__shade" />
                <span className="dest-card__body">
                  <span className="dest-card__name">{city.name}</span>
                  <span className="dest-card__meta">
                    {toFaDigits(city.stayCount)} اقامتگاه · {city.tagline}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">چرا اقامت راحت؟</span>
            <h2>تجربه‌ای که به آن اطمینان کنید</h2>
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
          <div className="section-head section-head--center">
            <span className="eyebrow">سه قدم ساده</span>
            <h2>چطور رزرو کنیم؟</h2>
          </div>

          <ol className="steps-grid">
            {STEPS.map((step, index) => (
              <li key={step.title} className="step-card">
                <span className="step-card__num num">{toFaDigits(index + 1)}</span>
                <span className="step-card__icon">
                  <Icon name={step.icon} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">نظر مهمانان</span>
            <h2>مسافران درباره ما چه می‌گویند</h2>
          </div>

          <div className="quotes-grid">
            {TESTIMONIALS.map((item) => (
              <article key={item.id} className="quote-card">
                <Icon name="quote" className="quote-card__mark" />
                <p className="quote-card__text">{item.text}</p>
                <div className="quote-card__foot">
                  <span className="avatar">{item.name.slice(0, 1)}</span>
                  <span className="quote-card__author">
                    <strong>{item.name}</strong>
                    <span>
                      {item.city} · {item.stayTitle}
                    </span>
                  </span>
                  <Rating value={item.rating} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="cta-band">
            <div className="cta-band__text">
              <h2>اقامتگاه خود را به مسافران معرفی کنید</h2>
              <p>
                در کمتر از ۱۰ دقیقه آگهی خود را ثبت کنید و از بیش از ۵۰ هزار مسافر فعال، رزرو بگیرید.
              </p>
            </div>
            <Link to="/contact" className="btn btn--accent btn--lg">
              میزبان شوید
              <Icon name="arrowLeft" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
