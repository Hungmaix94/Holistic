import React from 'react';
import { BlogListHeader } from './BlogListHeader';
import { SvgMainBlogCard } from './SvgMainBlogCard';
import { BlogListGrid } from './BlogListGrid';
import { Pagination } from './Pagination';
import { BLOGS, PAGINATION_META } from './constants';

export const BlogList = () => {
  const mainBlog = BLOGS[0];
  const regularBlogs = BLOGS.slice(1);

  return (
    <div className="w-full flex flex-col items-center ">
      <BlogListHeader />

      <div className="flex flex-col px-0 w-full px-base-pading md:px-base-5xl lg:px-base-pading pb-base-vertical md:pb-0 gap-base-4xl md:gap-base-7xl">
        <SvgMainBlogCard blog={mainBlog} />

        <div className="flex flex-col w-full">
          <BlogListGrid blogs={regularBlogs} />
          <Pagination meta={PAGINATION_META} />
        </div>
      </div>
    </div>
  );
};
