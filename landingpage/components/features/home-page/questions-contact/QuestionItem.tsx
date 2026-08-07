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
    <div className="flex flex-col md:flex-row gap-base-l w-full md:h-[calc(345/1440*140cqw)] lg:h-[calc(345/1440*120cqw)] xl:h-[calc(345/1440*100cqw)]">
      {/* Card Part - Left on Desktop, Top on Mobile */}
      <div className={`order-1 md:order-1 w-full md:w-[calc(342/1440*140cqw)] lg:w-[calc(342/1440*120cqw)] xl:w-[calc(342/1440*100cqw)] p-base-3xl flex flex-col items-start gap-base-l self-stretch rounded-xs rounded-tr-l md:rounded-2xs md:rounded-tr-m xl:rounded-xs xl:rounded-tr-l min-h-50 ${bgClass}`}>
        <div className="flex flex-col gap-base-s w-full">
          <h3 className={`text-subheading-sh3 md:text-subheading-sh4 xl:text-subheading-sh3 ${titleColor}`}>{title}</h3>
          <div className={`w-full h-px ${dividerColor}`} />
        </div>
        <p className={`text-caption-c1 md:text-caption-c2 xl:text-caption-c1 font-normal! ${contentColor}`}>{content}</p>
      </div>

      {/* Image Part - Right on Desktop, Bottom on Mobile */}
      <div className="order-2 md:order-2 w-full md:w-[calc(205/1440*140cqw)] lg:w-[calc(205/1440*120cqw)] xl:w-[calc(205/1440*100cqw)] flex flex-col md:h-full xl:h-full">
        {/* Mobile Image */}
        <div className="md:hidden w-full aspect-342/205 rounded-circle overflow-hidden relative">
          <Image src={imageMobile} alt={title} fill className="object-cover" />
        </div>
        {/* Desktop Image */}
        <div className="hidden md:flex w-full rounded-circle overflow-hidden relative h-full">
          <Image src={imageDesktop} alt={title} fill className="object-cover" />
        </div>
      </div>
    </div>
  );
}
