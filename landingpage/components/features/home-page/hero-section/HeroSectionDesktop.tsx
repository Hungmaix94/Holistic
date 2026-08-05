import React from 'react'
import HeroEllipse from './items/HeroEllipse'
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
        className="@container container  mx-auto relative flex aspect-1440/1215 w-full flex-col justify-end "
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0 h-full w-full">
          <BannerBackground
            className="h-full w-full object-cover object-top"
            preserveAspectRatio="xMidYMin slice"
          />
        </div>

        {/* Ellipse moved to hero section level */}
        <HeroEllipse style={{ top: 'calc(555/1215 * 100%)' }} />

        {/* Banner Container */}
        <div className="px-base-pading-2 md:px-base-7xl gap-base-3xl lg:gap-base-5xl xl:gap-base-7xl absolute bottom-0 flex w-full flex-col items-center pt-20 pb-16 lg:pt-32 lg:pb-28 xl:pt-50.75 xl:pb-50 z-1">
          <HeroBannerText />
          <HeroStats />
        </div>
      </section>
    </div>
  )
}
