'use client'

import { useState, useEffect } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import QuestionItem from './QuestionItem'
import { QUESTIONS_CONTACT_DATA } from './constants'
import { DotIcon } from '../../../assets/icon'

// Duplicate slides to ensure smooth infinite loop even with very few items
const ORIGINAL_LENGTH = QUESTIONS_CONTACT_DATA.length
const SLIDES_DATA = Array(10).fill(QUESTIONS_CONTACT_DATA).flat()

export default function QuestionsContact() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start' },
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
    <section
      id="questions"
      className="py-base-vertical bg-static-background-secondary w-full overflow-hidden"
    >
      <div className="gap-base-7xl @container flex w-full flex-col overflow-hidden">
        <div className="px-base-pading md:px-base-s lg:px-base-7xl xl:px-base-pading container mx-auto flex flex-col items-center text-center">
          <h2 className="text-heading-h3">
            <span className="text-static-content-dark">Questions to</span>{' '}
            <span className="text-static-content-brand-1">Contact</span>
          </h2>
          <p className="text-paragraph-p text-static-content-secondary mt-4 font-normal">
            We&#39;re a community of people who believe that
            <br className="md:hidden" /> everyone deserves to enjoy life, every
            single day.
          </p>
        </div>

        <div className="gap-base-4xl flex w-full flex-col">
          {/* Slider Viewport (Embla) */}
          <div
            className="md:px-base-pading overflow-hidden px-10"
            ref={emblaRef}
          >
            {/* Slider Container */}
            <div className="flex">
              {SLIDES_DATA.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="md:mr-base-l mr-10 w-full min-w-0 shrink-0 md:w-max"
                >
                  <QuestionItem
                    title={item.title}
                    content={item.content}
                    imageMobile={item.imageMobile}
                    imageDesktop={item.imageDesktop}
                    index={index}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="gap-base-2xs px-base-pading md:px-base-s lg:px-base-7xl xl:px-base-pading container mx-auto flex justify-center">
            {QUESTIONS_CONTACT_DATA.map((_, index) => (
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
