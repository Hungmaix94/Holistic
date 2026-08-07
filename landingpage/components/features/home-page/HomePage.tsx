import React from 'react'
import HeroSectionMobile from './hero-section/HeroSectionMobile'
import { BlogHighlight } from './blog-highlight/BlogHighlight'
import HeroSectionDesktop from './hero-section/HeroSectionDesktop'
import { StageOfLife } from './stage-of-life'
import QuestionsContact from './questions-contact'
import RatingsSection from './ratings-section/RatingsSection'

export default function HomePage() {
  return (
    <div className="relative mx-auto flex min-h-screen w-full flex-col">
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
      <div className="z-1 w-full">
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

      <div className="w-full">
        <BlogHighlight />
      </div>
    </div>
  )
}
