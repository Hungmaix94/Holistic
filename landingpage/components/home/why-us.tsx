'use client'

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type UIEvent,
} from 'react'

const cards = [
  {
    id: 'lifestyle',
    title: 'Lifestyle-First',
    description:
      'We focus on living, not just care. Every service is designed around enjoying life',
    image: '/holistic/why-us/lifestyle-figma.jpg',
    mobileImage: undefined,
    imageClass: 'image-lifestyle',
    mobileHidden: false,
  },
  {
    id: 'daily',
    title: 'Daily Joy & Fun',
    description: 'Happiness isn’t optional, it’s central to everything we do',
    image: '/holistic/why-us/daily-joy-figma.jpg',
    imageClass: 'image-daily',
    mobileImage: '/holistic/why-us/person-centred-figma.jpg',
    mobileHidden: false,
  },
  {
    id: 'vietnamese',
    title: 'Vietnamese Values',
    description:
      'Deep respect, warmth, and family-oriented care rooted in culture',
    image: '/holistic/why-us/vietnamese-values.jpg',
    imageClass: 'image-vietnamese',
    mobileImage: '/holistic/why-us/autism-friendly-figma.jpg',
    mobileHidden: false,
  },
  {
    id: 'person',
    title: 'Person-Centred',
    description:
      'Individualised support that adapts to your unique needs and goals',
    image: '/holistic/why-us/person-centred-figma.jpg',
    mobileImage: undefined,
    imageClass: 'image-person',
    mobileHidden: true,
  },
  {
    id: 'autism',
    title: 'Autism-Friendly',
    description: 'Inclusive, neurodiversity-affirming environments for all',
    image: '/holistic/why-us/autism-friendly-figma.jpg',
    imageClass: 'image-autism',
    mobileImage: '/holistic/why-us/lifestyle-figma.jpg',
    mobileHidden: false,
  },
  {
    id: 'community',
    title: 'Community-Driven',
    description:
      'Local, trusted, and deeply connected to the communities we serve',
    image: '/holistic/why-us/person-centred-figma.jpg',
    mobileImage: undefined,
    imageClass: 'image-person',
    mobileHidden: false,
  },
] as const

const dotCount = 4
const autoplayDelay = 3200
const resumeDelay = 3200
const carouselCopies = [0, 1, 2] as const
const dragThreshold = 5

function getCycle(viewport: HTMLDivElement) {
  const middleFirst = viewport.querySelector<HTMLElement>(
    '[data-carousel-copy="1"]'
  )
  const endFirst = viewport.querySelector<HTMLElement>(
    '[data-carousel-copy="2"]'
  )
  const gutter =
    Number.parseFloat(getComputedStyle(viewport).scrollPaddingLeft) || 0

  if (!middleFirst || !endFirst) return null

  const start = middleFirst.offsetLeft - gutter
  const end = endFirst.offsetLeft - gutter
  return { start, end, width: end - start }
}

function jumpTo(viewport: HTMLDivElement, left: number) {
  viewport.style.scrollBehavior = 'auto'
  viewport.scrollTo({ left })
  viewport.style.removeProperty('scroll-behavior')
}

function normalizeLoop(viewport: HTMLDivElement) {
  const cycle = getCycle(viewport)
  if (!cycle || cycle.width <= 0) return viewport.scrollLeft

  if (viewport.scrollLeft < cycle.start)
    jumpTo(viewport, viewport.scrollLeft + cycle.width)
  if (viewport.scrollLeft >= cycle.end)
    jumpTo(viewport, viewport.scrollLeft - cycle.width)

  return viewport.scrollLeft
}

function getCardIndex(viewport: HTMLDivElement, position: number) {
  const middleCards = [
    ...viewport.querySelectorAll<HTMLElement>('[data-carousel-copy="1"]'),
  ].filter(card => card.offsetWidth > 0)
  if (!middleCards.length) return 0
  const gutter =
    Number.parseFloat(getComputedStyle(viewport).scrollPaddingLeft) || 0

  const closestIndex = middleCards.reduce((closestIndex, card, index) => {
    const closest = Math.abs(
      middleCards[closestIndex].offsetLeft - gutter - position
    )
    const distance = Math.abs(card.offsetLeft - gutter - position)
    return distance < closest ? index : closestIndex
  }, 0)

  return Number(middleCards[closestIndex].dataset.cardIndex)
}

function getVisibleMiddleCards(viewport: HTMLDivElement) {
  return [
    ...viewport.querySelectorAll<HTMLElement>('[data-carousel-copy="1"]'),
  ].filter(card => card.offsetWidth > 0)
}

function getInitialVisibleIndex() {
  return window.matchMedia('(max-width: 767px)').matches ? 2 : 1
}

function WhyUsCard({
  id,
  title,
  description,
  image,
  imageClass,
  mobileImage,
  mobileHidden,
  copy,
  cardIndex,
}: (typeof cards)[number] & { copy: number; cardIndex: number }) {
  return (
    <article
      className={`why-us-card why-us-card--${id} ${mobileHidden ? 'mobile-hidden' : ''}`}
      data-carousel-copy={copy}
      data-card-index={cardIndex}
      aria-hidden={copy === 1 ? undefined : true}
    >
      <div className="why-us-card-image">
        <picture>
          {mobileImage ? (
            <source media="(max-width: 767px)" srcSet={mobileImage} />
          ) : null}
          <img className={imageClass} src={image} alt="" draggable={false} />
        </picture>
      </div>
      <div className="why-us-card-overlay" />
      <div className="why-us-card-content">
        <h2>{title}</h2>
        <div className="why-us-card-copy">
          <img src="/holistic/why-us/line.svg" alt="" />
          <p>{description}</p>
        </div>
      </div>
    </article>
  )
}

export function WhyUs() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(false)
  const autoplayTimerRef = useRef<number | undefined>(undefined)
  const resumeTimerRef = useRef<number | undefined>(undefined)
  const scheduleAutoplayRef = useRef<(() => void) | null>(null)
  const dragRef = useRef<{
    axis: 'pending' | 'horizontal' | 'vertical'
    pointerId: number
    startX: number
    startY: number
    startScrollLeft: number
    lastX: number
    lastTime: number
    velocity: number
  } | null>(null)
  const [activeDot, setActiveDot] = useState(0)

  const updateActiveDot = (viewport: HTMLDivElement) => {
    const cycle = getCycle(viewport)
    if (!cycle || cycle.width <= 0) return

    const position =
      viewport.scrollLeft < cycle.start || viewport.scrollLeft >= cycle.end
        ? normalizeLoop(viewport)
        : viewport.scrollLeft
    const visibleCards = getVisibleMiddleCards(viewport)
    const cardIndex = getCardIndex(viewport, position)
    const visibleIndex = visibleCards.findIndex(
      card => Number(card.dataset.cardIndex) === cardIndex
    )
    setActiveDot(
      (visibleIndex - getInitialVisibleIndex() + dotCount) % dotCount
    )
  }

  const handleCardsScroll = (event: UIEvent<HTMLDivElement>) => {
    const viewport = event.currentTarget
    updateActiveDot(viewport)
  }

  const pauseAutoplay = () => {
    pausedRef.current = true
    if (autoplayTimerRef.current) {
      window.clearTimeout(autoplayTimerRef.current)
      autoplayTimerRef.current = undefined
    }
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
  }

  const resumeAutoplay = () => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false
      scheduleAutoplayRef.current?.()
    }, resumeDelay)
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (
      !event.isPrimary ||
      (event.pointerType === 'mouse' && event.button !== 0)
    )
      return

    pauseAutoplay()
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = {
      axis: 'pending',
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startScrollLeft: event.currentTarget.scrollLeft,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    const deltaX = event.clientX - drag.startX
    const deltaY = event.clientY - drag.startY
    if (drag.axis === 'pending') {
      if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) < dragThreshold) return
      drag.axis =
        Math.abs(deltaX) > Math.abs(deltaY) ? 'horizontal' : 'vertical'
      if (drag.axis === 'horizontal')
        event.currentTarget.dataset.dragging = 'true'
    }
    if (drag.axis !== 'horizontal') return

    event.preventDefault()
    const elapsed = Math.max(event.timeStamp - drag.lastTime, 1)
    drag.velocity = (drag.lastX - event.clientX) / elapsed
    drag.lastX = event.clientX
    drag.lastTime = event.timeStamp
    event.currentTarget.scrollLeft = drag.startScrollLeft - deltaX
  }

  const finishDrag = (
    event: ReactPointerEvent<HTMLDivElement>,
    projectVelocity = true
  ) => {
    const viewport = event.currentTarget
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    dragRef.current = null
    delete viewport.dataset.dragging
    if (viewport.hasPointerCapture(event.pointerId))
      viewport.releasePointerCapture(event.pointerId)

    if (drag.axis === 'horizontal') {
      const gutter =
        Number.parseFloat(getComputedStyle(viewport).scrollPaddingLeft) || 0
      const projected =
        viewport.scrollLeft + (projectVelocity ? drag.velocity * 260 : 0)
      const cards = [
        ...viewport.querySelectorAll<HTMLElement>('.why-us-card'),
      ].filter(card => card.offsetWidth > 0)
      const target = cards.reduce<HTMLElement | null>((closest, card) => {
        if (!closest) return card
        return Math.abs(card.offsetLeft - gutter - projected) <
          Math.abs(closest.offsetLeft - gutter - projected)
          ? card
          : closest
      }, null)
      if (target)
        viewport.scrollTo({
          left: target.offsetLeft - gutter,
          behavior: 'smooth',
        })
    }
    resumeAutoplay()
  }

  const handleDotClick = (dotIndex: number) => {
    const viewport = viewportRef.current
    if (!viewport) return

    pauseAutoplay()

    const gutter =
      Number.parseFloat(getComputedStyle(viewport).scrollPaddingLeft) || 0
    const position = viewport.scrollLeft
    const visibleCards = getVisibleMiddleCards(viewport)
    const initialIndex = getInitialVisibleIndex()
    const targetCard =
      visibleCards[(initialIndex + dotIndex) % visibleCards.length]
    const targetCardIndex = Number(targetCard?.dataset.cardIndex)
    const candidates = [
      ...viewport.querySelectorAll<HTMLElement>('[data-card-index]'),
    ]
      .filter(card => card.offsetWidth > 0)
      .filter(card => Number(card.dataset.cardIndex) === targetCardIndex)
      .map(card => ({
        left: card.offsetLeft - gutter,
        distance: Math.abs(card.offsetLeft - gutter - position),
      }))

    const target = candidates.reduce<{ left: number; distance: number } | null>(
      (closest, candidate) => {
        if (!closest) return candidate
        if (candidate.distance < closest.distance) return candidate
        if (
          candidate.distance === closest.distance &&
          candidate.left > position &&
          closest.left <= position
        ) {
          return candidate
        }
        return closest
      },
      null
    )

    if (target && target.distance > 1) {
      viewport.scrollTo({ left: target.left, behavior: 'smooth' })
    }
    resumeAutoplay()
  }

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    let initialized = false
    const syncCarousel = () => {
      const cycle = getCycle(viewport)
      if (!cycle || cycle.width <= 0) return

      if (!initialized) {
        const visibleCards = getVisibleMiddleCards(viewport)
        const initialCard = visibleCards[getInitialVisibleIndex()]
        const gutter =
          Number.parseFloat(getComputedStyle(viewport).scrollPaddingLeft) || 0
        jumpTo(
          viewport,
          initialCard ? initialCard.offsetLeft - gutter : cycle.start
        )
        initialized = true
      }
      updateActiveDot(viewport)
    }

    window.addEventListener('resize', syncCarousel)
    syncCarousel()

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (reduceMotion) {
      return () => window.removeEventListener('resize', syncCarousel)
    }

    const scheduleAutoplay = () => {
      if (pausedRef.current) return
      if (autoplayTimerRef.current)
        window.clearTimeout(autoplayTimerRef.current)

      autoplayTimerRef.current = window.setTimeout(() => {
        autoplayTimerRef.current = undefined
        if (pausedRef.current) return

        const cycle = getCycle(viewport)
        if (!cycle || cycle.width <= 0) {
          scheduleAutoplay()
          return
        }

        const gutter =
          Number.parseFloat(getComputedStyle(viewport).scrollPaddingLeft) || 0
        const position = viewport.scrollLeft
        const nextCard = [
          ...viewport.querySelectorAll<HTMLElement>('.why-us-card'),
        ]
          .filter(card => card.offsetWidth > 0)
          .find(card => card.offsetLeft - gutter > position + 1)

        viewport.scrollTo({
          left: nextCard ? nextCard.offsetLeft - gutter : cycle.end,
          behavior: 'smooth',
        })
        scheduleAutoplay()
      }, autoplayDelay)
    }

    scheduleAutoplayRef.current = scheduleAutoplay
    scheduleAutoplay()

    return () => {
      window.removeEventListener('resize', syncCarousel)
      if (autoplayTimerRef.current)
        window.clearTimeout(autoplayTimerRef.current)
      scheduleAutoplayRef.current = null
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    }
  }, [])

  return (
    <section className="why-us" id="why-us" aria-labelledby="why-us-title">
      <header className="why-us-header">
        <h1 id="why-us-title">
          <span>What Makes </span>
          <span className="why-us-accent">HolisticVN</span>
          <span> Different</span>
        </h1>
        <p>
          We’re not just another care provider. We’re a community of people who
          believe that everyone deserves to enjoy life, every single day
        </p>
      </header>

      <div className="why-us-cards-shell">
        <div
          className="why-us-cards-viewport"
          role="region"
          aria-label="Why us cards"
          tabIndex={0}
          ref={viewportRef}
          onScroll={handleCardsScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={event => finishDrag(event, false)}
          onLostPointerCapture={event => finishDrag(event, false)}
        >
          <div className="why-us-cards">
            {carouselCopies.flatMap(copy =>
              cards.map((card, cardIndex) => (
                <WhyUsCard
                  key={`${copy}-${card.id}`}
                  {...card}
                  cardIndex={cardIndex}
                  copy={copy}
                />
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
              onClick={() => handleDotClick(index)}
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
