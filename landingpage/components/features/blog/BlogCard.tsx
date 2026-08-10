import React from 'react';
import Link from 'next/link';
import { ImageWithFallback } from './ImageWithFallback';

interface BlogCardProps {
  blog: {
    id: number;
    thumbnail: string;
    title: string;
    contentPreview: string;
    publishDate: string;
    slug?: string;
  };
}

export const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
  const href = `/blogs/${blog.slug || blog.id}`;

  return (
    <Link href={href} className="w-full flex flex-row md:flex-col gap-base-m-base md:gap-2.5 group cursor-pointer block">
      {/* Thumbnail */}
      <div className="relative shrink-0 w-[45.93%] md:w-full aspect-[166.74/109] md:aspect-335/219 overflow-hidden rounded-xs md:rounded-[12px] md:rounded-tr-[45px] lg:rouded-tr-[60px] xl:rounded-tr-[80px]">
        <ImageWithFallback 
          src={blog.thumbnail} 
          alt="Blog thumbnail" 
          fill 
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 45vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
      </div>

      {/* Information */}
      <div className="flex flex-col justify-center md:justify-start md:px-base-s items-start gap-base-xs md:gap-2.5 ">
        <h3 
          className="text-subheading-sh3 text-static-content-dark 
          md:text-subheading-sh3 md:text-static-content-secondary leading-[130%]
          line-clamp-3 md:line-clamp-2 transition-colors duration-300 group-hover:text-primary"
          dangerouslySetInnerHTML={{ __html: blog.title }}
        />
        <p className="text-paragraph-p text-static-content-teritary
        md:text-caption-c1 leading-[150%] font-normal!
        ">{blog.publishDate}</p>
      </div>
    </Link>
  );
};
