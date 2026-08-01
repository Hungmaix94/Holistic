import React from 'react';
import HeroSectionMobile from './hero-section/HeroSectionMobile';
import HeroSectionDesktop from './hero-section/HeroSectionDesktop';
import { StageOfLife } from './stage-of-life';

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col pt-[53px] md:pt-[84px]">
      {/* Hero Section */}
      <div className="w-full">
        {/* Mobile View */}
        <div className="block md:hidden">
          <HeroSectionMobile />
        </div>
        {/* Desktop View */}
        <div className="hidden md:block">
          <HeroSectionDesktop />
        </div>
      </div>

      {/* Stage Of Life Section */}
      <div className="w-full mt-10">
        <StageOfLife />
      </div>

    </div>
  );
}
