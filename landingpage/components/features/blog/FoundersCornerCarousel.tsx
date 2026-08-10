'use client'

import React, { useState, useEffect } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { BlogCard } from './BlogCard'
import { DotIcon } from '../../assets/icon'
import type { BlogData } from '../../../api/blog.api'

interface FoundersCornerCarouselProps {
  blogs: BlogData[]
}

export function FoundersCornerCarousel({ blogs }: FoundersCornerCarouselProps) {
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
    emblaApi.scrollTo(index)
  }

  // Duplicate slides if fewer than 4 to ensure smooth infinite loop on desktop
  const displayBlogs =
    blogs.length > 0 && blogs.length < 4 ? [...blogs, ...blogs] : blogs

  return (
    <div className="gap-base-4xl flex w-full flex-col">
      <div className="w-full overflow-hidden" ref={emblaRef}>
        <div className="-ml-4 flex md:-ml-6">
          {displayBlogs.map((blog, index) => (
            <div
              key={`${blog.id}-${index}`}
              className="min-w-0 flex-[0_0_100%] shrink-0 pl-4 md:flex-[0_0_33.333333%] md:pl-6"
            >
              <BlogCard blog={blog} />
            </div>
          ))}
        </div>
      </div>

      <div className="gap-base-2xs flex justify-center">
        {blogs.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`flex items-center justify-center transition-colors ${
              index === activeIndex % blogs.length
                ? 'text-brand-color-h4-main'
                : 'text-global-colors-neutral-80'
            }`}
          >
            <DotIcon />
          </button>
        ))}
      </div>
    </div>
  )
}
