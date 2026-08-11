'use client'

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type UIEvent,
} from 'react'
import Image from 'next/image'
import { useHorizontalDrag } from './use-horizontal-drag'
import styles from './our-team.module.css'

const cards = [
  {
    image: '/holistic/our-team/team-1.png',
    title: 'Linh Tran (Suzy)',
    role: 'Director / Senior NDIS Support Coordinator',
    qualifications:
      'Dip. Counselling, Dip. Community Services, Cert III Early Childhood Intervention',
  },
  {
    image: '/holistic/our-team/team-2.png',
    title: 'Uyen Bui',
    role: 'Office Manager, Allied Health Assistant kiêm Early Childhood Educator',
    qualifications:
      'Dip. Community Services, Cert III Early Childhood Intervention',
  },
  {
    image: '/holistic/our-team/team-3.png',
    title: 'Nhi Bui (Chillae)',
    role: 'Social Services Manager',
    qualifications: 'Master of Social Work, Bachelor of Social Science',
  },
] as const

const initialIndex = 1
const autoplayDelay = 3200
const carouselQuery = '(max-width: 1024px)'

export function OurTeam() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const isInitializingRef = useRef(false)
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const [isInteracting, setIsInteracting] = useState(false)

  const scrollToCard = useCallback((index: number) => {
    setActiveIndex(index)
    window.requestAnimationFrame(() => {
      const viewport = viewportRef.current
      const card =
        viewport?.querySelectorAll<HTMLElement>('[data-team-card]')[index]
      if (!viewport || !card) return

      viewport.scrollTo({
        left: card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2,
        behavior: 'smooth',
      })
    })
  }, [])

  const { isDragging, ...dragEvents } = useHorizontalDrag({
    onInteractionEnd: () => {
      const viewport = viewportRef.current
      if (viewport) syncActiveIndex(viewport)
      setIsInteracting(false)
    },
    onInteractionStart: () => setIsInteracting(true),
  })

  useLayoutEffect(() => {
    if (!window.matchMedia(carouselQuery).matches) return

    const viewport = viewportRef.current
    if (!viewport) return

    isInitializingRef.current = true
    let frame: number | undefined
    const timer = window.setTimeout(() => {
      const card =
        viewport?.querySelectorAll<HTMLElement>('[data-team-card]')[
          initialIndex
        ]
      if (!card) {
        isInitializingRef.current = false
        return
      }
      const maximumScrollLeft = viewport.scrollWidth - viewport.clientWidth
      if (maximumScrollLeft < card.offsetWidth) return
      const targetOffset =
        card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2
      setActiveIndex(initialIndex)
      viewport.scrollLeft = Math.max(
        0,
        Math.min(targetOffset, maximumScrollLeft)
      )
      frame = window.requestAnimationFrame(() => {
        isInitializingRef.current = false
      })
    }, 0)

    return () => {
      isInitializingRef.current = false
      window.clearTimeout(timer)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (
      isInteracting ||
      !window.matchMedia(carouselQuery).matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    const timer = window.setTimeout(
      () => scrollToCard((activeIndex + 1) % cards.length),
      autoplayDelay
    )
    return () => window.clearTimeout(timer)
  }, [activeIndex, isInteracting, scrollToCard])

  const syncActiveIndex = (viewport: HTMLDivElement) => {
    const centre = viewport.scrollLeft + viewport.clientWidth / 2
    const teamCards = [
      ...viewport.querySelectorAll<HTMLElement>('[data-team-card]'),
    ]
    const nearest = teamCards.reduce(
      (current, card, index) =>
        Math.abs(card.offsetLeft + card.offsetWidth / 2 - centre) <
        Math.abs(
          teamCards[current].offsetLeft +
            teamCards[current].offsetWidth / 2 -
            centre
        )
          ? index
          : current,
      0
    )
    setActiveIndex(nearest)
  }

  return (
    <section
      className={styles.section}
      data-scroll-reveal
      data-visual-section="our-team"
      id="our-team"
      aria-labelledby="our-team-title"
    >
      <header className={styles.header}>
        <h2 id="our-team-title">
          <span>Meet the </span>
          <span className={styles.accent}>Heart</span>
          <span className={styles.mobileAccent}> of HolisticVN</span>
        </h2>
        <p>
          Our team brings together expertise, warmth, and a genuine passion for
          making a difference in people&apos;s lives
        </p>
      </header>

      <div className={styles.cardsShell}>
        <div
          className={styles.cardsViewport}
          data-visual-role="viewport"
          ref={viewportRef}
          role="region"
          aria-label="Our team"
          data-dragging={isDragging ? 'true' : undefined}
          {...dragEvents}
          onScroll={(event: UIEvent<HTMLDivElement>) => {
            if (!isInitializingRef.current) syncActiveIndex(event.currentTarget)
          }}
        >
          <div className={styles.cards} data-visual-role="track">
            {cards.map((card, index) => (
              <article
                className={styles.card}
                data-active={index === activeIndex ? 'true' : undefined}
                data-drag-snap
                data-team-card
                data-visual-role="card"
                key={card.image}
              >
                <Image
                  data-visual-role="image"
                  src={card.image}
                  width={247}
                  height={296}
                  alt=""
                  draggable={false}
                />
                <h3>{card.title}</h3>
                <p className={styles.role}>{card.role}</p>
                <p className={styles.qualifications}>
                  Qualifications: {card.qualifications}
                </p>
              </article>
            ))}
          </div>
        </div>
        <div className={styles.pagination} aria-label="Team card position">
          {cards.map((card, index) => (
            <button
              aria-current={index === activeIndex ? 'true' : undefined}
              aria-label={`Show team card ${index + 1}`}
              data-visual-role="pagination-dot"
              key={card.image}
              onClick={() => scrollToCard(index)}
              type="button"
            >
              <Image
                src={
                  index === activeIndex
                    ? '/holistic/our-team/dot-selected.svg'
                    : '/holistic/our-team/dot-default.svg'
                }
                width={10}
                height={10}
                alt=""
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
