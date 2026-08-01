'use client';
import React from 'react';
import { ExpandIcon, ExpandIcon1Icon } from '@/components/assets/icon';

interface ServiceItemProps {
  id: number;
  title: string;
  description: string;
  isExpanded: boolean;
  onToggle: () => void;
}

export default function ServiceItem({ title, description, isExpanded, onToggle }: ServiceItemProps) {
  return (
    <div className="flex flex-col w-full">
      <div className="flex justify-between items-center w-full">
        <h3 
          className={`text-subheading-sh1 ${
            isExpanded 
              ? 'text-interaction-action-content-secondary-active' 
              : 'text-interaction-action-content-secondary-base'
          }`}
        >
          {title}
        </h3>
        
        <button 
          onClick={onToggle}
          className="w-fit h-fit p-[7.2px] flex items-center justify-center flex-shrink-0"
        >
          {isExpanded ? (
            <ExpandIcon1Icon className="w-[21.6px] h-[21.6px]" />
          ) : (
            <ExpandIcon className="w-[21.6px] h-[21.6px]" />
          )}
        </button>
      </div>

      <div className="mt-base-l w-full">
        {isExpanded ? (
          <p className="text-subheading-sh4 text-static-content-secondary">
            {description}
          </p>
        ) : (
          <div className="h-[2px] w-full bg-static-border-secondary" />
        )}
      </div>
    </div>
  );
}
