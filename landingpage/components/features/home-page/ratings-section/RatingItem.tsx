import React from 'react';
import Image from 'next/image';
import StarIcon  from '../../../assets/icon/Staricon';

interface RatingItemProps {
  stars: number;
  comment: string;
  user: {
    avatar: string;
    name: string;
    title: string;
  };
}

export default function RatingItem({ stars, comment, user }: RatingItemProps) {
  return (
    <div className="w-[81vw] max-w-[320px] md:max-w-[400px] aspect-[320/271] flex flex-col shrink-0">
      {/* div comment */}
      <div className="flex-1 bg-static-background-secondary rounded-t-[var(--radius-xs)] rounded-tr-[var(--radius-m)] relative">
        {/* div(để layout) */}
        <div className="mt-[25px] mx-[40px] flex flex-col gap-base-l h-[calc(190/271*100%)] justify-start items-start">
          {/* 5 ngôi sao */}
          <div className="flex flex-row gap-base-2xs">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={i >= stars ? 'text-global-colors-neutral-80' : ''}>
                <StarIcon />
              </div>
            ))}
          </div>
          {/* comment */}
          <div className="self-stretch text-caption-c1 text-static-content-secondary leading-[150%] line-clamp-4">
            {comment}
          </div>
        </div>
      </div>

      {/* div info */}
      <div className="flex flex-row">
        {/* info */}
        <div className="bg-static-background-secondary w-[calc(215/320*100%)] shrink-0">
          <div className="bg-static-background-primary rounded-tr-[var(--radius-xs)] p-base-l flex flex-row gap-[var(--base-m-base)] items-center h-full">
            <div className="w-[50px] h-[50px] rounded-full overflow-hidden shrink-0 bg-static-background-secondary">
              <Image 
                src={user.avatar} 
                width={50} 
                height={50} 
                alt={user.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-paragraph-p text-static-content-dark truncate">{user.name}</span>
              <span className="text-caption-c2 text-static-content-secondary truncate">{user.title}</span>
            </div>
          </div>
        </div>

        {/* div rỗng phục vụ trang trí */}
        <div className="flex-1 bg-static-background-primary relative">
          <div className="absolute inset-0 bg-static-background-secondary rounded-b-[var(--radius-xs)]"></div>
        </div>
      </div>
    </div>
  );
}
