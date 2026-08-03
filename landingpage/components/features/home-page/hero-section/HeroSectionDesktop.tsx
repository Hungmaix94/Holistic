import React from 'react';
import HeroEllipse from './items/HeroEllipse';
import HeroBannerText from './items/HeroBannerText';
import HeroStats from './items/HeroStats';
import DesktopImageContainerBackground from '@/components/assets/background/DesktopImageContainerBackground';

export default function HeroSectionDesktop() {
  return (
    <section 
      aria-label="HolisticVN Hero Banner" 
      className="relative w-full aspect-1440/1215 overflow-hidden flex flex-col justify-end"
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 w-full h-full">
        <DesktopImageContainerBackground 
          className="w-full h-full object-cover object-top" 
          preserveAspectRatio="xMidYMin slice"
        />
      </div>

      {/* Ellipse moved to hero section level */}
      <HeroEllipse style={{ top: 'calc(555/1215 * 100%)' }} />

      {/* Banner Container */}
      <div className="absolute bottom-0 w-full flex flex-col items-center pt-20 pb-16 px-base-pading-2 md:px-base-7xl gap-base-3xl lg:pt-32 lg:pb-28 lg:gap-base-5xl xl:pt-50.75 xl:pb-50 xl:gap-base-7xl">
        <HeroBannerText />
        <HeroStats />
      </div>
    </section>
  );
}
