import React from 'react';
import HeroSectionMobile from './hero-section/HeroSectionMobile';
import HeroSectionDesktop from './hero-section/HeroSectionDesktop';
import { StageOfLife } from './stage-of-life';
import QuestionsContact from './questions-contact';
import RatingsSection from './ratings-section/RatingsSection';

export default function HomePage() {
  return (
    <div className="@container container mx-auto relative min-h-screen w-full flex flex-col pt-13.25 md:pt-21 ">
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
      <div className="w-full">
        <StageOfLife />
      </div>

      {/* Questions & Contact Section */}
      <div className="w-full">
        <QuestionsContact />
      </div>

      {/* Rating Section */}
      <div className="w-full">
        <RatingsSection />
      </div>
    </div>
  );
}
