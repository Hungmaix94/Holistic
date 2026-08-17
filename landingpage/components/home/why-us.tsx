'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

const cards = [
  {
    id: 'lifestyle',
    title: 'Lifestyle-First',
    description:
      'We focus on living, not just care. Every service is designed around enjoying life',
    image: '/holistic/why-us/lifestyle-figma.jpg',
    imageClass: 'image-lifestyle',
  },
  {
    id: 'daily',
    title: 'Daily Joy & Fun',
    description: "Happiness isn't optional, it's central to everything we do",
    image: '/holistic/why-us/daily-joy-figma.jpg',
    imageClass: 'image-daily',
  },
  {
    id: 'vietnamese',
    title: 'Vietnamese Values',
    description:
      'Deep respect, warmth, and family-oriented care rooted in culture',
    image: '/holistic/why-us/vietnamese-values.jpg',
    imageClass: 'image-vietnamese',
  },
  {
    id: 'person',
    title: 'Person-Centred',
    description:
      'Individualised support that adapts to your unique needs and goals',
    image: '/holistic/why-us/person-centred-figma.jpg',
    imageClass: 'image-person',
  },
  {
    id: 'autism',
    title: 'Autism-Friendly',
    description: 'Inclusive, neurodiversity-affirming environments for all',
    image: '/holistic/why-us/autism-friendly-figma.png',
    imageClass: 'image-autism',
  },
  {
    id: 'community',
    title: 'Community-Driven',
    description:
      'Local, trusted, and deeply connected to the communities we serve',
    image: '/holistic/why-us/community-driven-figma.jpg',
    imageClass: 'image-community',
  },
] as const

const ORIGINAL_LENGTH = cards.length
const SLIDES_DATA = Array(10).fill(cards).flat()

export function WhyUs() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      breakpoints: {
        '(max-width: 701px)': { align: 'center' },
      },
    },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  )
  const [activeDot, setActiveDot] = useState(0)
  const [activeCardIndex, setActiveCardIndex] = useState(0)

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => {
      const selectedIndex = emblaApi.selectedScrollSnap() % ORIGINAL_LENGTH
      setActiveDot(selectedIndex)
      setActiveCardIndex(selectedIndex)
    }

    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)

    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi])

  const goTo = (index: number) => {
    if (!emblaApi) return
    const currentSlide = emblaApi.selectedScrollSnap()
    const baseIndex = currentSlide - (currentSlide % ORIGINAL_LENGTH)
    emblaApi.scrollTo(baseIndex + index)
  }

  return (
    <section
      className="why-us"
      data-scroll-reveal
      data-visual-section="why-us"
      id="why-us"
      aria-labelledby="why-us-title"
    >
      <header className="why-us-header">
        <h2 id="why-us-title">
          <span>What Makes </span>
          <span className="why-us-accent">HolisticVN</span>
          <span> Different</span>
        </h2>
        <p>
          We&apos;re not just another care provider. We&apos;re a community of
          people who believe that everyone deserves to enjoy life, every single
          day
        </p>
      </header>
      <div className="why-us-cards-shell">
        <div
          className="why-us-cards-viewport"
          ref={emblaRef}
          role="region"
          aria-label="Why us cards"
          tabIndex={0}
        >
          <div className="why-us-cards">
            {SLIDES_DATA.map((card, cardIndex) => (
              <article
                key={`${card.id}-${cardIndex}`}
                className={`why-us-card why-us-card--${card.id}`}
                data-card-id={card.id}
                data-card-index={cardIndex % ORIGINAL_LENGTH}
                data-active={
                  cardIndex % ORIGINAL_LENGTH === activeCardIndex
                    ? 'true'
                    : undefined
                }
              >
                <div className="why-us-card-image">
                  <Image
                    className={card.imageClass}
                    src={card.image}
                    alt=""
                    draggable={false}
                    width={500}
                    height={500}
                  />
                </div>
                <div className="why-us-card-overlay" />
                <div className="why-us-card-content">
                  <h3>{card.title}</h3>
                  <div className="why-us-card-copy">
                    <Image
                      src="/holistic/why-us/line.svg"
                      alt=""
                      width={288}
                      height={1}
                    />
                    <p>{card.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div
          className="why-us-pagination"
          aria-label={`Cards position ${activeDot + 1} of ${cards.length}`}
        >
          {Array.from({ length: cards.length }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to card group ${index + 1}`}
              aria-current={index === activeDot ? 'true' : undefined}
              onClick={() => goTo(index)}
            >
              <Image
                src={
                  index === activeDot
                    ? '/holistic/why-us/dot-selected.svg'
                    : '/holistic/why-us/dot-default.svg'
                }
                alt=""
                width={10}
                height={10}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
