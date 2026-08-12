'use client'
import React from 'react'
import { STAGE_OF_LIFE_SERVICES } from './constants'
import ServiceItem from './ServiceItem'
import { Accordion } from '@/components/ui/accordion'

interface ServicesListProps {
  onActiveChange: (index: number) => void
}

export default function ServicesList({ onActiveChange }: ServicesListProps) {
  const handleValueChange = (value: string) => {
    if (value) {
      // value is like "item-1", "item-2", ...
      const id = parseInt(value.replace('item-', ''), 10)
      const index = STAGE_OF_LIFE_SERVICES.findIndex(s => s.id === id)
      if (index !== -1) {
        onActiveChange(index)
      }
    }
  }

  return (
    <Accordion
      type="single"
      collapsible
      onValueChange={handleValueChange}
      className="gap-base-m-base md:pt-base-4xl md:px-base-3xl flex w-full flex-col"
    >
      {STAGE_OF_LIFE_SERVICES.map(service => (
        <ServiceItem
          key={service.id}
          id={service.id}
          title={service.title}
          heading={service.heading}
          list={service.list}
        />
      ))}
    </Accordion>
  )
}
