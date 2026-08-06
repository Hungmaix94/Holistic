import React from 'react';
import { ImageWithFallback } from './ImageWithFallback';

interface BlogCardProps {
  blog: {
    id: number;
    thumbnail: string;
    title: string;
    contentPreview: string;
    publishDate: string;
  };
}

export const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
  return (
    <div className="w-full flex flex-row md:flex-col gap-base-m-base md:gap-2.5">
      {/* Thumbnail */}
      <div className="relative shrink-0 w-[45.93%] md:w-full aspect-[166.74/109] md:aspect-335/219">
        <ImageWithFallback 
          src={blog.thumbnail} 
          alt="Blog thumbnail" 
          fill 
          className="object-cover rounded-xs md:rounded-[12px] md:rounded-tr-[45px] lg:rouded-tr-[60px] xl:rounded-tr-[80px]" 
        />
      </div>

      {/* Information */}
      <div className="flex flex-col justify-center md:justify-start md:px-base-s items-start gap-base-xs md:gap-2.5 ">
        <h3 
          className="text-subheading-sh3 text-static-content-dark 
          md:text-subheading-sh3 md:text-static-content-secondary text-line-height-130
          line-clamp-3 md:line-clamp-2"
          dangerouslySetInnerHTML={{ __html: blog.title }}
        />
        <p className="text-paragraph-p text-static-content-teritary
        md:text-caption-c1 text-line-height-150
        ">{blog.publishDate}</p>
      </div>
    </div>
  );
};
