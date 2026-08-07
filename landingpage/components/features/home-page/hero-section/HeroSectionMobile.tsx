import React from 'react';
import ImageContainerBackground from '@/components/assets/background/ImageContainerBackground';
import HeroStats from './items/HeroStats';
import HeroEllipse from './items/HeroEllipse';
import HeroBannerText from './items/HeroBannerText';

export default function HeroSectionMobile() {
  return (
    // Dùng thẻ <section> thay cho <div> để báo cho bot tìm kiếm đây là một vùng nội dung riêng biệt.
    // aria-label giúp trình đọc màn hình hiểu rõ hơn.
    <section 
      aria-label="HolisticVN Hero Banner" 
      className="relative w-full aspect-393/1215 overflow-hidden flex flex-col justify-end"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <ImageContainerBackground 
          className="w-full h-full object-cover object-top" 
          preserveAspectRatio="xMidYMin slice"
        />
      </div>

      {/* Banner Container */}
      <div className="absolute bottom-0 w-full flex flex-col items-center py-base-vertical px-base-pading-2">
        <HeroEllipse className="top-0" />
        <div className="w-full flex flex-col @container container mx-auto gap-7.5">
        <HeroBannerText />  
        <HeroStats />
        </div>
      </div>
    </section>
  );
}
         
