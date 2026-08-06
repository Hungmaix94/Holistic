'use client';
import React from 'react';
import { ExpandIcon, ExpandIcon1Icon } from '@/components/assets/icon';
import { AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

interface ServiceItemProps {
  id: number;
  title: string;
  heading?: string;
  list: string[];
}

export default function ServiceItem({ id, title, heading, list }: ServiceItemProps) {
  return (
    <AccordionItem value={`item-${id}`} className="group/item flex flex-col w-full border-none">
      <AccordionTrigger className="cursor-pointer flex justify-between items-center w-full focus:outline-none">
        <h3 
          className="text-subheading-sh1 group-data-[state=open]/item:text-interaction-action-content-secondary-active group-data-[state=closed]/item:text-interaction-action-content-secondary-base transition-colors"
        >
          {title}
        </h3>
        
        <div className="w-fit h-fit p-[7.2px] flex items-center justify-center shrink-0">
          <ExpandIcon1Icon className="w-[21.6px] h-[21.6px] hidden group-data-[state=open]/item:block" />
          <ExpandIcon className="w-[21.6px] h-[21.6px] block group-data-[state=open]/item:hidden" />
        </div>
      </AccordionTrigger>

      <AccordionContent className=" mt-base-l">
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
                  <span className="w-1 h-1 rounded-full bg-static-content-secondary shrink-0" />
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
      <div className="h-0.5 w-full bg-static-border-secondary group-data-[state=open]/item:hidden mt-base-l" />
    </AccordionItem>
  );
}
