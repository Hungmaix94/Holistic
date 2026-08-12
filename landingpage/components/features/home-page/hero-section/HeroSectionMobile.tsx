import React from 'react'
import {
  Mobilebackground,
  MobilebannerBackground,
} from '@/components/assets/background/index'
import HeroStats from './items/HeroStats'
import HeroEllipse from './items/HeroEllipse'
import HeroBannerText from './items/HeroBannerText'

export default function HeroSectionMobile() {
  return (
    // Dùng thẻ <section> thay cho <div> để báo cho bot tìm kiếm đây là một vùng nội dung riêng biệt.
    // aria-label giúp trình đọc màn hình hiểu rõ hơn.
    <section
      aria-label="HolisticVN Hero Banner"
      className="relative flex min-h-[calc(1215/393*100vw)] w-full flex-col justify-end overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 w-full pb-96.75 min-[400px]:pb-75 min-[600px]:pb-62.5">
        <Mobilebackground
          className="aspect-393/808 h-full w-full object-cover object-top"
          preserveAspectRatio="xMidYMin slice"
        />
      </div>
      <div className="absolute inset-0 z-0 flex h-full w-full flex-col justify-end">
        <MobilebannerBackground
          width="100%"
          height="fit-content"
          className="h-fit object-cover object-bottom pb-110 min-[400px]:pb-110 min-[450px]:pb-105 min-[500px]:pb-110 min-[550px]:pb-100"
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
