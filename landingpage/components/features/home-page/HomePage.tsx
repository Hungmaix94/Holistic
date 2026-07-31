import React from 'react';
import HeroSectionMobile from './hero-section/HeroSectionMobile';
import HeroSectionDesktop from './hero-section/HeroSectionDesktop';

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col">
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

    </div>
  );
}
