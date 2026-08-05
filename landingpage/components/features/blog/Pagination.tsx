'use client';

import React, { useState, useCallback } from 'react';
import ChevronLeftIcon from '@/components/assets/icon/ChevronLeftIcon';
import ChevronRightIcon from '@/components/assets/icon/ChevronRightIcon';

// ---------------------------
// 1. Hook usePagination (Logic)
// ---------------------------
export interface UsePaginationProps {
  currentPage: number;
  totalPages: number;
}

// Hàm dùng chung để tính toán mảng hiển thị trang
export const getDisplayPages = (currentPage: number, totalPages: number): number[] => {
  if (totalPages <= 6) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= totalPages / 2) {
    if (currentPage === totalPages / 2) {
      // Đã sửa lại thứ tự cho đúng: currentPage - 2, currentPage - 1, currentPage
      return [currentPage - 2, currentPage - 1, currentPage, totalPages - 2, totalPages - 1, totalPages];
    } else if (currentPage === 1) {
      return [1, 2, 3, totalPages - 2, totalPages - 1, totalPages];
    } else {
      return [currentPage - 1, currentPage, currentPage + 1, totalPages - 2, totalPages - 1, totalPages];
    }
  } else {
    if (currentPage - 1 === totalPages / 2) {
      return [1, 2, 3, currentPage, currentPage + 1, currentPage + 2];
    } else if (currentPage === totalPages) {
      return [1, 2, 3, totalPages - 2, totalPages - 1, totalPages];
    } else {
      return [1, 2, 3, currentPage - 1, currentPage, currentPage + 1];
    }
  }
};

export const usePagination = ({ currentPage, totalPages }: UsePaginationProps) => {
  const [cache, setCache] = useState<{
    displayPages: number[];
    prevTotalPages: number;
    prevCurrentPage: number;
  }>(() => ({
    displayPages: getDisplayPages(currentPage, totalPages),
    prevTotalPages: totalPages,
    prevCurrentPage: currentPage,
  }));

  let displayPages = cache.displayPages;

  if (totalPages !== cache.prevTotalPages || currentPage !== cache.prevCurrentPage) {
    let newDisplayPages = displayPages;

    if (totalPages <= 6) {
      newDisplayPages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      const isCorrectType = displayPages.length === 6 && (
        currentPage <= totalPages / 2 
          ? displayPages[3] === totalPages - 2 
          : displayPages[0] === 1
      );

      if (
        totalPages !== cache.prevTotalPages ||
        displayPages.length === 0 ||
        !displayPages.includes(currentPage) ||
        !isCorrectType
      ) {
        newDisplayPages = getDisplayPages(currentPage, totalPages);
      }
    }

    setCache({
      displayPages: newDisplayPages,
      prevTotalPages: totalPages,
      prevCurrentPage: currentPage,
    });
    
    displayPages = newDisplayPages;
  }

  return {
    displayPages,
  };
};

// ---------------------------
// 2. Pagination UI Component
// ---------------------------
export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const { displayPages } = usePagination({ currentPage, totalPages });

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    } else {
      onPageChange(currentPage);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    } else {
      onPageChange(currentPage);
    }
  };

  const baseBtnClass = "inline-flex items-center justify-center text-button-b1 leading-[150%] bg-transparent hover:bg-transparent border-transparent w-auto h-auto cursor-pointer transition-colors";
  const defaultColor = "text-interaction-action-content-teritary-base [&_svg]:[--icon-color-1:currentColor]";
  const hoverColor = "hover:text-interaction-action-content-teritary-hover";
  const activeColor = "text-interaction-action-content-teritary-active";
  
  const inactiveBtnClass = `${baseBtnClass} ${defaultColor} ${hoverColor}`;
  const activeBtnClass = `${baseBtnClass} ${activeColor}`;

  const renderPageItems = () => {
    if (totalPages <= 6) {
      return displayPages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={page === currentPage ? activeBtnClass : inactiveBtnClass}
        >
          {page}
        </button>
      ));
    }

    const firstHalf = displayPages.slice(0, 3);
    const secondHalf = displayPages.slice(3, 6);

    return (
      <>
        {firstHalf.map(page => (
          <button
            key={`page-${page}`}
            onClick={() => onPageChange(page)}
            className={page === currentPage ? activeBtnClass : inactiveBtnClass}
          >
            {page}
          </button>
        ))}
        <span className={`${baseBtnClass} ${defaultColor} pointer-events-none px-1`}>...</span>
        {secondHalf.map(page => (
          <button
            key={`page-${page}`}
            onClick={() => onPageChange(page)}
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
        <div className="flex flex-row items-center gap-base-m-base">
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
