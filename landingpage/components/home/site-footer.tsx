'use client'

import Link from 'next/link'
import { FormEvent, useState, type ComponentType, type SVGProps } from 'react'

import {
  EmailPathHolistic,
  FooterDividerHolistic,
  FooterMarkHolistic,
  MapMarkerDotHolistic,
  MapMarkerPathHolistic,
  PhonePathHolistic,
  ServiceIconPathHolistic,
} from '@/components/assets/holistic'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type FieldName = 'name' | 'phone' | 'email' | 'message'
type Errors = Partial<Record<FieldName, string>>

const links = [
  { sectionTitle: 'About Us', sectionId: '/#about' },
  { sectionTitle: 'Why Us', sectionId: '/#why-us' },
  { sectionTitle: 'Service', sectionId: '/#service' },
  { sectionTitle: 'Our team', sectionId: '/#our-team' },
  { sectionTitle: 'Questions', sectionId: '/#questions' },
  { sectionTitle: 'Client', sectionId: '/#client' },
  { sectionTitle: 'Blog', sectionId: '/#blog' },
  { sectionTitle: 'Contact', sectionId: '/#contact' },
] as const

type Icon = ComponentType<SVGProps<SVGSVGElement>>

const icon = (IconComponent: Icon) => (
  <span className="contact-icon" aria-hidden="true">
    <IconComponent aria-hidden="true" />
  </span>
)

function LocationIcon() {
  return (
    <span
      className="location-icon"
      data-visual-role="location-icon"
      aria-hidden="true"
    >
      <MapMarkerPathHolistic
        className="location-icon-body"
        aria-hidden="true"
      />
      <MapMarkerDotHolistic className="location-icon-dot" aria-hidden="true" />
    </span>
  )
}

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
        <Input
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
  const [statusType, setStatusType] = useState<'error' | 'success' | ''>('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const formElement = event.currentTarget
    const form = new FormData(formElement)
    const name = String(form.get('name') || '').trim()
    const phone = String(form.get('phone') || '').trim()
    const email = String(form.get('email') || '').trim()
    const message = String(form.get('message') || '').trim()
    const next: Errors = {}
    if (!name) next.name = 'Enter your name.'
    if (!phone.trim()) next.phone = 'Enter your phone number.'
    else if (phone.replace(/\D/g, '').length < 8)
      next.phone = 'Enter a valid phone number.'
    if (!email) next.email = 'Enter your email address.'
    else if (!/^\S+@\S+\.\S+$/.test(email))
      next.email = 'Enter a valid email address.'
    if (!message) next.message = 'Enter a message.'
    setErrors(next)
    if (Object.keys(next).length) {
      setStatusType('error')
      setStatus(`Please correct ${Object.keys(next).length} field errors.`)
      return
    }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL
    if (!apiUrl) {
      setStatusType('error')
      setStatus('Unable to send your message. Please try again later.')
      return
    }

    setIsSubmitting(true)
    setStatusType('')
    setStatus('Sending your message...')
    try {
      const response = await fetch(
        new URL('/api/contacts', apiUrl).toString(),
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            data: { name, phoneNumber: phone, email, message },
          }),
        }
      )
      if (!response.ok)
        throw new Error(`Contact request failed: ${response.status}`)

      formElement.reset()
      setErrors({})
      setStatusType('success')
      setStatus('Thanks for contacting us. We will be in touch soon.')
    } catch {
      setStatusType('error')
      setStatus('Unable to send your message. Please try again later.')
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <footer className="footer-root" data-visual-section="footer">
      <section
        id="contact"
        className="contact-shell px-base-pading @container container mx-auto"
        aria-labelledby="contact-title"
      >
        <div className="contact-card max-w-page container mx-auto">
          <h2 id="contact-title">
            <span>Contact</span> now
          </h2>
          <div className="contact-content">
            <form className="contact-form" noValidate onSubmit={submit}>
              <div className="contact-fields">
                <Field id="name" label="Name" required error={errors.name} />
                <Field
                  id="phone"
                  label="Phone number"
                  type="tel"
                  required
                  error={errors.phone}
                />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  required
                  error={errors.email}
                />
                <Field
                  id="message"
                  label="Message"
                  required
                  error={errors.message}
                />
                <Button
                  type="submit"
                  className="contact-submit"
                  disabled={isSubmitting}
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send to us'}</span>
                </Button>
              </div>
              {status && (
                <p
                  className={`contact-status contact-status--${statusType}`}
                  role={statusType === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                >
                  {status}
                </p>
              )}
            </form>
            <address className="contact-details">
              <div>
                <h3>Contact now</h3>
                <p>
                  HolisticVN delivers dedicated care services that truly feel
                  just like family. We&apos;re here to listen, care, and help
                  you enjoy life every day.
                </p>
              </div>
              <ul>
                <li>
                  <LocationIcon />
                  <span>
                    6/50-52 Anzac Parade,
                    <br />
                    Kensington NSW 2033
                  </span>
                </li>
                <li>
                  {icon(ServiceIconPathHolistic)}
                  <span>
                    7 Kalora Avenue,
                    <br />
                    Fairfield West NSW 2165
                  </span>
                </li>
                <li>
                  {icon(EmailPathHolistic)}
                  <a href="mailto:admin@holisticvn.com.au">
                    admin@holisticvn.com.au
                  </a>
                </li>
                <li>
                  {icon(PhonePathHolistic)}
                  <a href="tel:+61412985100">0412 985 100</a>
                </li>
              </ul>
            </address>
          </div>
        </div>
      </section>
      <div className="footer-gradient">
        <div className="footer-shell px-base-pading">
          <div className="footer-content max-w-page container mx-auto">
            <FooterMarkHolistic
              aria-label="Holistic Care and Services"
              className="footer-mark"
              height={229}
              role="img"
              width={276}
            />
            <div className="footer-navigation">
              <FooterDividerHolistic
                aria-hidden="true"
                className="footer-divider"
              />
              <nav aria-label="Footer navigation">
                {links.map(({ sectionTitle, sectionId }) => (
                  <Link href={sectionId} key={sectionId}>
                    {sectionTitle}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="legal">
              <span>ABN: 37 691 320 304</span>
              <span>&copy; 2026 HolisticVN. All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
