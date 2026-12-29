import BookingCard from '../components/BookingCard'
import Icon from '../components/Icon'
import Rating from '../components/Rating'
import SmartImage from '../components/SmartImage'
import StayCard from '../components/StayCard'
import { AMENITIES } from '../data/amenities'
import { TESTIMONIALS } from '../data/content'
import { STAYS, getStayById } from '../data/stays'
import { STAY_TYPES } from '../data/stayTypes'
import { Link } from '../router'
import { toFaDigits } from '../utils/format'
import NotFoundPage from './NotFoundPage'

export type StayDetailPageProps = {
  stayId: string
}

const HOUSE_RULES = [
  { icon: 'clock' as const, label: 'ورود از ساعت ۱۴:۰۰' },
  { icon: 'clock' as const, label: 'خروج تا ساعت ۱۲:۰۰' },
  { icon: 'shieldCheck' as const, label: 'مدارک شناسایی الزامی است' },
  { icon: 'info' as const, label: 'سیگار کشیدن در فضای بسته ممنوع' },
]

export function StayDetailPage({ stayId }: StayDetailPageProps) {
  const stay = getStayById(stayId)

  if (!stay) {
    return <NotFoundPage />
  }

  const type = STAY_TYPES[stay.type]
  const similar = STAYS.filter((item) => item.id !== stay.id && item.type === stay.type).slice(0, 3)
  const sideImages = [stay.images[1] ?? stay.images[0], stay.images[2] ?? stay.images[1] ?? stay.images[0]]

  return (
    <>
      <div className="container detail-top">
        <nav className="crumbs" aria-label="مسیر صفحه">
          <Link to="/">خانه</Link>
          <Icon name="chevronLeft" />
          <Link to="/stays">اقامتگاه‌ها</Link>
          <Icon name="chevronLeft" />
          <span className="crumbs__current">{stay.title}</span>
        </nav>

        <div className="detail-title">
          <div>
            <span className="badge badge--brand">
              <Icon name={type.icon} />
              {type.label}
            </span>
            <h1>{stay.title}</h1>
            <p className="detail-location">
              <Icon name="mapPin" />
              {stay.city}، {stay.province}
            </p>
          </div>
          <div className="detail-rating">
            <Rating value={stay.rating} reviews={stay.reviews} size="lg" />
          </div>
        </div>

        <div className="gallery">
          <div className="gallery__main">
            <SmartImage src={stay.images[0]} alt={stay.title} loading="eager" />
          </div>
          {sideImages.map((image, index) => (
            <div key={`${image}-${index}`} className="gallery__side">
              <SmartImage src={image} alt={`${stay.title} — تصویر ${toFaDigits(index + 2)}`} />
            </div>
          ))}
        </div>
      </div>

      <section className="section section-tight">
        <div className="container detail-layout">
          <div className="detail-main">
            <div className="detail-facts">
              <div className="fact">
                <Icon name="users" />
                <span className="fact__value">{toFaDigits(stay.guests)}</span>
                <span className="fact__label">ظرفیت (نفر)</span>
              </div>
              <div className="fact">
                <Icon name="bed" />
                <span className="fact__value">{toFaDigits(stay.bedrooms)}</span>
                <span className="fact__label">اتاق خواب</span>
              </div>
              <div className="fact">
                <Icon name="bath" />
                <span className="fact__value">{toFaDigits(stay.baths)}</span>
                <span className="fact__label">حمام</span>
              </div>
              <div className="fact">
                <Icon name="building" />
                <span className="fact__value">{toFaDigits(stay.area)}</span>
                <span className="fact__label">متر مربع</span>
              </div>
            </div>

            <section className="detail-block">
              <h2>درباره اقامتگاه</h2>
              <p className="lead">{stay.description}</p>
              <ul className="highlights">
                {stay.highlights.map((item) => (
                  <li key={item}>
                    <Icon name="check" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-block">
              <h2>امکانات اقامتگاه</h2>
              <ul className="amenities-grid">
                {stay.amenities.map((key) => {
                  const amenity = AMENITIES[key]
                  return (
                    <li key={key} className="amenity">
                      <Icon name={amenity.icon} />
                      {amenity.label}
                    </li>
                  )
                })}
              </ul>
            </section>

            <section className="detail-block">
              <h2>قوانین اقامتگاه</h2>
              <ul className="rules-grid">
                {HOUSE_RULES.map((rule) => (
                  <li key={rule.label} className="rule">
                    <Icon name={rule.icon} />
                    {rule.label}
                  </li>
                ))}
              </ul>
            </section>

            <section className="detail-block">
              <h2>میزبان شما</h2>
              <div className="host-card panel panel-pad">
                <span className="avatar avatar--lg">{stay.host.name.slice(0, 1)}</span>
                <div className="grow">
                  <h3>{stay.host.name}</h3>
                  <p className="text-muted text-sm">
                    میزبان از سال {toFaDigits(stay.host.joinedYear)} · نرخ پاسخ‌گویی {toFaDigits(stay.host.responseRate)}٪
                  </p>
                </div>
                <button type="button" className="btn btn--outline btn--sm">
                  <Icon name="phone" />
                  تماس
                </button>
              </div>
            </section>

            <section className="detail-block">
              <div className="row-between">
                <h2>نظر مهمانان</h2>
                <Rating value={stay.rating} reviews={stay.reviews} />
              </div>
              <div className="reviews">
                {TESTIMONIALS.map((review) => (
                  <article key={review.id} className="review">
                    <span className="avatar avatar--sm">{review.name.slice(0, 1)}</span>
                    <div>
                      <div className="review__head">
                        <strong>{review.name}</strong>
                        <Rating value={review.rating} />
                      </div>
                      <p className="text-ink-2">{review.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <div className="detail-aside">
            <BookingCard stay={stay} />
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">اقامتگاه‌های مشابه</span>
              <h2>شاید این‌ها را هم بپسندید</h2>
            </div>
            <div className="stays-grid">
              {similar.map((item) => (
                <StayCard key={item.id} stay={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

export default StayDetailPage
