'use client'

import { FormEvent, useState } from 'react'
type FieldName = 'name' | 'phone' | 'email' | 'message'
type Errors = Partial<Record<FieldName, string>>
const links = [
  'About Us',
  'Why Us',
  'Service',
  'Our team',
  'Questions',
  'Client',
  'Blog',
  'Contact',
]
const icon = (file: string) => (
  <span className="contact-icon" aria-hidden="true">
    <img src={`/holistic/${file}`} alt="" />
  </span>
)
const locationIcon = (
  <span className="location-icon" aria-hidden="true">
    <img
      className="location-icon-body"
      src="/holistic/map-marker-path.svg"
      alt=""
    />
    <img
      className="location-icon-dot"
      src="/holistic/map-marker-dot.svg"
      alt=""
    />
  </span>
)

function Field({
  id,
  label,
  type = 'text',
  required,
  error,
}: {
  id: FieldName
  label: string
  type?: string
  required?: boolean
  error?: string
}) {
  return (
    <div className="field" data-field={id}>
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <div className="field-control">
        <input
          id={id}
          name={id}
          type={type}
          required={required}
          placeholder=" "
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span className="field-label" aria-hidden="true">
          {label}
          {required && <span>*</span>}
        </span>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function SiteFooter() {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState('')
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const phone = String(form.get('phone') || '')
    const email = String(form.get('email') || '')
    const next: Errors = {}
    if (!String(form.get('name') || '').trim()) next.name = 'Enter your name.'
    if (!phone.trim()) next.phone = 'Enter your phone number.'
    else if (phone.replace(/\D/g, '').length < 8)
      next.phone = 'Enter a valid phone number.'
    if (email && !/^\S+@\S+\.\S+$/.test(email))
      next.email = 'Enter a valid email address.'
    if (!String(form.get('message') || '').trim())
      next.message = 'Enter a message.'
    setErrors(next)
    setStatus(
      Object.keys(next).length
        ? `Please correct ${Object.keys(next).length} field errors.`
        : 'Your message is ready to send. A delivery endpoint has not been connected yet.'
    )
  }
  return (
    <footer className="footer-root">
      <section
        id="contact"
        className="contact-shell"
        aria-labelledby="contact-title"
      >
        <div className="contact-card page-container">
          <h2 id="contact-title">
            <span>Contact</span> now
          </h2>
          <div className="contact-content">
            <form className="contact-form" noValidate onSubmit={submit}>
              <div className="contact-fields">
                <Field id="name" label="Name" required error={errors.name} />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  error={errors.email}
                />
                <Field
                  id="phone"
                  label="Phone number"
                  type="tel"
                  required
                  error={errors.phone}
                />
                <Field id="message" label="Messaged" error={errors.message} />
                <button type="submit">
                  <span>Send to us</span>
                </button>
              </div>
              <p className="sr-only" aria-live="polite">
                {status}
              </p>
            </form>
            <address className="contact-details">
              <div>
                <h3>Contact now</h3>
                <p>
                  HolisticVN delivers dedicated care services that truly feel
                  just like family. We’re here to listen, care, and help you
                  enjoy life every day.
                </p>
              </div>
              <ul>
                <li>
                  {locationIcon}
                  <span>
                    6/50–52 Anzac Parade,
                    <br />
                    Kensington NSW 2033
                  </span>
                </li>
                <li>
                  {icon('service-icon-path.svg')}
                  <span>
                    7 Kalora Avenue,
                    <br />
                    Fairfield West NSW 2165
                  </span>
                </li>
                <li>
                  {icon('email-path.svg')}
                  <a href="mailto:admin@holisticvn.com.au">
                    admin@holisticvn.com.au
                  </a>
                </li>
                <li>
                  {icon('phone-path.svg')}
                  <a href="tel:+61412985100">0412 985 100</a>
                </li>
              </ul>
            </address>
          </div>
        </div>
      </section>
      <div className="footer-gradient">
        <div className="footer-content page-container">
          <img
            src="/holistic/footer-mark.svg"
            alt="Holistic Care and Services"
            className="footer-mark"
          />
          <div className="footer-navigation">
            <img src="/holistic/footer-divider.svg" alt="" />
            <nav aria-label="Footer navigation">
              {links.map(link => (
                <a
                  href={
                    link === 'Contact'
                      ? '#contact'
                      : `#${link.toLowerCase().replace(' ', '-')}`
                  }
                  key={link}
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>
          <div className="legal">
            <span>ABN: 37 691 320 304</span>
            <span>© 2026 HolisticVN. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
