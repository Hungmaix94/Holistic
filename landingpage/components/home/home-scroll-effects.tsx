'use client'

import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger)

type ScrollOptions = { updateHash?: boolean }

export function scrollToHash(hash: string, options: ScrollOptions = {}) {
  const target = document.getElementById(hash.replace(/^#/, ''))
  if (!target) return false

  const top =
    target.getBoundingClientRect().top +
    window.scrollY -
    (document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0)
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  gsap.killTweensOf(window)
  if (options.updateHash) window.history.pushState(null, '', hash)
  if (reducedMotion) window.scrollTo({ top, behavior: 'auto' })
  else
    gsap.to(window, { duration: 0.5, ease: 'power2.out', scrollTo: { y: top } })

  return true
}

export function HomeScrollEffects() {
  useLayoutEffect(() => {
    let frame: number | undefined
    const scheduleHashScroll = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        frame = undefined
        if (window.location.hash) scrollToHash(window.location.hash)
      })
    }

    scheduleHashScroll()
    window.addEventListener('hashchange', scheduleHashScroll)
    window.addEventListener('popstate', scheduleHashScroll)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return () => {
        if (frame) window.cancelAnimationFrame(frame)
        window.removeEventListener('hashchange', scheduleHashScroll)
        window.removeEventListener('popstate', scheduleHashScroll)
      }

    const context = gsap.context(() => {
      gsap.utils
        .toArray<HTMLElement>('[data-scroll-reveal]')
        .forEach(section => {
          gsap.fromTo(
            section,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.35,
              ease: 'power1.out',
              scrollTrigger: { trigger: section, start: 'top 85%', once: true },
            }
          )
        })
    })

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', scheduleHashScroll)
      window.removeEventListener('popstate', scheduleHashScroll)
      context.revert()
    }
  }, [])

  return null
}
