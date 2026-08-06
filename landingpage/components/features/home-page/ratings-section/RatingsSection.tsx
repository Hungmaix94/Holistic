'use client';

import React, { useState, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Header from './Header';
import RatingItem from './RatingItem';
import { RATINGS_DATA } from './constants';
import { DotIcon } from '../../../assets/icon';

const ORIGINAL_LENGTH = RATINGS_DATA.length;
// Duplicate slides to ensure smooth infinite loop
const SLIDES_DATA = Array(10).fill(RATINGS_DATA).flat();

export default function RatingsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'center' }, 
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );
  
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    
    const onSelect = () => {
      setActiveIndex(emblaApi.selectedScrollSnap());
    };

    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi]);

  const handleDotClick = (index: number) => {
    if (!emblaApi) return;
    const currentSlide = emblaApi.selectedScrollSnap();
    const baseIndex = currentSlide - (currentSlide % ORIGINAL_LENGTH);
    emblaApi.scrollTo(baseIndex + index);
  };

  const activeDotIndex = activeIndex % ORIGINAL_LENGTH;

  return (
    <section className="w-full py-base-vertical bg-static-background-primary overflow-hidden relative">
      <div className="@container container overflow-hidden flex flex-col gap-base-7xl w-full mx-auto">
        {/* Header container with section padding */}
        <div className="px-base-pading md:px-base-s lg:px-base-7xl xl:px-base-pading">
          <Header />
        </div>
        
        {/* Slider spans full width on mobile, but respects section padding on desktop */}
        <div className="w-full flex flex-col gap-base-4xl md:px-base-s lg:px-base-7xl xl:px-base-pading">
          {/* Slider Viewport (Embla) */}
          <div className=" w-full" ref={emblaRef}>
            {/* Slider Container */}
            <div className="flex">
              {SLIDES_DATA.map((item, index) => (
                <div 
                  key={`${item.id}-${index}`} 
                  className="shrink-0 min-w-0 mr-base-3xl"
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
          <div className="flex justify-center gap-base-2xs">
            {RATINGS_DATA.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`transition-colors flex items-center justify-center ${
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
  );
}
