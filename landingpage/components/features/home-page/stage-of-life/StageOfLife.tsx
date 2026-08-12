'use client'
import React, { useState } from 'react'
import ImageFrame from './ImageFrame'
import ServicesList from './ServicesList'

export default function StageOfLife() {
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  return (
    <section
      id="service"
      aria-labelledby="service-title"
      className="py-base-vertical px-base-pading md:px-base-s lg:px-base-7xl xl:px-base-pading bg-static-background-secondary w-full overflow-hidden rounded-tr-2xl md:rounded-tr-xl lg:rounded-tr-2xl"
    >
      <div className="gap-base-7xl @container container mx-auto flex w-full flex-col">
        <div className="flex flex-col items-center text-center">
          <h2 id="service-title" className="text-heading-h3">
            <span className="text-static-content-dark">Care for Every</span>{' '}
            <br className="md:hidden" />
            <span className="text-static-content-brand-1">Stage of Life</span>
          </h2>
          <p className="text-paragraph-p text-static-content-secondary mt-4 font-normal">
            From children to seniors, we provide thoughtful,{' '}
            <br className="md:hidden" />
            person-centred care that focuses on joy,
            <br className="hidden md:block lg:hidden" /> connection,{' '}
            <br className="md:hidden lg:block" />
            and meaningful everyday moments
          </p>
        </div>

        {/* 
          Layout:
          - Mobile: ServicesList first, ImageFrame second (DOM order handles this with order classes)
          - Desktop (md+): ImageFrame on the left (450/1170 width), ServicesList on the right
        */}
        <div className="gap-base-3xl pt-base-4xl px-base-3xl flex w-full flex-col md:flex-row md:justify-between md:gap-0 md:p-0">
          <div className="order-2 w-full md:order-1 md:w-[calc(450/1170*100%)]">
            <ImageFrame activeImageIndex={activeImageIndex} />
          </div>
          <div className="order-1 w-full md:order-2 md:w-[calc(600/1170*100%)]">
            <ServicesList onActiveChange={setActiveImageIndex} />
          </div>
        </div>
      </div>
    </section>
  )
}
