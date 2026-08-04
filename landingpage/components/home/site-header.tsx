'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import {
  CloseVectorHolistic,
  LogoHolistic,
  MenuVectorHolistic,
} from '@/components/assets/holistic'

const links = [
  { sectionTitle: 'About', sectionId: '#about' },
  { sectionTitle: 'Why Us', sectionId: '#why-us' },
  { sectionTitle: 'Service', sectionId: '#service' },
  { sectionTitle: 'Our Team', sectionId: '#our-team' },
  { sectionTitle: 'Blog', sectionId: '#blog' },
  { sectionTitle: 'Contact', sectionId: '#contact' },
] as const

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const close = (event: KeyboardEvent) =>
      event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <>
      <header className="site-header" data-visual-section="header">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div className="header-inner page-container">
          <Link href="#main-content" aria-label="Holistic home">
            <LogoHolistic
              className="header-logo"
              width={158}
              height={41.617}
              aria-hidden="true"
            />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {links.map(({ sectionTitle, sectionId }) => (
              <Link href={sectionId} key={sectionId}>
                {sectionTitle}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <a href="tel:+61412985100" className="talk-button">
              <span>Talk to Us</span>
            </a>
            <button
              type="button"
              className="menu-button"
              aria-label={
                open ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? (
                <CloseVectorHolistic
                  className="menu-icon menu-icon-close"
                  aria-hidden="true"
                />
              ) : (
                <MenuVectorHolistic className="menu-icon" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="menu-overlay" onMouseDown={() => setOpen(false)}>
          <aside
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onMouseDown={event => event.stopPropagation()}
          >
            <div className="drawer-header">
              <Link href="#main-content" aria-label="Holistic home">
                <LogoHolistic
                  className="drawer-logo"
                  width={158}
                  height={41.617}
                  aria-hidden="true"
                />
              </Link>
              <button
                type="button"
                className="menu-button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
              >
                <CloseVectorHolistic
                  className="menu-icon menu-icon-close"
                  aria-hidden="true"
                />
              </button>
            </div>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {links.map(({ sectionTitle, sectionId }) => (
                <Link
                  href={sectionId}
                  key={sectionId}
                  onClick={() => setOpen(false)}
                >
                  {sectionTitle}
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  )
}
