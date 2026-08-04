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
    <div className="w-full bg-red-500/20 p-4 border border-red-500 rounded-lg flex flex-col md:flex-row gap-4">
      <div className="w-full md:w-1/2 aspect-video relative bg-red-500/30">
        <Image src={blog.thumbnail} alt={blog.title} fill className="object-cover" />
      </div>
      <div className="w-full md:w-1/2 flex flex-col justify-center gap-2">
        <h2 className="text-2xl font-bold">{blog.title}</h2>
        <p className="text-sm">{blog.publishDate}</p>
        <p className="mt-2">{blog.contentPreview}</p>
      </div>
    </div>
  );
};
