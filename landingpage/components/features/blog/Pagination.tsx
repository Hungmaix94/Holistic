import React from 'react';

interface PaginationProps {
  meta: {
    currentPage: number;
    totalPages: number;
  };
}

export const Pagination: React.FC<PaginationProps> = ({ meta }) => {
  return (
    <div className="flex justify-center items-center w-full bg-red-500/10 p-4 border border-red-500 rounded-lg mb-base-vertical md:mb-0">
      <span className="font-semibold text-red-500">
        Pagination Component (Page {meta.currentPage} of {meta.totalPages})
      </span>
    </div>
  );
};
