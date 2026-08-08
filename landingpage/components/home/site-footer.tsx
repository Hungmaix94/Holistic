'use client'

import Link from 'next/link'
import {
  type FormEvent,
  type MouseEvent,
  useState,
  type ComponentType,
  type SVGProps,
} from 'react'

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
import { scrollToHash } from './home-scroll-effects'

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
  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const url = new URL(event.currentTarget.href)
    if (url.pathname !== window.location.pathname) return
    if (scrollToHash(url.hash, { updateHash: true })) event.preventDefault()
  }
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
    setErrors(next)
    setStatus(
      Object.keys(next).length
        ? `Please correct ${Object.keys(next).length} field errors.`
        : 'Form validated. Submission is not connected yet.'
    )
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
                  error={errors.email}
                />
                <Field id="message" label="Message" />
                <Button type="submit" className="contact-submit">
                  <span>Send to us</span>
                </Button>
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
                  <Link
                    href={sectionId}
                    key={sectionId}
                    onClick={handleSectionClick}
                  >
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
