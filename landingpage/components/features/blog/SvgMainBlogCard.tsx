import React from 'react';
import Link from 'next/link';
import { ImageWithFallback } from './ImageWithFallback';
import { InfoCard } from './InfoCard';

interface SvgMainBlogCardProps {
  blog: {
    id: number;
    thumbnail: string;
    title: string;
    contentPreview: string;
    publishDate: string;
    slug?: string;
  };
}

export const SvgMainBlogCard: React.FC<SvgMainBlogCardProps> = ({ blog }) => {
  const W = 1170;
  const H = 530;
  const stepX = 770; 
  const stepY = 408; 
  const r = 20;
  
  const href = `/blogs/${blog.slug || blog.id}`;

  // Hàm tạo CSS Variables cho từng breakpoint
  const getVars = (div2W: number, div3H: number) => {
    const path = `M 0 ${r} A ${r} ${r} 0 0 1 ${r} 0 H ${W - 150} A 150 150 0 0 1 ${W} 150 V ${div3H - r} A ${r} ${r} 0 0 1 ${W - r} ${div3H} H ${stepX + r} A ${r} ${r} 0 0 0 ${stepX} ${div3H + r} V ${stepY - r} A ${r} ${r} 0 0 1 ${stepX - r} ${stepY} H ${div2W + r} A ${r} ${r} 0 0 0 ${div2W} ${stepY + r} V ${H - r} A ${r} ${r} 0 0 1 ${div2W - r} ${H} H ${r} A ${r} ${r} 0 0 1 0 ${H - r} Z`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path d="${path}" fill="black"/></svg>`;
    const maskUrl = `url('data:image/svg+xml,${encodeURIComponent(svg)}')`;
    const infoW = `calc(100% - ${(div2W / W) * 100}%)`;
    const infoH = `calc(100% - ${(div3H / H) * 100}%)`;
    
    return `
      --mask-url: ${maskUrl};
      --info-w: ${infoW};
      --info-h: ${infoH};
    `;
  };

  return (
    <Link href={href} className="relative w-full bg-transparent group block cursor-pointer">
      <style>{`
        .dynamic-blog-card {
          /* Thông số mặc định cho md (768px trở lên) */
          ${getVars(350, 210)}
        }
        
        /* lg: 1024px */
        @container (min-width: 1024px) {
          .dynamic-blog-card {
            ${getVars(430, 260)}
          }
        }
        
        /* xl: 1280px trở lên -> Tỷ lệ mẫu ban đầu */
        @container (min-width: 1280px) {
          .dynamic-blog-card {
            ${getVars(500, 367)}
          }
        }
      `}</style>
      
      {/* =========================================
          GIAO DIỆN DESKTOP
          ========================================= */}
      <div className="hidden md:block w-full relative pb-5 dynamic-blog-card">
        
        {/* Layer 1: Ảnh được cắt bằng Dynamic SVG Mask */}
        <div 
          className="relative w-full"
          style={{
            aspectRatio: `${W}/${H}`,
            maskImage: 'var(--mask-url)',
            maskSize: '100% 100%',
            maskRepeat: 'no-repeat',
            WebkitMaskImage: 'var(--mask-url)',
            WebkitMaskSize: '100% 100%',
            WebkitMaskRepeat: 'no-repeat',
          }}
        >
          <ImageWithFallback 
            src={blog.thumbnail} 
            alt="thumbnail" 
            fill 
            sizes="100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105" 
            priority
            loading="eager"
          />
        </div>

        {/* Layer 2: Info Card tự động khít vào vùng khuyết */}
        <div className="absolute top-0 left-0 w-full pointer-events-none" style={{ aspectRatio: `${W}/${H}` }}>
          <div 
            className="absolute -bottom-5 right-0 z-10 bg-white rounded-m p-base-2xl flex flex-col justify-center pointer-events-auto overflow-hidden" 
            style={{ 
              width: 'var(--info-w)',
              height: 'calc(var(--info-h) + 1.25rem)'
            }}
          >
            <InfoCard blog={blog} />
          </div>
        </div>
      </div>

      {/* =========================================
          GIAO DIỆN MOBILE 
          ========================================= */}
      <div className="flex flex-col gap-base-l md:hidden  relative z-20">
        {/* Ảnh */}
        <div className="relative w-full aspect-309/202 rounded-xs rounded-tr-xl overflow-hidden">
          <ImageWithFallback src={blog.thumbnail} alt="thumbnail" fill sizes="100vw" className="object-cover" priority />
        </div>

        {/* Info Div */}
        <div className="flex flex-col">
          <InfoCard blog={blog} />
        </div>
      </div>

    </Link>
  );
};
