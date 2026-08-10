import React from 'react';

export const BlogListHeader = () => {
  return (
    <div className="py-base-4xl px-base-pading md:px-base-5xl lg:px-base-pading flex flex-row items-start justify-between w-full">
      <h4 className="text-heading-h4 text-brand-color-h4-main m-0">Blog list</h4>
      <div className="hidden md:block h-2.5 w-full max-w-50">
        {/* Breadcrumb component will go here */}
      </div>
    </div>
  );
};
