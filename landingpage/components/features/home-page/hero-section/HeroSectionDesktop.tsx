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
      <div className="absolute bottom-0 w-full flex flex-col items-center pb-30.25 px-base-pading-2 gap-base-7xl">
        <HeroBannerText />
        <HeroStats />
      </div>
    </section>
  );
}
