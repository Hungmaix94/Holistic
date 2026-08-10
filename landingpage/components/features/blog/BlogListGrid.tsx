import React from 'react';
import { BlogCard } from './BlogCard';

interface BlogListGridProps {
  blogs: {
    id: number;
    thumbnail: string;
    title: string;
    contentPreview: string;
    publishDate: string;
  }[];
}

export const BlogListGrid: React.FC<BlogListGridProps> = ({ blogs }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-base-3xl md:gap-base-5xl mb-base-4xl md:mb-base-5xl">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
};
