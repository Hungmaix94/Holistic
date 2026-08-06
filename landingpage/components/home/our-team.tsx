'use client'

import { useLayoutEffect, useRef, useState, type UIEvent } from 'react'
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

const initialIndex = 0

export function OurTeam() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const initialScrollFramesRef = useRef<number[]>([])
  const isInitializingRef = useRef(false)
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const { isDragging, ...dragEvents } = useHorizontalDrag()

  useLayoutEffect(() => {
    if (!window.matchMedia('(max-width: 1023px)').matches) return

    const viewport = viewportRef.current
    const card =
      viewport?.querySelectorAll<HTMLElement>('[data-team-card]')[initialIndex]
    if (!viewport || !card) return

    const targetOffset =
      card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2
    isInitializingRef.current = true
    setActiveIndex(initialIndex)
    viewport.scrollLeft = Math.max(
      0,
      Math.min(targetOffset, viewport.scrollWidth - viewport.clientWidth)
    )

    const firstFrame = window.requestAnimationFrame(() => {
      const secondFrame = window.requestAnimationFrame(() => {
        isInitializingRef.current = false
        initialScrollFramesRef.current = []
      })
      initialScrollFramesRef.current = [secondFrame]
    })
    initialScrollFramesRef.current = [firstFrame]

    return () => {
      isInitializingRef.current = false
      initialScrollFramesRef.current.forEach(frame =>
        window.cancelAnimationFrame(frame)
      )
      initialScrollFramesRef.current = []
    }
  }, [])

  const syncActiveIndex = (viewport: HTMLDivElement) => {
    const centre = viewport.scrollLeft + viewport.clientWidth / 2
    const cards = [
      ...viewport.querySelectorAll<HTMLElement>('[data-team-card]'),
    ]
    const nearest = cards.reduce(
      (current, card, index) =>
        Math.abs(card.offsetLeft + card.offsetWidth / 2 - centre) <
        Math.abs(
          cards[current].offsetLeft + cards[current].offsetWidth / 2 - centre
        )
          ? index
          : current,
      0
    )
    setActiveIndex(nearest)
  }

  const scrollToCard = (index: number) => {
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
  }

  return (
    <section
      className={styles.section}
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
          making a difference in people’s lives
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
                <img
                  data-visual-role="image"
                  src={card.image}
                  alt=""
                  draggable={false}
                />
                <h3>{card.title}</h3>
                <p>
                  {card.role}.
                  <br />
                  Bằng cấp: {card.qualifications}.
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
              <img
                src={
                  index === activeIndex
                    ? '/holistic/our-team/dot-selected.svg'
                    : '/holistic/our-team/dot-default.svg'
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
