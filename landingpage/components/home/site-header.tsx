'use client'

import Link from 'next/link'
import { useState } from 'react'

import { LogoHolistic } from '@/components/assets/holistic'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const links = [
  { sectionTitle: 'About', sectionId: '#about' },
  { sectionTitle: 'Why Us', sectionId: '#why-us' },
  { sectionTitle: 'Service', sectionId: '#service' },
  { sectionTitle: 'Our Team', sectionId: '#our-team' },
  { sectionTitle: 'Blog', sectionId: '#blog' },
  { sectionTitle: 'Contact', sectionId: '#contact' },
] as const

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="menu-icon" data-open={open} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <header className="site-header @container container mx-auto" data-visual-section="header">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div className="header-shell px-base-pading">
          <div className="header-inner max-w-page container mx-auto">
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
              <Button asChild className="talk-button" size="xs" variant="ghost">
                <a href="#contact">Talk to Us</a>
              </Button>
              <SheetTrigger asChild>
                <Button
                  className="menu-button"
                  size="icon-xs"
                  type="button"
                  variant="ghost"
                  aria-label={
                    open ? 'Close navigation menu' : 'Open navigation menu'
                  }
                >
                  <MenuIcon open={open} />
                </Button>
              </SheetTrigger>
            </div>
          </div>
        </div>
      </header>
      <SheetContent
        side="right"
        className="mobile-drawer"
        aria-label="Mobile navigation"
      >
        <SheetTitle className="sr-only">Mobile navigation</SheetTitle>
        <SheetDescription className="sr-only">
          HolisticVN navigation links
        </SheetDescription>
        <div className="drawer-header">
          <Link href="#main-content" aria-label="Holistic home">
            <LogoHolistic
              className="drawer-logo"
              width={158}
              height={41.617}
              aria-hidden="true"
            />
          </Link>
          <SheetClose asChild>
            <Button
              className="drawer-close-button"
              size="icon-xs"
              type="button"
              variant="ghost"
              aria-label="Close navigation menu"
            >
              <MenuIcon open />
            </Button>
          </SheetClose>
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map(({ sectionTitle, sectionId }) => (
            <SheetClose asChild key={sectionId}>
              <Link href={sectionId}>{sectionTitle}</Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
