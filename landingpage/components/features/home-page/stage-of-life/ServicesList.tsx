'use client'
import React from 'react'
import { STAGE_OF_LIFE_SERVICES } from './constants'
import ServiceItem from './ServiceItem'
import { Accordion } from '@/components/ui/accordion'

export default function ServicesList() {
  return (
    <Accordion
      type="single"
      collapsible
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
