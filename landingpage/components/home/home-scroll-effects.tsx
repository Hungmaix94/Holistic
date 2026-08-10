'use client'

import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function HomeScrollEffects() {
  useLayoutEffect(() => {
    const previousScrollRestoration = history.scrollRestoration
    history.scrollRestoration = 'manual'

    let animationFrame = 0
    const restoreHashTarget = () => {
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = window.requestAnimationFrame(() => {
          const id = window.location.hash.slice(1)
          const target = id ? document.getElementById(id) : null
          const header = document.querySelector<HTMLElement>('.site-header')
          if (!target || !header) return

          window.scrollTo({
            top:
              target.getBoundingClientRect().top +
              window.scrollY -
              header.offsetHeight,
            behavior: 'auto',
          })
        })
      })
    }

    window.addEventListener('popstate', restoreHashTarget)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('popstate', restoreHashTarget)
      history.scrollRestoration = previousScrollRestoration
    }
  }, [])

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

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
      context.revert()
    }
  }, [])

  return null
}
