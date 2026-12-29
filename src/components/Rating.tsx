import Icon from './Icon'
import { formatRating, toFaDigits } from '../utils/format'

export type RatingProps = {
  value: number
  reviews?: number
  size?: 'md' | 'lg'
}

export function Rating({ value, reviews, size = 'md' }: RatingProps) {
  return (
    <span className={`rating${size === 'lg' ? ' rating--lg' : ''}`}>
      <span className="rating__stars">
        <Icon name="star" />
      </span>
      <span className="num">{formatRating(value)}</span>
      {reviews !== undefined && (
        <span className="rating__count">({toFaDigits(reviews)} نظر)</span>
      )}
    </span>
  )
}

export default Rating
