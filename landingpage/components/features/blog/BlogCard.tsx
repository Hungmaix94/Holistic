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
    <div className="w-full bg-red-500/10 p-4 border border-red-500 rounded-lg flex flex-col gap-2">
      <div className="w-full aspect-video relative bg-red-500/30">
        <Image src={blog.thumbnail} alt={blog.title} fill className="object-cover" />
      </div>
      <h3 className="text-xl font-semibold mt-2">{blog.title}</h3>
      <p className="text-sm text-gray-600">{blog.publishDate}</p>
      <p className="line-clamp-2">{blog.contentPreview}</p>
    </div>
  );
};
