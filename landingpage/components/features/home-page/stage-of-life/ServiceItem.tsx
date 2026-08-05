'use client';
import React from 'react';
import { ExpandIcon, ExpandIcon1Icon } from '@/components/assets/icon';
import { AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

interface ServiceItemProps {
  id: number;
  title: string;
  description: string;
}

export default function ServiceItem({ id, title, description }: ServiceItemProps) {
  return (
    <AccordionItem value={`item-${id}`} className="group/item flex flex-col w-full border-none">
      <AccordionTrigger className="flex justify-between items-center w-full focus:outline-none">
        <h3 
          className="text-subheading-sh1 group-data-[state=open]/item:text-interaction-action-content-secondary-active group-data-[state=closed]/item:text-interaction-action-content-secondary-base transition-colors"
        >
          {title}
        </h3>
        
        <div className="w-fit h-fit p-[7.2px] flex items-center justify-center flex-shrink-0">
          <ExpandIcon1Icon className="w-[21.6px] h-[21.6px] hidden group-data-[state=open]/item:block" />
          <ExpandIcon className="w-[21.6px] h-[21.6px] block group-data-[state=open]/item:hidden" />
        </div>
      </AccordionTrigger>

      <AccordionContent className="mt-base-l">
        <p className="text-subheading-sh4 text-static-content-secondary">
          {description}
        </p>
      </AccordionContent>
      
      {/* Bottom border visible only when closed */}
      <div className="h-0.5 w-full bg-static-border-secondary group-data-[state=open]/item:hidden mt-base-l" />
    </AccordionItem>
  );
}
