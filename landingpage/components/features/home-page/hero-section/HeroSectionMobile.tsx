import React from 'react'
import ImageContainerBackground from '@/components/assets/background/ImageContainerBackground'
import HeroStats from './items/HeroStats'
import HeroEllipse from './items/HeroEllipse'
import HeroBannerText from './items/HeroBannerText'

export default function HeroSectionMobile() {
  return (
    // Dùng thẻ <section> thay cho <div> để báo cho bot tìm kiếm đây là một vùng nội dung riêng biệt.
    // aria-label giúp trình đọc màn hình hiểu rõ hơn.
    <section
      aria-label="HolisticVN Hero Banner"
      className="relative flex aspect-393/1215 w-full flex-col justify-end overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <ImageContainerBackground
          className="h-full w-full object-cover object-top"
          preserveAspectRatio="xMidYMin slice"
        />
      </div>

      {/* Banner Container */}
      <div className="py-base-vertical px-base-pading-2 absolute bottom-0 flex w-full flex-col items-center">
        <HeroEllipse className="top-0" />
        <div className="@container container mx-auto flex w-full flex-col gap-7.5">
          <HeroBannerText />
          <HeroStats />
        </div>
      </div>
    </section>
  )
}
