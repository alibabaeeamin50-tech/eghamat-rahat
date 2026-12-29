import Icon from '../components/Icon'
import { Link } from '../router'

export function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="empty notfound">
          <span className="empty__icon">
            <Icon name="compass" />
          </span>
          <span className="notfound__code num">۴۰۴</span>
          <h3>صفحه‌ای که دنبالش بودید پیدا نشد</h3>
          <p>
            ممکن است اقامتگاه موردنظر حذف شده باشد یا نشانی صفحه را اشتباه وارد کرده باشید.
          </p>
          <div className="row gap-3 wrap">
            <Link to="/" className="btn btn--primary">
              <Icon name="home" />
              بازگشت به خانه
            </Link>
            <Link to="/stays" className="btn btn--outline">
              <Icon name="search" />
              دیدن همه اقامتگاه‌ها
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NotFoundPage
