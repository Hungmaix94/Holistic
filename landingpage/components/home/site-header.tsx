'use client'

import { useEffect, useState } from 'react'

const links = [
  ['About', '#about'],
  ['Why Us', '#why-us'],
  ['Service', '#service'],
  ['Our Team', '#our-team'],
  ['Blog', '#blog'],
  ['Contact', '#contact'],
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
      <header className="site-header">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div className="header-inner page-container">
          <a href="#main-content" aria-label="Holistic home">
            <img
              src="/holistic/logo.svg"
              alt="Holistic Care and Services"
              className="header-logo"
            />
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {links.map(([name, href]) => (
              <a href={href} key={href}>
                {name}
              </a>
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
              <img
                src={
                  open
                    ? '/holistic/close-vector.svg'
                    : '/holistic/menu-vector.svg'
                }
                alt=""
              />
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
              <a href="#main-content" aria-label="Holistic home">
                <img
                  src="/holistic/logo.svg"
                  alt="Holistic Care and Services"
                  className="drawer-logo"
                />
              </a>
              <button
                type="button"
                className="menu-button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
              >
                <img src="/holistic/close-vector.svg" alt="" />
              </button>
            </div>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {links.map(([name, href]) => (
                <a href={href} key={href} onClick={() => setOpen(false)}>
                  {name}
                </a>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  )
}
