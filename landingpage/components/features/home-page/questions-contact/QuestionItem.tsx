import React from 'react';
import Image from 'next/image';

interface QuestionItemProps {
  title: string;
  content: string;
  imageMobile: string;
  imageDesktop: string;
  index: number;
}

export default function QuestionItem({ title, content, imageMobile, imageDesktop, index }: QuestionItemProps) {
  // Odd item visually means number 1, 3, 5 -> indices 0, 2, 4
  const isOdd = index % 2 === 0;

  const bgClass = isOdd ? 'bg-brand-color-h4-main' : 'bg-static-background-primary';
  const titleColor = isOdd ? 'text-static-content-light' : 'text-static-content-dark';
  const contentColor = isOdd ? 'text-static-content-light' : 'text-static-content-secondary';
  const dividerColor = isOdd ? 'bg-static-border-primary' : 'bg-static-border-secondary';

  return (
    <div className="flex flex-col md:flex-row gap-base-l w-full h-full items-stretch">
      {/* Card Part - Left on Desktop, Top on Mobile */}
      <div className={` order-1 md:order-1 w-full md:w-63.75 lg:w-73 xl:w-85.5 p-base-3xl flex flex-col items-start gap-base-l self-stretch rounded-xs rounded-tr-l md:rounded-2xs md:rounded-tr-m xl:rounded-xs xl:rounded-tr-l min-h-[207px] md:min-h-0 ${bgClass}`}>
        <div className="flex flex-col gap-base-s w-full">
          <h3 className={`text-subheading-sh3 md:text-subheading-sh4 xl:text-subheading-sh3 ${titleColor}`}>{title}</h3>
          <div className={`w-full h-px ${dividerColor}`} />
        </div>
        <p className={`text-caption-c1 md:text-caption-c2 xl:text-caption-c1 font-normal! ${contentColor}`}>{content}</p>
      </div>

      {/* Image Part - Right on Desktop, Bottom on Mobile */}
      <div className="order-2 md:order-2 w-full md:w-38.25 lg:w-43.75 xl:w-51.25 flex flex-col md:h-full xl:h-full">
        {/* Mobile Image */}
        <div className="bg-[#C6E1E4] md:hidden w-full aspect-342/205 rounded-circle overflow-hidden relative">
          <Image src={imageMobile} alt={title} fill className="object-cover" 
          sizes="100vw"
          />
        </div>
        {/* Desktop Image */}
        <div className="bg-[#C6E1E4] hidden md:flex w-full rounded-circle overflow-hidden relative h-full">
          <Image src={imageDesktop} alt={title} fill className="object-cover" 
          sizes="(max-width: 768px) 0vw, (max-width: 1024px) 50vw, (max-width: 1280px) 45vw, 50vw"
          />
        </div>
      </div>
    </div>
  );
}
