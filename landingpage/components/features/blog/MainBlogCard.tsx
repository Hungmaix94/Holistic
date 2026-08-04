import React from 'react';
import Image from 'next/image';

interface MainBlogCardProps {
  blog: {
    id: number;
    thumbnail: string;
    title: string;
    contentPreview: string;
    publishDate: string;
  };
}

export const MainBlogCard: React.FC<MainBlogCardProps> = ({ blog }) => {
  return (
    <div className="relative w-full bg-transparent group md:h-[530px]">
      
      {/* =========================================
          GIAO DIỆN DESKTOP
          ========================================= */}
      <div className="hidden md:block w-full h-full relative">
        {/* 1. LAYER ẢNH NỀN: Nằm dưới cùng */}
        <div className="absolute inset-0 z-0">
          <Image 
            src={blog.thumbnail} 
            alt="thumbnail" 
            fill 
            className="object-cover transition-transform duration-500 group-hover:scale-105 aspect-309/202" 
            priority
          />
        </div>

        {/* 2. LAYER MASK: Nền trắng sẽ che ảnh, bg-black sẽ đục lỗ hiện ảnh bằng mix-blend-screen */}
        <div className="absolute inset-0 z-10 mix-blend-screen bg-white">
          <div className="w-full h-full relative flex flex-row">
            
            {/* Div 1: Góc trên trái, vùng lớn */}
            <div className="absolute top-0 left-0 h-[400px] w-[600px] bg-black"></div>
            
            {/* Div 2: Phần bên trái */}
            <div className="w-[500px] h-full bg-black rounded-xs"></div>
            
            {/* Div 3: Phần flex col bên phải */}
            <div className="flex flex-col flex-1">
              <div className="h-[367px] w-full bg-black rounded-xs rounded-tr-xl"></div>
              {/* Phần còn lại màu trắng để che ảnh tạo khoảng trống cho Info Card */}
              <div className="flex-1 bg-white"></div>
            </div>

          </div>
        </div>

        {/* 3. LAYER CONTENT: Chứa Info Card góc dưới phải */}
        <div className="relative z-20 w-full h-full pointer-events-none">
          <div className="absolute bottom-0 right-0 w-[670px] bg-white rounded-m p-base-2xl flex flex-col gap-base-l pointer-events-auto">
            <h5 
              className="text-heading-h5 text-static-content-dark m-0"
              dangerouslySetInnerHTML={{ __html: blog.title }}
            />
            <p className="text-subheading-sh4 text-static-content-secondary line-clamp-2 m-0">
              {blog.contentPreview}
            </p>
            <p className="uppercase text-paragraph-m text-static-content-teritary m-0">
              {blog.publishDate}
            </p>
          </div>
        </div>
      </div>

      {/* =========================================
          GIAO DIỆN MOBILE 
          ========================================= */}
      <div className="flex flex-col gap-base-l md:hidden w-full mx-[15px] max-w-[calc(100%-30px)] relative z-20">
        {/* Ảnh */}
        <div className="relative w-full aspect-[309/202] rounded-xs rounded-tr-xl overflow-hidden">
          <Image src={blog.thumbnail} alt="thumbnail" fill className="object-cover" priority />
        </div>

        {/* Info Div */}
        <div className="flex flex-col px-base-l gap-base-l">
          <div className="flex flex-col gap-base-3xs">
            <h5 
              className="text-heading-h5 text-static-content-dark m-0"
              dangerouslySetInnerHTML={{ __html: blog.title }}
            />
            <p className="text-subheading-sh4 text-static-content-secondary line-clamp-2 m-0">
              {blog.contentPreview}
            </p>
          </div>
          <p className="uppercase text-static-content-teritary text-paragraph-m m-0">
            {blog.publishDate}
          </p>
        </div>
      </div>

    </div>
  );
};
