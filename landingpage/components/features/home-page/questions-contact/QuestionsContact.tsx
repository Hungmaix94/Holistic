'use client';

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Header from './Header';
import QuestionItem from './QuestionItem';
import { QUESTIONS_CONTACT_DATA } from './constants';
import { DotIcon } from '../../../assets/icon';

export default function QuestionsContact() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start' }, 
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );
  
  const [activeIndex, setActiveIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  const handleDotClick = (index: number) => {
    if (emblaApi) {
      emblaApi.scrollTo(index);
    }
  };

  return (
    <section className="w-full py-base-vertical px-base-pading md:px-base-s lg:px-base-7xl xl:px-base-pading bg-static-background-secondary rounded-tr-2xl md:rounded-tr-xl lg:rounded-tr-2xl overflow-hidden">
      <div className="flex flex-col gap-base-7xl w-full mx-auto">
        <Header />
        
        <div className="w-full flex flex-col gap-base-4xl">
          {/* Slider Viewport (Embla) */}
          <div className="overflow-hidden" ref={emblaRef}>
            {/* Slider Container */}
            <div className="flex">
              {QUESTIONS_CONTACT_DATA.map((item, index) => (
                <div 
                  key={item.id} 
                  className="w-full md:w-[85%] shrink-0 min-w-0 mr-10"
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
          <div className="flex justify-center gap-base-2xs">
            {QUESTIONS_CONTACT_DATA.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`transition-colors flex items-center justify-center ${
                  index === activeIndex 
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
