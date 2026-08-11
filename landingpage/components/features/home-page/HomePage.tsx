import React from 'react'
import HeroSectionMobile from './hero-section/HeroSectionMobile'
import { BlogHighlight } from './blog-highlight/BlogHighlight'
import { blogHighlightSection, blogPosts } from './blog-highlight/constants'
import HeroSectionDesktop from './hero-section/HeroSectionDesktop'
import { StageOfLife } from './stage-of-life'
import QuestionsContact from './questions-contact'
import RatingsSection from './ratings-section/RatingsSection'
import { WhyUs } from '@/components/home/why-us'
import { OurTeam } from '@/components/home/our-team'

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

      {/* Why Us Section */}
      <div className="mb-50 w-full">
        <WhyUs />
      </div>

      {/* Stage Of Life Section */}
      <div className="z-1 w-full">
        <StageOfLife />
      </div>

      {/* Our Team Section */}
      <div className="w-full">
        <OurTeam />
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
        <BlogHighlight section={blogHighlightSection} blogs={blogPosts} />
      </div>
    </div>
  )
}
