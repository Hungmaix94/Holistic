'use client'

import React, { useState, useEffect } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import RatingItem from './RatingItem'
import { RATINGS_DATA } from './constants'
import { DotIcon } from '../../../assets/icon'

const ORIGINAL_LENGTH = RATINGS_DATA.length
// Duplicate slides to ensure smooth infinite loop
const SLIDES_DATA = Array(10).fill(RATINGS_DATA).flat()

export default function RatingsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'center' },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  )

  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => {
      setActiveIndex(emblaApi.selectedScrollSnap())
    }

    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)

    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi])

  const handleDotClick = (index: number) => {
    if (!emblaApi) return
    const currentSlide = emblaApi.selectedScrollSnap()
    const baseIndex = currentSlide - (currentSlide % ORIGINAL_LENGTH)
    emblaApi.scrollTo(baseIndex + index)
  }

  const activeDotIndex = activeIndex % ORIGINAL_LENGTH

  return (
    <section className="py-base-vertical bg-static-background-primary relative w-full overflow-hidden">
      <div className="gap-base-7xl mx-auto flex w-full flex-col overflow-hidden">
        {/* Header container with section padding */}
        <div className="@container container mx-auto  px-base-pading md:px-base-s lg:px-base-7xl xl:px-base-pading">
          <div className="gap-base-xs flex flex-col items-center text-center">
            <h2 className="text-heading-h3 text-static-content-dark">
              What our{' '}
              <span className="text-static-content-brand-1">
                Clients Are Saying
              </span>
            </h2>
            <p className="text-paragraph-p text-static-content-secondary max-w-2xl font-normal lg:max-w-none">
              Discover how our personalized support is making a positive
              difference in our community
            </p>
          </div>
        </div>

        {/* Slider spans full width on mobile, but respects section padding on desktop */}
        <div className="gap-base-3xl md:px-base-s lg:px-base-7xl xl:px-base-pading flex w-full flex-col">
          {/* Slider Viewport (Embla) */}
          <div className="w-full" ref={emblaRef}>
            {/* Slider Container */}
            <div className="flex">
              {SLIDES_DATA.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="mr-base-3xl min-w-0 shrink-0"
                >
                  <RatingItem
                    stars={item.stars}
                    comment={item.comment}
                    user={item.user}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="gap-base-2xs flex justify-center">
            {RATINGS_DATA.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`flex items-center justify-center transition-colors ${
                  index === activeDotIndex
                    ? 'text-brand-color-h4-main'
                    : 'text-global-colors-neutral-80'
                }`}
              >
                <DotIcon />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
