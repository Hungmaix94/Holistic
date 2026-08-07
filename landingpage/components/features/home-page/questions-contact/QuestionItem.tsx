import React from 'react'
import Image from 'next/image'

interface QuestionItemProps {
  title: string
  content: string
  imageMobile: string
  imageDesktop: string
  index: number
}

export default function QuestionItem({
  title,
  content,
  imageMobile,
  imageDesktop,
  index,
}: QuestionItemProps) {
  // Odd item visually means number 1, 3, 5 -> indices 0, 2, 4
  const isOdd = index % 2 === 0

  const bgClass = isOdd
    ? 'bg-brand-color-h4-main'
    : 'bg-static-background-primary'
  const titleColor = isOdd
    ? 'text-static-content-light'
    : 'text-static-content-dark'
  const contentColor = isOdd
    ? 'text-static-content-light'
    : 'text-static-content-secondary'
  const dividerColor = isOdd
    ? 'bg-static-border-primary'
    : 'bg-static-border-secondary'

  return (
    <div className="gap-base-l flex h-full w-full flex-col items-stretch md:flex-row">
      {/* Card Part - Left on Desktop, Top on Mobile */}
      <div
        className={`p-base-3xl gap-base-l rounded-tr-l md:rounded-2xs md:rounded-tr-m xl:rounded-tr-l order-1 flex min-h-[207px] w-full flex-col items-start self-stretch rounded-xs md:order-1 md:min-h-0 md:w-63.75 lg:w-73 xl:w-85.5 xl:rounded-xs ${bgClass}`}
      >
        <div className="gap-base-s flex w-full flex-col">
          <h3
            className={`text-subheading-sh3 md:text-subheading-sh4 xl:text-subheading-sh3 ${titleColor}`}
          >
            {title}
          </h3>
          <div className={`h-px w-full ${dividerColor}`} />
        </div>
        <p
          className={`text-caption-c1 md:text-caption-c2 xl:text-caption-c1 font-normal! ${contentColor}`}
        >
          {content}
        </p>
      </div>

      {/* Image Part - Right on Desktop, Bottom on Mobile */}
      <div className="order-2 flex w-full flex-col md:order-2 md:h-full md:w-38.25 lg:w-43.75 xl:h-full xl:w-51.25">
        {/* Mobile Image */}
        <div className="rounded-circle relative aspect-342/205 w-full overflow-hidden bg-[#C6E1E4] md:hidden">
          <Image src={imageMobile} alt={title} fill className="object-cover" />
        </div>
        {/* Desktop Image */}
        <div className="rounded-circle relative hidden h-full w-full overflow-hidden bg-[#C6E1E4] md:flex">
          <Image src={imageDesktop} alt={title} fill className="object-cover" />
        </div>
      </div>
    </div>
  )
}
