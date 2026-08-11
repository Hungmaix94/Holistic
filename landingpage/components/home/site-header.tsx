'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'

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
  { sectionTitle: 'About Us', sectionId: '/#about' },
  { sectionTitle: 'Why Us', sectionId: '/#why-us' },
  { sectionTitle: 'Service', sectionId: '/#service' },
  { sectionTitle: 'Our Team', sectionId: '/#our-team' },
  { sectionTitle: 'Blog', sectionId: '/#blog' },
  { sectionTitle: 'Contact', sectionId: '/#contact' },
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
  const isHashNavigation = useRef(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <header className="site-header @container" data-visual-section="header">
        <div className="header-shell px-base-pading">
          <div className="header-inner max-w-page container mx-auto">
            <Link href="/" aria-label="Holistic home">
              <LogoHolistic
                className="header-logo"
                width={158}
                height={41.617}
                aria-hidden="true"
              />
            </Link>
            <nav className="desktop-nav" aria-label="Primary navigation">
              {links.map(({ sectionTitle, sectionId }) => (
                <a href={sectionId} key={sectionId}>
                  {sectionTitle}
                </a>
              ))}
            </nav>
            <div className="header-actions">
              <Link className="talk-button" href="tel:+61412985100">
                Talk to Us
              </Link>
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
        onCloseAutoFocus={event => {
          if (!isHashNavigation.current) return

          event.preventDefault()
          isHashNavigation.current = false
        }}
      >
        <SheetTitle className="sr-only">Mobile navigation</SheetTitle>
        <SheetDescription className="sr-only">
          HolisticVN navigation links
        </SheetDescription>
        <div className="drawer-header">
          <Link href="/" aria-label="Holistic home">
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
              <a
                href={sectionId}
                onClick={() => {
                  isHashNavigation.current = true
                }}
              >
                {sectionTitle}
              </a>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
