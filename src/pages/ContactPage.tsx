import { useState } from 'react'
import type { FormEvent } from 'react'
import Accordion from '../components/Accordion'
import Icon from '../components/Icon'
import { FAQS } from '../data/content'
import { Link } from '../router'

type ContactChannel = {
  title: string
  value: string
  hint: string
  icon: 'phone' | 'mail' | 'mapPin' | 'clock'
}

const CHANNELS: ContactChannel[] = [
  { title: 'تلفن پشتیبانی', value: '۰۲۱-۹۱۰۰۰۰۰۰', hint: 'هر روز، حتی روزهای تعطیل', icon: 'phone' },
  { title: 'ایمیل', value: 'hi@eghamat-rahat.ir', hint: 'پاسخ حداکثر تا ۴ ساعت کاری', icon: 'mail' },
  { title: 'نشانی دفتر', value: 'تهران، ولیعصر، برج اقامت', hint: 'شنبه تا چهارشنبه، ۹ تا ۱۸', icon: 'mapPin' },
  { title: 'ساعت کاری', value: '۲۴ ساعته، ۷ روز هفته', hint: 'پشتیبانی فوری تلفنی و آنلاین', icon: 'clock' },
]

const SUBJECTS = ['پشتیبانی رزرو', 'میزبانی و ثبت اقامتگاه', 'انتقاد و پیشنهاد', 'همکاری تجاری']

type FormState = {
  name: string
  email: string
  subject: string
  message: string
}

const EMPTY_FORM: FormState = { name: '', email: '', subject: SUBJECTS[0], message: '' }

export function ContactPage() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [isSent, setSent] = useState(false)

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: Partial<Record<keyof FormState, string>> = {}
    if (form.name.trim().length < 2) nextErrors.name = 'نام و نام خانوادگی را وارد کنید.'
    if (form.message.trim().length < 10) nextErrors.message = 'متن پیام باید حداقل ۱۰ کاراکتر باشد.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSent(false)
      return
    }
    setSent(true)
    setForm(EMPTY_FORM)
  }

  return (
    <>
      <header className="page-head">
        <div className="container">
          <nav className="crumbs" aria-label="مسیر صفحه">
            <Link to="/">خانه</Link>
            <Icon name="chevronLeft" />
            <span className="crumbs__current">تماس با ما</span>
          </nav>
          <h1>با اقامت راحت در تماس باشید</h1>
          <p className="lead">
            سوال یا ابهامی درباره رزرو دارید؟ تیم پشتیبانی ما در تمام ساعات شبانه‌روز آماده پاسخ‌گویی
            است.
          </p>
        </div>
      </header>

      <section className="section section-tight">
        <div className="container">
          <div className="channels-grid">
            {CHANNELS.map((channel) => (
              <article key={channel.title} className="channel-card panel panel-pad">
                <span className="channel-card__icon">
                  <Icon name={channel.icon} />
                </span>
                <h3>{channel.title}</h3>
                <p className="channel-card__value">{channel.value}</p>
                <p className="text-muted text-sm">{channel.hint}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container contact-layout">
          <form className="contact-form panel panel-pad" onSubmit={handleSubmit} noValidate>
            <h2>فرم تماس</h2>
            <p className="text-muted text-sm">
              فرم زیر را پر کنید؛ کارشناسان ما در اولین فرصت پاسخ می‌دهند.
            </p>

            <div className="contact-form__grid">
              <div className="field">
                <label className="field__label" htmlFor="contact-name">
                  نام و نام خانوادگی <span className="req">*</span>
                </label>
                <input
                  id="contact-name"
                  className="input"
                  value={form.name}
                  aria-invalid={errors.name ? 'true' : undefined}
                  placeholder="مثلاً مریم رضایی"
                  onChange={(event) => updateField('name', event.target.value)}
                />
                {errors.name && <span className="field__error">{errors.name}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="contact-email">
                  ایمیل
                </label>
                <input
                  id="contact-email"
                  className="input"
                  type="email"
                  dir="ltr"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                />
              </div>

              <div className="field contact-form__full">
                <label className="field__label" htmlFor="contact-subject">
                  موضوع
                </label>
                <select
                  id="contact-subject"
                  className="select"
                  value={form.subject}
                  onChange={(event) => updateField('subject', event.target.value)}
                >
                  {SUBJECTS.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field contact-form__full">
                <label className="field__label" htmlFor="contact-message">
                  پیام شما <span className="req">*</span>
                </label>
                <textarea
                  id="contact-message"
                  className="textarea"
                  value={form.message}
                  aria-invalid={errors.message ? 'true' : undefined}
                  placeholder="سوال یا درخواست خود را بنویسید..."
                  onChange={(event) => updateField('message', event.target.value)}
                />
                {errors.message && <span className="field__error">{errors.message}</span>}
              </div>
            </div>

            <div className="row gap-3 wrap">
              <button type="submit" className="btn btn--primary btn--lg">
                <Icon name="send" />
                ارسال پیام
              </button>
              <span className="text-muted text-xs">
                با ارسال فرم، با شرایط استفاده موافقت می‌کنید.
              </span>
            </div>

            {isSent && (
              <div className="notice notice--success" role="status">
                <Icon name="check" />
                <span>پیام شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم.</span>
              </div>
            )}
          </form>

          <aside className="contact-faq">
            <div className="section-head">
              <span className="eyebrow">پرسش‌های پرتکرار</span>
              <h2>پاسخ سوال‌های رایج</h2>
            </div>
            <Accordion items={FAQS} />
          </aside>
        </div>
      </section>
    </>
  )
}

export default ContactPage
