import React from 'react';
import ImageContainerBackground from '@/components/assets/background/ImageContainerBackground';

const HERO_STATS = [
  [
    { value: '5', label: 'Care Services' },
    { value: '98%', label: 'Client & Family Joy Score' }
  ],
  [
    { value: '2', label: 'Locations' },
    { value: '100%', label: 'Certified Carers' }
  ]
];

export default function HeroSectionMobile() {
  return (
    // Dùng thẻ <section> thay cho <div> để báo cho bot tìm kiếm đây là một vùng nội dung riêng biệt.
    // aria-label giúp trình đọc màn hình hiểu rõ hơn.
    <section 
      aria-label="HolisticVN Hero Banner" 
      className="relative w-full aspect-[393/902] overflow-hidden flex flex-col justify-end"
    >
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 w-full h-full">
        <ImageContainerBackground 
          className="w-full h-full object-cover object-top" 
          preserveAspectRatio="xMidYMin slice"
        />
      </div>

      {/* Banner Container */}
      <div className="absolute bottom-0 w-full flex flex-col items-center gap-[30px] py-base-vertical px-base-pading-2">
        {/* Khối elips đóng vai trò làm nền. 
            Tuyệt chiêu ở đây là set height: 100% và KHÓA cứng chiều dọc của đường cong bằng 33.021vw.
            Khi nội dung dài ra, phần cong ở trên vẫn giữ nguyên tỷ lệ 1954x951 hoàn hảo, 
            còn phần dưới sẽ biến thành hình chữ nhật thẳng tắp và lấp kín toàn bộ khoảng trống mà không bị hở đáy!
        */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 shadow-[0_-10px_30px_rgba(0,0,0,0.06)] -z-10"
          style={{ 
            width: '135.694vw', // 1954 / 1440 * 100
            height: '100%', 
            minHeight: '66.041vw', // Đảm bảo tối thiểu bằng tỷ lệ elips ban đầu
            // Bo cong 50% theo chiều ngang, nhưng chiều dọc fix cứng 33.021vw (951 / 1440 / 2 * 100)
            borderRadius: '50% 50% 0 0 / 33.021vw 33.021vw 0 0',
            background: 'var(--color-static-background-primary, #FFF)'
          }}
        />

          

          {/* Text */}
          <h1 className="text-heading-h4 text-center">
            HolisticVN delivers<br />
            dedicated care services that<br />
            truly feel just like family
          </h1>
          
        {/* Div mới có độ cao 256px */}
          <div className="w-full h-fit flex items-center justify-between">
            {HERO_STATS.map((col, colIndex) => (
              <div key={colIndex} className="flex flex-col w-[169px] gap-base-6xl">
                {col.map((stat, statIndex) => (
                  <div key={statIndex} className="w-full h-26 flex flex-col gap-base-l items-center justify-start">
                    <h2 className="text-heading-h2 text-static-content-brand-1">
                      {stat.value}
                    </h2>
                    <p className="text-subheading-sh2 text-static-content-secondary text-center">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
      </div>
    </section>
  );
}
         
