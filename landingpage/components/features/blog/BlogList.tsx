'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { BlogListHeader } from './BlogListHeader';
import { SvgMainBlogCard } from './SvgMainBlogCard';
import { BlogListGrid } from './BlogListGrid';
import { Pagination } from './Pagination';
import { fetchBlogs, BlogData } from './api';

interface BlogListProps {
  // Nhận currentPage từ prop (ví dụ: truyền từ Server Component lấy từ searchParams)
  currentPage?: number;
}

export const BlogList: React.FC<BlogListProps> = ({ currentPage: propPage = 1 }) => {
  const router = useRouter();
  const pathname = usePathname();
  
  // Chỉ sử dụng prop truyền từ Server Component xuống để tuân thủ Best Practice
  const activePage = Math.max(1, propPage);

  const [blogs, setBlogs] = useState<BlogData[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      setIsLoading(true);
      try {
        const { blogs: newBlogs, totalPages: newTotalPages } = await fetchBlogs({ page: activePage });
        if (isMounted) {
          setBlogs(newBlogs);
          setTotalPages(newTotalPages);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [activePage]);

  const handlePageChange = (newPage: number) => {
    // Cập nhật params lên thanh địa chỉ của trình duyệt để người dùng có thể chia sẻ link
    // Dùng window.location.search bên trong hàm thay vì dùng hook useSearchParams ở top-level
    // để tránh việc Component bị opt-out khỏi static rendering (Best practice)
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
        {isLoading ? (
          <div className="w-full h-64 flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <>
            {mainBlog && <SvgMainBlogCard blog={mainBlog} />}

            <div className="flex flex-col w-full">
              <BlogListGrid blogs={regularBlogs} />
              
              {totalPages > 1 && (
                <Pagination 
                  currentPage={activePage} 
                  totalPages={totalPages} 
                  onPageChange={handlePageChange} 
                />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

