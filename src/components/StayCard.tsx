import type { Stay } from '../data/stays'
import { STAY_TYPES } from '../data/stayTypes'
import { Link } from '../router'
import { formatNumber, toFaDigits } from '../utils/format'
import Icon from './Icon'
import Rating from './Rating'
import SmartImage from './SmartImage'

export type StayCardProps = {
  stay: Stay
}

export function StayCard({ stay }: StayCardProps) {
  const type = STAY_TYPES[stay.type]

  return (
    <article className="stay-card">
      <div className="stay-card__media">
        <SmartImage src={stay.images[0]} alt={stay.title} />
        {stay.badge && <span className="badge badge--accent stay-card__badge">{stay.badge}</span>}
        <button type="button" className="icon-btn stay-card__fav" aria-label="افزودن به علاقه‌مندی‌ها">
          <Icon name="heart" />
        </button>
      </div>

      <div className="stay-card__body">
        <div className="stay-card__top">
          <span className="badge badge--brand">
            <Icon name={type.icon} />
            {type.label}
          </span>
          <Rating value={stay.rating} />
        </div>

        <h3 className="stay-card__title">
          <Link to={`/stays/${stay.id}`}>{stay.title}</Link>
        </h3>

        <p className="stay-card__loc">
          <Icon name="mapPin" />
          {stay.city}، {stay.province}
        </p>

        <div className="stay-card__meta">
          <span>
            <Icon name="users" />
            {toFaDigits(stay.guests)} مهمان
          </span>
          <span>
            <Icon name="bed" />
            {toFaDigits(stay.bedrooms)} خواب
          </span>
          <span>
            <Icon name="bath" />
            {toFaDigits(stay.baths)} حمام
          </span>
        </div>

        <div className="stay-card__foot">
          <div className="price">
            {stay.oldPrice && <span className="price__old">{formatNumber(stay.oldPrice)}</span>}
            <span>{formatNumber(stay.pricePerNight)}</span>
            <small>تومان / شب</small>
          </div>
          <Link to={`/stays/${stay.id}`} className="btn btn--soft btn--sm">
            مشاهده
            <Icon name="chevronLeft" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default StayCard
