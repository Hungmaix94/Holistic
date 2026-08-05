'use client';
import React, { useState } from 'react';
import { STAGE_OF_LIFE_SERVICES } from './constants';
import ServiceItem from './ServiceItem';

export default function ServicesList() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col gap-base-m-base w-full md:pt-base-4xl md:px-base-3xl">
      {STAGE_OF_LIFE_SERVICES.map((service) => (
        <ServiceItem
          key={service.id}
          id={service.id}
          title={service.title}
          description={service.description}
          isExpanded={expandedId === service.id}
          onToggle={() => toggleExpand(service.id)}
        />
      ))}
    </div>
  );
}
