import React from 'react';

interface InfoCardProps {
  blog: {
    title: string;
    contentPreview: string;
    publishDate: string;
  };
}

export const InfoCard: React.FC<InfoCardProps> = ({ blog }) => {
  return (
    // design gap base-l but it not suilt for responsive, so we use justify-between instead
    <div className="flex flex-col h-full justify-between gap-base-l">
      <div className="flex flex-col rounded-m gap-base-3xs">
        <h5 
          className="text-heading-h5 text-static-content-dark m-0 line-clamp-2 xl:line-clamp-1"
          dangerouslySetInnerHTML={{ __html: blog.title }}
        />
        <p className="text-subheading-sh4 text-static-content-secondary line-clamp-2 m-0">
          {blog.contentPreview}
        </p>
      </div>
      <p className="uppercase text-static-content-teritary text-paragraph-p m-0">
        {blog.publishDate}
      </p>
    </div>
  );
};
