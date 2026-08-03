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
      className="relative w-full aspect-393/902 overflow-hidden flex flex-col justify-end"
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 w-full h-full">
        <ImageContainerBackground 
          className="w-full h-full object-cover object-top" 
          preserveAspectRatio="xMidYMin slice"
        />
      </div>

      {/* Ellipse moved to hero section level */}
      <HeroEllipse style={{ top: 'calc(730/1215 * 100%)' }} />

      {/* Banner Container */}
      <div className="absolute bottom-0 w-full flex flex-col items-center gap-7.5 py-base-vertical px-base-pading-2">
        <HeroBannerText />
        {/* Div mới có độ cao 256px */}
          <HeroStats />
      </div>
    </section>
  );
}
         
