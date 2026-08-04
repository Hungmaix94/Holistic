'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import ChevronLeftIcon from '@/components/assets/icon/ChevronLeftIcon';
import ChevronRightIcon from '@/components/assets/icon/ChevronRightIcon';

interface PaginationProps {
  meta: {
    currentPage: number;
    totalPages: number;
  };
}

export const Pagination: React.FC<PaginationProps> = ({ meta: { currentPage, totalPages } }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Cache danh sách 6 trang đang hiển thị để giữ nguyên mảng cũ nếu trang mới vẫn nằm trong mảng
  const lastCalculatedPagesRef = React.useRef<number[]>([]);
  const lastTotalRef = React.useRef<number>(totalPages);

  // Hàm cập nhật mảng 6 trang dựa theo logic của user
  const calculatePages = useCallback((targetPage: number) => {
    if (totalPages <= 6) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (targetPage <= totalPages / 2) {
      if (targetPage === 1) {
        return [1, 2, 3, totalPages - 2, totalPages - 1, totalPages];
      } else {
        return [targetPage - 1, targetPage, targetPage + 1, totalPages - 2, totalPages - 1, totalPages];
      }
    } else {
      if (targetPage === totalPages) {
        return [1, 2, 3, totalPages - 2, totalPages - 1, totalPages];
      } else {
        return [1, 2, 3, targetPage - 1, targetPage, targetPage + 1];
      }
    }
  }, [totalPages]);

  // Derived state pattern: Tính toán displayPages trực tiếp trong render
  let displayPages = lastCalculatedPagesRef.current;
  
  if (totalPages <= 6) {
    displayPages = Array.from({ length: totalPages }, (_, i) => i + 1);
  } else {
    // Kiểm tra xem mảng cache có đúng kiểu (type) cho nửa hiện tại không
    // Nếu current <= half: nửa sau phải là [tổng-2, tổng-1, tổng] -> phần tử index 3 là tổng-2
    // Nếu current > half: nửa trước phải là [1, 2, 3] -> phần tử index 0 là 1
    const isCorrectType = displayPages.length === 6 && (
      currentPage <= totalPages / 2 
        ? displayPages[3] === totalPages - 2 
        : displayPages[0] === 1
    );

    // Nếu thay đổi tổng số trang, hoặc trang hiện tại không nằm trong mảng đang hiển thị, hoặc mảng bị sai layout (qua mức 1/2) thì tính toán lại
    if (
      totalPages !== lastTotalRef.current ||
      displayPages.length === 0 ||
      !displayPages.includes(currentPage) ||
      !isCorrectType
    ) {
      displayPages = calculatePages(currentPage);
    }
  }

  // Cập nhật cache
  lastCalculatedPagesRef.current = displayPages;
  lastTotalRef.current = totalPages;

  // Hàm tính query path
  const createQueryPath = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    return `${pathname}?${params.toString()}`;
  };

  // Action: select page
  const selectPage = (page: number) => {
    router.push(createQueryPath(page));
  };

  // Action: previous page
  const handlePrevious = () => {
    if (currentPage > 1) {
      selectPage(currentPage - 1);
    } else {
      selectPage(currentPage);
    }
  };

  // Action: next page
  const handleNext = () => {
    if (currentPage < totalPages) {
      selectPage(currentPage + 1);
    } else {
      selectPage(currentPage);
    }
  };

  // Style class chung
  const baseBtnClass = "inline-flex items-center justify-center text-button-b1 leading-[150%] bg-transparent hover:bg-transparent border-transparent w-auto h-auto cursor-pointer transition-colors";
  
  // Màu sắc theo state
  const defaultColor = "text-interaction-action-content-teritary-base [&_svg]:[--icon-color-1:currentColor]";
  const hoverColor = "hover:text-interaction-action-content-teritary-hover";
  const activeColor = "text-interaction-action-content-teritary-active";
  
  const inactiveBtnClass = `${baseBtnClass} ${defaultColor} ${hoverColor}`;
  const activeBtnClass = `${baseBtnClass} ${activeColor}`;

  // Hàm phụ trợ để chèn '...' vào giữa mảng 6 phần tử khi render
  const renderPageItems = () => {
    if (totalPages <= 6) {
      return displayPages.map(page => (
        <button
          key={page}
          onClick={() => selectPage(page)}
          className={page === currentPage ? activeBtnClass : inactiveBtnClass}
        >
          {page}
        </button>
      ));
    }

    // Nếu > 6 trang, chèn '...' vào giữa (sau 3 phần tử đầu)
    const firstHalf = displayPages.slice(0, 3);
    const secondHalf = displayPages.slice(3, 6);

    return (
      <>
        {firstHalf.map(page => (
          <button
            key={`page-${page}`}
            onClick={() => selectPage(page)}
            className={page === currentPage ? activeBtnClass : inactiveBtnClass}
          >
            {page}
          </button>
        ))}
        <span className={`${baseBtnClass} ${defaultColor} pointer-events-none px-1`}>...</span>
        {secondHalf.map(page => (
          <button
            key={`page-${page}`}
            onClick={() => selectPage(page)}
            className={page === currentPage ? activeBtnClass : inactiveBtnClass}
          >
            {page}
          </button>
        ))}
      </>
    );
  };

  return (
    <div className="w-full mt-base-4xl md:mt-base-7xl mb-base-vertical md:mb-0 flex justify-center">
      <nav role="navigation" aria-label="pagination">
        {/* flex row justify between gap là base m base */}
        <div className="flex flex-row justify-between items-center gap-base-m-base">
          <button
            onClick={handlePrevious}
            className={`${inactiveBtnClass} ${currentPage <= 1 ? "opacity-50 pointer-events-none" : ""}`}
            aria-label="Previous page"
          >
            <ChevronLeftIcon className="size-6" />
          </button>

          {renderPageItems()}

          <button
            onClick={handleNext}
            className={`${inactiveBtnClass} ${currentPage >= totalPages ? "opacity-50 pointer-events-none" : ""}`}
            aria-label="Next page"
          >
            <ChevronRightIcon className="size-6" />
          </button>
        </div>
      </nav>
    </div>
  );
};
