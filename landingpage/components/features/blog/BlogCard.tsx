import React from 'react';
import Image from 'next/image';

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
    <div className="w-full flex flex-row gap-base-m-base">
      {/* Thumbnail */}
      <div className="relative shrink-0 w-[45.93%] aspect-[166.74/109]">
        <Image 
          src={blog.thumbnail} 
          alt="Blog thumbnail" 
          fill 
          className="object-cover rounded-xs" 
        />
      </div>

      {/* Information */}
      <div className="flex flex-col justify-center items-start gap-base-xs">
        <h3 
          className="text-subheading-sh3 text-content-dark line-clamp-3"
          dangerouslySetInnerHTML={{ __html: blog.title }}
        />
        <p className="text-paragraph-p text-static-content-teritary">{blog.publishDate}</p>
      </div>
    </div>
  );
};
