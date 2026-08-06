'use client'

import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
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
    description: "Happiness isn't optional, it's central to everything we do",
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
const carouselCopies = [0, 1, 2, 3, 4] as const
const dragThreshold = 5
const flickVelocity = 0.25

const modulo = (value: number, divisor: number) =>
  ((value % divisor) + divisor) % divisor

const floorDiv = (value: number, divisor: number) => Math.floor(value / divisor)

export function WhyUs() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const geometryRef = useRef({
    cycle: 0,
    points: [] as number[],
    alignment: 0,
    origin: 0,
  })
  const positionRef = useRef(0)
  const logicalIndexRef = useRef(0)
  const frameRef = useRef<number | undefined>(undefined)
  const autoplayTimerRef = useRef<number | undefined>(undefined)
  const resumeTimerRef = useRef<number | undefined>(undefined)
  const moveToRef = useRef<(index: number) => void>(() => {})
  const scheduleAutoplayRef = useRef<() => void>(() => {})
  const pausedRef = useRef(false)
  const interactionRef = useRef<{
    axis: 'horizontal' | 'vertical' | null
    pointerId: number
    position: number
    startX: number
    startY: number
    lastX: number
    lastTime: number
    velocity: number
  } | null>(null)
  const [activeDot, setActiveDot] = useState(0)
  const [activeCardIndex, setActiveCardIndex] = useState(1)

  const applyPosition = useCallback((position: number) => {
    const viewport = viewportRef.current
    const track = trackRef.current
    const { alignment, cycle, origin } = geometryRef.current
    if (!viewport || !track || !cycle) return
    positionRef.current = position
    track.style.transform = `translate3d(${alignment - origin - 2 * cycle - modulo(position, cycle)}px, 0, 0)`
    viewport.dataset.logicalPosition = String(position)
  }, [])

  const positionForIndex = useCallback((index: number) => {
    const { cycle, points } = geometryRef.current
    if (!cycle || !points.length) return positionRef.current
    const cardIndex = modulo(index + 1, points.length)
    return floorDiv(index + 1, points.length) * cycle + points[cardIndex]
  }, [])

  const nearestIndex = useCallback((position: number) => {
    const { cycle, points } = geometryRef.current
    if (!cycle || !points.length) return logicalIndexRef.current
    const cycleAtPosition = Math.floor(position / cycle)
    let nearest = logicalIndexRef.current
    let nearestDistance = Number.POSITIVE_INFINITY
    for (
      let copy = cycleAtPosition - 1;
      copy <= cycleAtPosition + 1;
      copy += 1
    ) {
      points.forEach((point, cardIndex) => {
        const index = copy * points.length + cardIndex - 1
        const distance = Math.abs(copy * cycle + point - position)
        if (distance < nearestDistance) {
          nearest = index
          nearestDistance = distance
        }
      })
    }
    return nearest
  }, [])

  const stopAnimation = useCallback(() => {
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
    frameRef.current = undefined
    viewportRef.current?.removeAttribute('data-inertia')
  }, [])

  const pauseAutoplay = useCallback(() => {
    pausedRef.current = true
    if (autoplayTimerRef.current) window.clearTimeout(autoplayTimerRef.current)
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
  }, [])

  const resumeAutoplay = useCallback(() => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false
      scheduleAutoplayRef.current()
    }, resumeDelay)
  }, [])

  const finishAt = useCallback((index: number) => {
    logicalIndexRef.current = index
    setActiveDot(modulo(index, dotCount))
    setActiveCardIndex(modulo(index + 1, cards.length))
    viewportRef.current?.setAttribute('data-logical-index', String(index))
  }, [])

  const moveTo = useCallback(
    (index: number, from = positionRef.current) => {
      const viewport = viewportRef.current
      const target = positionForIndex(index)
      if (!viewport) return
      stopAnimation()
      const distance = target - from
      if (
        Math.abs(distance) < 1 ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        applyPosition(target)
        finishAt(index)
        return
      }
      viewport.dataset.inertia = 'true'
      const duration = Math.max(140, Math.min(500, Math.abs(distance) * 0.35))
      const started = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(1, (now - started) / duration)
        applyPosition(from + distance * (1 - (1 - progress) ** 3))
        if (progress === 1) {
          applyPosition(target)
          finishAt(index)
          stopAnimation()
          resumeAutoplay()
        } else frameRef.current = requestAnimationFrame(tick)
      }
      frameRef.current = requestAnimationFrame(tick)
    },
    [applyPosition, finishAt, positionForIndex, resumeAutoplay, stopAnimation]
  )

  const scheduleAutoplay = useCallback(() => {
    if (
      pausedRef.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    if (autoplayTimerRef.current) window.clearTimeout(autoplayTimerRef.current)
    autoplayTimerRef.current = window.setTimeout(() => {
      autoplayTimerRef.current = undefined
      if (!pausedRef.current) moveToRef.current(logicalIndexRef.current + 1)
      scheduleAutoplayRef.current()
    }, autoplayDelay)
  }, [])

  useLayoutEffect(() => {
    moveToRef.current = moveTo
    scheduleAutoplayRef.current = scheduleAutoplay
  }, [moveTo, scheduleAutoplay])

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return
    const measure = () => {
      track.style.transform = 'none'
      const middle = [
        ...track.querySelectorAll<HTMLElement>('[data-carousel-copy="2"]'),
      ].filter(card => card.offsetWidth > 0)
      if (!middle.length) return
      const cardStyle = getComputedStyle(middle[0])
      const origin = Number.parseFloat(cardStyle.marginLeft) || 0
      const step =
        middle[0].offsetWidth +
        origin +
        (Number.parseFloat(cardStyle.marginRight) || 0) +
        (Number.parseFloat(getComputedStyle(track).gap) || 0)
      const points = middle.map((_, index) => index * step)
      geometryRef.current = {
        cycle: step * middle.length,
        points,
        origin,
        alignment: window.matchMedia('(max-width: 767px)').matches
          ? (viewport.clientWidth - middle[0].offsetWidth) / 2
          : 0,
      }
      applyPosition(positionForIndex(logicalIndexRef.current))
    }
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    measure()
    scheduleAutoplay()
    return () => {
      observer.disconnect()
      stopAnimation()
      if (autoplayTimerRef.current)
        window.clearTimeout(autoplayTimerRef.current)
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    }
  }, [applyPosition, positionForIndex, scheduleAutoplay, stopAnimation])

  const finishPointer = (
    event: PointerEvent<HTMLDivElement>,
    settle: boolean
  ) => {
    const interaction = interactionRef.current
    if (!interaction || interaction.pointerId !== event.pointerId) return
    interactionRef.current = null
    const viewport = event.currentTarget
    viewport.removeAttribute('data-dragging')
    if (viewport.hasPointerCapture(event.pointerId))
      viewport.releasePointerCapture(event.pointerId)
    if (settle && interaction.axis === 'horizontal') {
      const velocity = Math.max(-4, Math.min(4, interaction.velocity))
      const projected =
        positionRef.current +
        (Math.abs(velocity) >= flickVelocity ? velocity * 260 : 0)
      moveTo(nearestIndex(projected), positionRef.current)
    } else resumeAutoplay()
  }

  const dragEvents = {
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      if (
        !event.isPrimary ||
        (event.pointerType === 'mouse' && event.button !== 0)
      )
        return
      stopAnimation()
      pauseAutoplay()
      interactionRef.current = {
        axis: null,
        pointerId: event.pointerId,
        position: positionRef.current,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastTime: event.timeStamp,
        velocity: 0,
      }
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
      const interaction = interactionRef.current
      if (!interaction || interaction.pointerId !== event.pointerId) return
      const dx = event.clientX - interaction.startX
      const dy = event.clientY - interaction.startY
      if (!interaction.axis) {
        if (Math.abs(dx) < dragThreshold && Math.abs(dy) < dragThreshold) return
        interaction.axis =
          Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical'
        if (interaction.axis === 'horizontal')
          event.currentTarget.dataset.dragging = 'true'
      }
      if (interaction.axis !== 'horizontal') return
      const elapsed = Math.max(1, event.timeStamp - interaction.lastTime)
      interaction.velocity = (interaction.lastX - event.clientX) / elapsed
      interaction.lastX = event.clientX
      interaction.lastTime = event.timeStamp
      event.preventDefault()
      applyPosition(interaction.position - dx)
    },
    onPointerUp: (event: PointerEvent<HTMLDivElement>) =>
      finishPointer(event, true),
    onPointerCancel: (event: PointerEvent<HTMLDivElement>) =>
      finishPointer(event, true),
    onLostPointerCapture: (event: PointerEvent<HTMLDivElement>) =>
      finishPointer(event, false),
  }

  const goTo = (dot: number) => {
    pauseAutoplay()
    moveTo(
      logicalIndexRef.current + dot - modulo(logicalIndexRef.current, dotCount)
    )
  }

  return (
    <section
      className="why-us"
      data-visual-section="why-us"
      id="why-us"
      aria-labelledby="why-us-title"
    >
      <header className="why-us-header">
        <h1 id="why-us-title">
          <span>What Makes </span>
          <span className="why-us-accent">HolisticVN</span>
          <span> Different</span>
        </h1>
        <p>
          We&apos;re not just another care provider. We&apos;re a community of
          people who believe that everyone deserves to enjoy life, every single
          day
        </p>
      </header>
      <div className="why-us-cards-shell">
        <div
          className="why-us-cards-viewport"
          ref={viewportRef}
          role="region"
          aria-label="Why us cards"
          tabIndex={0}
          {...dragEvents}
        >
          <div className="why-us-cards" ref={trackRef}>
            {carouselCopies.flatMap(copy =>
              cards.map((card, cardIndex) => (
                <article
                  key={`${copy}-${card.id}`}
                  className={`why-us-card why-us-card--${card.id} ${card.mobileHidden ? 'mobile-hidden' : ''}`}
                  data-carousel-copy={copy}
                  data-card-id={card.id}
                  data-card-index={cardIndex}
                  data-active={
                    copy === 2 && cardIndex === activeCardIndex
                      ? 'true'
                      : undefined
                  }
                  aria-hidden={copy === 2 ? undefined : true}
                >
                  <div className="why-us-card-image">
                    <picture>
                      {card.mobileImage ? (
                        <source
                          media="(max-width: 767px)"
                          srcSet={card.mobileImage}
                        />
                      ) : null}
                      <img
                        className={card.imageClass}
                        src={card.image}
                        alt=""
                        draggable={false}
                      />
                    </picture>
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
