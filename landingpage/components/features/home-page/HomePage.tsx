import React from 'react'
import HeroSectionMobile from './hero-section/HeroSectionMobile'
import { BlogHighlight } from './blog-highlight/BlogHighlight'
import { blogHighlightSection } from './blog-highlight/constants'
import { BlogApi } from '@/api/blog.api'
import HeroSectionDesktop from './hero-section/HeroSectionDesktop'
import { StageOfLife } from './stage-of-life'
import QuestionsContact from './questions-contact'
import RatingsSection from './ratings-section/RatingsSection'
import { WhyUs } from '@/components/home/why-us'
import { OurTeam } from '@/components/home/our-team'

export default async function HomePage() {
  const featuredBlogs = await BlogApi.getFeaturedNews().catch(() => [])

  return (
    <div className="relative mx-auto flex min-h-screen w-full flex-col">
      <div className="w-full" id="about">
        <div className="block md:hidden">
          <HeroSectionMobile />
        </div>
        <div className="hidden md:block">
          <HeroSectionDesktop />
        </div>
      </div>

      <div className="mb-0 w-full md:mb-50">
        <WhyUs />
      </div>

      <div className="z-1 w-full" data-scroll-reveal id="service">
        <StageOfLife />
      </div>

      <div className="w-full">
        <OurTeam />
      </div>

      {/* Questions & Contact Section */}
      <div className="w-full">
        <QuestionsContact />
      </div>

      <div className="w-full" data-scroll-reveal id="client">
        <RatingsSection />
      </div>

      <div className="w-full">
        <BlogHighlight section={blogHighlightSection} blogs={featuredBlogs} />
      </div>
    </div>
  )
}
