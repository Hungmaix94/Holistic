'use client'
import React from 'react'
import EllipseShape from '@/components/assets/shape/EllipseShape'
import HeroBannerText from './items/HeroBannerText'
import HeroStats from './items/HeroStats'
import HeroBackground from '@/components/assets/background/HeroBackground'
import BannerBackground from '@/components/assets/background/BannerBackground'

export default function HeroSectionDesktop() {
  return (
    <div className="relative max-h-fit w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <HeroBackground
          className="h-full w-full object-cover object-top"
          preserveAspectRatio="xMidYMin slice"
        />
      </div>
      <section
        aria-label="HolisticVN Hero Banner"
        className="relative flex h-[calc(1215/1440_*_100vw)] w-full flex-col justify-end"
      >
        {/* The banner art is sized in container-query units off the capped
            container; the copy below is not, because the design measures its
            padding from the viewport edge. */}
        <div className="@container relative container mx-auto flex h-full w-full flex-col justify-end">
          {/* Background Image */}
          <div className="w-100cqi absolute right-0 bottom-[calc(700/1440*100vw_-_455/1440*100cqi)] left-0 z-0 aspect-1400/910">
            <BannerBackground
              className="h-full w-full object-cover object-top"
              preserveAspectRatio="xMidYMin slice"
            />
          </div>

          {/* Ellipse moved to hero section level */}
          <div
            className="absolute left-1/2 z-0 aspect-[1954/951] h-[calc(951/1440_*_100vw)] -translate-x-1/2"
            style={{ top: 'calc(555/1440 * 100vw)' }}
          >
            <EllipseShape className="text-static-background-primary h-full w-full" />
          </div>
        </div>

        {/* Banner Container */}
        <div className="xl:px-base-pading-2 lg:px-base-3xl md:px-base-xl gap-base-3xl lg:gap-base-5xl xl:gap-base-7xl absolute bottom-0 z-1 flex w-full flex-col items-center pt-0 md:pb-[calc(121/1440_*_100vw)]">
          <HeroBannerText />
          <HeroStats />
        </div>
      </section>
    </div>
  )
}
