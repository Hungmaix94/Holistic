'use client';

import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { BlogListHeader } from './BlogListHeader';
import { SvgMainBlogCard } from './SvgMainBlogCard';
import { BlogListGrid } from './BlogListGrid';
import { Pagination } from './Pagination';
import { BlogData } from '@/api/blog.api';

interface BlogListProps {
  currentPage?: number;
  blogs: BlogData[];
  totalPages: number;
}

export const BlogList: React.FC<BlogListProps> = ({ 
  currentPage: propPage = 1,
  blogs,
  totalPages
}) => {
  const router = useRouter();
  const pathname = usePathname();
  
  const activePage = Math.max(1, propPage);

  const handlePageChange = (newPage: number) => {
    const currentSearch = typeof window !== 'undefined' ? window.location.search : '';
    const params = new URLSearchParams(currentSearch);
    params.set('page', newPage.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  const isFirstPage = activePage === 1;
  const mainBlog = isFirstPage && blogs.length > 0 ? blogs[0] : null;
  const regularBlogs = isFirstPage && blogs.length > 0 ? blogs.slice(1) : blogs;

  return (
    <div className="@container container overflow-hidden mx-auto w-full flex flex-col items-center">
      <BlogListHeader />

      <div className="flex flex-col w-full px-base-pading md:px-base-5xl lg:px-base-pading pb-base-vertical md:pb-0 gap-base-4xl md:gap-base-7xl min-h-[500px]">
        {mainBlog && <SvgMainBlogCard blog={mainBlog} />}

        <div className="flex flex-col w-full">
          <BlogListGrid blogs={regularBlogs} />
          
          <Pagination 
            currentPage={activePage} 
            totalPages={totalPages} 
            onPageChange={handlePageChange} 
          />
        </div>
      </div>
    </div>
  );
};
