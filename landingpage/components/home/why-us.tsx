'use client'

import { useCallback, useLayoutEffect, useRef, useState } from 'react'

type Card = {
  id: string
  title: string
  description: string
  image: string
}

const cards: readonly Card[] = [
  {
    id: 'lifestyle',
    title: 'Lifestyle-First',
    description:
      'We focus on living, not just care. Every service is designed around enjoying life',
    image: '/holistic/why-us/lifestyle-figma.jpg',
  },
  {
    id: 'daily',
    title: 'Daily Joy & Fun',
    description: 'Happiness isn’t optional, it’s central to everything we do',
    image: '/holistic/why-us/daily-joy-figma.jpg',
  },
  {
    id: 'vietnamese',
    title: 'Vietnamese Values',
    description:
      'Deep respect, warmth, and family-oriented care rooted in culture',
    image: '/holistic/why-us/vietnamese-values.jpg',
  },
  {
    id: 'person',
    title: 'Person-Centred',
    description:
      'Individualised support that adapts to your unique needs and goals',
    image: '/holistic/why-us/person-centred-figma.jpg',
  },
  {
    id: 'autism',
    title: 'Autism-Friendly',
    description: 'Inclusive, neurodiversity-affirming environments for all',
    image: '/holistic/why-us/autism-friendly-figma.jpg',
  },
  {
    id: 'community',
    title: 'Community-Driven',
    description:
      'Local, trusted, and deeply connected to the communities we serve',
    image: '/holistic/why-us/community-driven-figma.jpg',
  },
] as const

const dotCount = 4
const autoplayDelay = 3200
const resumeDelay = 3200
const carouselCopies = [0, 1, 2] as const

function jumpTo(viewport: HTMLDivElement, left: number) {
  viewport.style.scrollBehavior = 'auto'
  viewport.scrollTo({ left })
  viewport.style.removeProperty('scroll-behavior')
}

function visibleCards(viewport: HTMLDivElement, copy?: number) {
  return [...viewport.querySelectorAll<HTMLElement>('.why-us-card')].filter(
    card =>
      card.offsetWidth > 0 &&
      (copy === undefined || Number(card.dataset.carouselCopy) === copy)
  )
}

function cardLeft(viewport: HTMLDivElement, card: HTMLElement) {
  if (window.matchMedia('(max-width: 767px)').matches)
    return card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2

  const gutter =
    Number.parseFloat(getComputedStyle(viewport).scrollPaddingLeft) || 0
  return card.offsetLeft - gutter
}

function closestCard(viewport: HTMLDivElement) {
  const cards = visibleCards(viewport)
  if (!cards.length) return null
  return cards.reduce((closest, card) =>
    Math.abs(cardLeft(viewport, card) - viewport.scrollLeft) <
    Math.abs(cardLeft(viewport, closest) - viewport.scrollLeft)
      ? card
      : closest
  )
}

function matchingCard(
  viewport: HTMLDivElement,
  card: HTMLElement,
  copy: number
) {
  return viewport.querySelector<HTMLElement>(
    `[data-carousel-copy="${copy}"][data-card-index="${card.dataset.cardIndex}"]`
  )
}

function modulo(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor
}

export function WhyUs() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const physicalCursorRef = useRef<HTMLElement | null>(null)
  const dotCursorRef = useRef(0)
  const pausedRef = useRef(false)
  const controlledNavigationRef = useRef(false)
  const autoplayTimerRef = useRef<number | undefined>(undefined)
  const resumeTimerRef = useRef<number | undefined>(undefined)
  const settleTimerRef = useRef<number | undefined>(undefined)
  const scheduleAutoplayRef = useRef<(() => void) | null>(null)
  const [activeDot, setActiveDot] = useState(0)

  const moveBy = useCallback((delta: number, targetDot?: number) => {
    const viewport = viewportRef.current
    if (!viewport || !delta) return false

    const current = physicalCursorRef.current?.offsetWidth
      ? physicalCursorRef.current
      : closestCard(viewport)
    const middleCards = visibleCards(viewport, 1)
    if (!current || !middleCards.length) return false

    const middleCurrent = matchingCard(viewport, current, 1)
    const middleIndex = middleCards.indexOf(middleCurrent as HTMLElement)
    if (middleIndex < 0) return false

    // Keep the animated destination in copy 1; the invisible jump preserves
    // the visible card while the three copies make the track circular.
    const sourceCopy =
      middleIndex + delta < 0
        ? 2
        : middleIndex + delta >= middleCards.length
          ? 0
          : 1
    const source = matchingCard(viewport, current, sourceCopy)
    if (!source || !source.offsetWidth) return false
    if (source !== current) jumpTo(viewport, cardLeft(viewport, source))

    const allCards = visibleCards(viewport)
    const sourceIndex = allCards.indexOf(source)
    const target = allCards[sourceIndex + delta]
    if (!target) return false

    physicalCursorRef.current = target
    const nextDot = targetDot ?? modulo(dotCursorRef.current + delta, dotCount)
    dotCursorRef.current = nextDot
    setActiveDot(nextDot)
    controlledNavigationRef.current = true
    if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current)
    settleTimerRef.current = window.setTimeout(() => {
      controlledNavigationRef.current = false
    }, 700)
    viewport.scrollTo({ left: cardLeft(viewport, target), behavior: 'smooth' })
    return true
  }, [])

  const pauseAutoplay = () => {
    pausedRef.current = true
    if (autoplayTimerRef.current) window.clearTimeout(autoplayTimerRef.current)
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
  }

  const resumeAutoplay = () => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false
      scheduleAutoplayRef.current?.()
    }, resumeDelay)
  }

  const goTo = (dotIndex: number) => {
    pauseAutoplay()
    const delta = dotIndex - dotCursorRef.current
    if (delta) moveBy(delta, dotIndex)
    resumeAutoplay()
  }

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const setInitialPosition = () => {
      const initialCard = viewport.querySelectorAll<HTMLElement>(
        '[data-carousel-copy="1"]'
      )[1]
      if (initialCard) {
        jumpTo(viewport, cardLeft(viewport, initialCard))
        physicalCursorRef.current = initialCard
      }
      dotCursorRef.current = 0
      setActiveDot(0)
    }

    setInitialPosition()
    window.addEventListener('resize', setInitialPosition)
    const syncManualScroll = () => {
      if (controlledNavigationRef.current) {
        controlledNavigationRef.current = false
        return
      }
      const current = closestCard(viewport)
      const previous = physicalCursorRef.current
      if (!current || !previous) return

      const cards = visibleCards(viewport)
      const delta = cards.indexOf(current) - cards.indexOf(previous)
      if (delta) {
        dotCursorRef.current = modulo(dotCursorRef.current + delta, dotCount)
        setActiveDot(dotCursorRef.current)
      }

      const middle = matchingCard(viewport, current, 1)
      if (middle && middle.offsetWidth && middle !== current)
        jumpTo(viewport, cardLeft(viewport, middle))
      physicalCursorRef.current = middle?.offsetWidth ? middle : current
    }
    viewport.addEventListener('scrollend', syncManualScroll)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return () => {
        window.removeEventListener('resize', setInitialPosition)
        viewport.removeEventListener('scrollend', syncManualScroll)
      }

    const scheduleAutoplay = () => {
      if (pausedRef.current) return
      if (autoplayTimerRef.current)
        window.clearTimeout(autoplayTimerRef.current)
      autoplayTimerRef.current = window.setTimeout(() => {
        autoplayTimerRef.current = undefined
        if (pausedRef.current) return
        moveBy(1)
        scheduleAutoplay()
      }, autoplayDelay)
    }

    scheduleAutoplayRef.current = scheduleAutoplay
    scheduleAutoplay()
    return () => {
      window.removeEventListener('resize', setInitialPosition)
      viewport.removeEventListener('scrollend', syncManualScroll)
      if (autoplayTimerRef.current)
        window.clearTimeout(autoplayTimerRef.current)
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current)
      scheduleAutoplayRef.current = null
    }
  }, [moveBy])

  return (
    <section className="why-us" id="why-us" aria-labelledby="why-us-title">
      <header className="why-us-header">
        <h1 id="why-us-title">
          What Makes <span className="why-us-accent">HolisticVN</span> Different
        </h1>
        <p>
          We’re not just another care provider. We’re a community of people who
          believe that everyone deserves to enjoy life, every single day
        </p>
      </header>
      <div className="why-us-cards-shell">
        <div
          className="why-us-cards-viewport"
          ref={viewportRef}
          role="region"
          aria-label="Why us cards"
          tabIndex={0}
          onPointerDown={pauseAutoplay}
          onPointerUp={resumeAutoplay}
          onPointerCancel={resumeAutoplay}
        >
          <div className="why-us-cards">
            {carouselCopies.flatMap(copy =>
              cards.map((card, index) => (
                <article
                  className={`why-us-card why-us-card--${card.id}`}
                  data-carousel-copy={copy}
                  data-card-id={card.id}
                  data-card-index={index}
                  aria-hidden={copy === 1 ? undefined : true}
                  key={`${copy}-${card.id}`}
                >
                  <div className="why-us-card-image">
                    <img
                      className={`image-${card.id}`}
                      src={card.image}
                      alt=""
                    />
                  </div>
                  <div className="why-us-card-overlay" />
                  <div className="why-us-card-content">
                    <h2>{card.title}</h2>
                    <div className="why-us-card-copy">
                      <img src="/holistic/why-us/line.svg" alt="" />
                      <p>{card.description}</p>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
        <div
          className="why-us-pagination"
          aria-label={`Cards position ${activeDot + 1} of ${dotCount}`}
        >
          {Array.from({ length: dotCount }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to card group ${index + 1}`}
              aria-current={index === activeDot ? 'true' : undefined}
              onClick={() => goTo(index)}
            >
              <img
                src={
                  index === activeDot
                    ? '/holistic/why-us/dot-selected.svg'
                    : '/holistic/why-us/dot-default.svg'
                }
                alt=""
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
