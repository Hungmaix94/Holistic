import React from 'react'
import Image from 'next/image'
import StarIcon from '../../../assets/icon/Staricon'

interface RatingItemProps {
  stars: number
  comment: string
  user: {
    avatar: string
    name: string
    title: string
  }
}

export default function RatingItem({ stars, comment, user }: RatingItemProps) {
  return (
    <div className="flex aspect-320/271 w-[81vw] max-w-[320px] shrink-0 flex-col md:max-w-100">
      {/* div comment */}
      <div className="bg-static-background-secondary rounded-tr-m relative flex-1 rounded-l-xs">
        {/* div(để layout) */}
        <div className="gap-base-l mx-10 mt-6.25 flex h-[70.11%] flex-col items-start justify-start">
          {/* 5 ngôi sao */}
          <div className="gap-base-2xs flex flex-row">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={i >= stars ? 'text-global-colors-neutral-80' : ''}
              >
                <StarIcon />
              </div>
            ))}
          </div>
          {/* comment */}
          <div className="text-caption-c1 text-static-content-secondary line-clamp-4 self-stretch leading-[150%]">
            {comment}
          </div>
        </div>
      </div>

      {/* div info */}
      <div className="flex flex-row">
        {/* info */}
        <div className="bg-static-background-secondary w-[calc(215/320*100%)] shrink-0">
          <div className="bg-static-background-primary p-base-l gap-base-m-base flex h-full flex-row items-center rounded-tr-xs">
            <div className="bg-static-background-secondary h-12.5 w-12.5 shrink-0 overflow-hidden rounded-full">
              <Image
                src={user.avatar}
                width={50}
                height={50}
                alt={user.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="text-paragraph-p text-static-content-dark truncate">
                {user.name}
              </span>
              <span className="text-caption-c2 text-static-content-secondary truncate">
                {user.title}
              </span>
            </div>
          </div>
        </div>

        {/* div rỗng phục vụ trang trí */}
        <div className="bg-static-background-primary relative flex-1">
          <div className="bg-static-background-secondary absolute inset-0 rounded-b-xs"></div>
        </div>
      </div>
    </div>
  )
}
