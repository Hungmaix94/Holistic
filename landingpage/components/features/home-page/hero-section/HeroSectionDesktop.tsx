'use client'
import React from 'react'
import EllipseShape from '@/components/assets/shape/EllipseShape'
import HeroBannerText from './items/HeroBannerText'
import HeroStats from './items/HeroStats'
import HeroBackground from '@/components/assets/background/HeroBackground'
import BannerBackground from '@/components/assets/background/BannerBackground'

export default function HeroSectionDesktop() {
  
  return (
    <div className="relative w-full max-h-fit overflow-hidden" >
      {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <HeroBackground
            className="h-full w-full object-cover object-top"
            preserveAspectRatio="xMidYMin slice"
          />
        </div>
      <section
        aria-label="HolisticVN Hero Banner"
        className="@container container  mx-auto relative flex  flex-col justify-end  h-[calc(1215/1440_*_100vw)] w-full"
      >
        {/* Background Image */}
        <div className="absolute z-0  
          left-0 right-0  bottom-[calc(700/1440*100vw_-_455/1440*100cqi)]
          aspect-1400/910 w-100cqi">
          <BannerBackground
            className="h-full w-full object-cover object-top"
            preserveAspectRatio="xMidYMin slice"
          />
        </div>

        {/* Ellipse moved to hero section level */}
        <div 
          className="absolute left-1/2 -translate-x-1/2 z-0 aspect-[1954/951] h-[calc(951/1440_*_100vw)]"
          style={{ top: 'calc(555/1440 * 100vw)' }}
        >
          <EllipseShape className="w-full h-full text-static-background-primary" />
        </div>

        {/* Banner Container */}
        <div className="absolute bottom-0 flex w-full flex-col items-center
          xl:px-base-pading-2 lg:px-base-3xl md:px-base-xl pt-0
          gap-base-3xl lg:gap-base-5xl xl:gap-base-7xl  
          md:pb-[calc(121/1440_*_100vw)]  z-1">
          <HeroBannerText />
          <HeroStats />
        </div>
      </section>
    </div>
  )
}
