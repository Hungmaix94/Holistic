'use client'
import React from 'react'
import { ExpandIcon, ExpandIcon1Icon } from '@/components/assets/icon'
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'

interface ServiceItemProps {
  id: number
  title: string
  heading?: string
  list: string[]
}

export default function ServiceItem({
  id,
  title,
  heading,
  list,
}: ServiceItemProps) {
  return (
    <AccordionItem
      value={`item-${id}`}
      className="group/item flex w-full flex-col border-none"
    >
      <AccordionTrigger className="flex w-full cursor-pointer items-center justify-between focus:outline-none">
        <h3 className="text-subheading-sh1 group-data-[state=open]/item:text-interaction-action-content-secondary-active group-data-[state=closed]/item:text-interaction-action-content-secondary-base transition-colors">
          {title}
        </h3>

        <div className="flex h-fit w-fit shrink-0 items-center justify-center p-[7.2px]">
          <ExpandIcon1Icon className="hidden h-[21.6px] w-[21.6px] group-data-[state=open]/item:block" />
          <ExpandIcon className="block h-[21.6px] w-[21.6px] group-data-[state=open]/item:hidden" />
        </div>
      </AccordionTrigger>

      <AccordionContent className="mt-base-l">
        <div className="flex flex-col gap-2">
          {heading && (
            <div className="text-subheading-sh4 font-typeface-content-font-weight-regular text-static-content-dark text-line-height-130">
              {heading}
            </div>
          )}
          {list && list.length > 0 && (
            <ul className="flex flex-col gap-2">
              {list.map((item, index) => (
                <li key={index} className="flex flex-row items-center gap-2.5">
                  <span className="bg-static-content-secondary h-1 w-1 shrink-0 rounded-full" />
                  <span className="text-caption-c1 text-static-content-secondary">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </AccordionContent>

      {/* Bottom border visible only when closed */}
      <div className="bg-static-border-secondary mt-base-l h-0.5 w-full group-data-[state=open]/item:hidden" />
    </AccordionItem>
  )
}
