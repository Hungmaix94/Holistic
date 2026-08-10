'use client'

import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function HomeScrollEffects() {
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
