'use client';

import React from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { BlogListHeader } from './BlogListHeader';
import { SvgMainBlogCard } from './SvgMainBlogCard';
import { BlogListGrid } from './BlogListGrid';
import { Pagination } from './Pagination';
import { BLOGS, ITEMS_PER_PAGE, PAGINATION_META } from './constants';

export const BlogList = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const pageParam = searchParams.get('page');
  const currentPage = pageParam ? Math.max(1, parseInt(pageParam, 10)) : 1;

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  // Calculate items for current page
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentBlogs = BLOGS.slice(startIndex, endIndex);

  // If page 1, extract the first item as main blog, others as regular
  // If not page 1, all items are regular blogs (or handle as requested, but usually main blog is only on page 1)
  const isFirstPage = currentPage === 1;
  const mainBlog = isFirstPage ? currentBlogs[0] : null;
  const regularBlogs = isFirstPage ? currentBlogs.slice(1) : currentBlogs;

  return (
    <div className="w-full flex flex-col items-center">
      <BlogListHeader />

      <div className="flex flex-col px-0 w-full px-base-pading md:px-base-5xl lg:px-base-pading pb-base-vertical md:pb-0 gap-base-4xl md:gap-base-7xl">
        {mainBlog && <SvgMainBlogCard blog={mainBlog} />}

        <div className="flex flex-col w-full">
          <BlogListGrid blogs={regularBlogs} />
          
          {PAGINATION_META.totalPages > 1 && (
            <Pagination 
              currentPage={currentPage} 
              totalPages={PAGINATION_META.totalPages} 
              onPageChange={handlePageChange} 
            />
          )}
        </div>
      </div>
    </div>
  );
};
