'use client'

import { useRef, useState, type UIEvent } from 'react'

const cards = [
  {
    image: '/holistic/our-team/team-1.png',
    title: 'Vietnamese Values',
    description: 'Deep respect, warmth, and family-oriented',
  },
  {
    image: '/holistic/our-team/team-2.png',
    title: 'Vietnamese Values',
    description: 'Deep respect, warmth, and family-oriented',
  },
  {
    image: '/holistic/our-team/team-3.png',
    title: 'Vietnamese Values',
    description: 'Deep respect, warmth, and family-oriented',
  },
] as const

export function OurTeam() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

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
      className="our-team"
      id="our-team"
      aria-labelledby="our-team-title"
    >
      <header className="our-team-header">
        <h2 id="our-team-title">
          <span>Meet the </span>
          <span className="our-team-accent">Heart</span>
          <span className="our-team-mobile-accent"> of HolisticVN</span>
        </h2>
        <p>
          Our team brings together expertise, warmth, and a genuine passion for
          making a difference in people’s lives
        </p>
      </header>

      <div className="our-team-cards-shell">
        <div
          className="our-team-cards-viewport"
          ref={viewportRef}
          role="region"
          aria-label="Our team"
          onScroll={(event: UIEvent<HTMLDivElement>) =>
            syncActiveIndex(event.currentTarget)
          }
        >
          <div className="our-team-cards">
            {cards.map(card => (
              <article
                className="our-team-card"
                data-team-card
                key={card.image}
              >
                <img src={card.image} alt="" />
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="our-team-pagination" aria-label="Team card position">
          {cards.map((card, index) => (
            <button
              aria-current={index === activeIndex ? 'true' : undefined}
              aria-label={`Show team card ${index + 1}`}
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
