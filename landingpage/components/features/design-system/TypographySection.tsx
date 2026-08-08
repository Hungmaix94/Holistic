'use client'

import { useState } from 'react'
import {
  typographyStructure,
  typographyStyles,
  ActiveTypographySelection,
} from '../../../constants/design-system/typography'

export function TypographySection() {
  const [active, setActive] = useState<ActiveTypographySelection>({
    id: 'H1',
    label: 'Heading 1',
    device: 'Desktop',
    size: 'Medium',
  })

  const [searchQuery, setSearchQuery] = useState('')
  const [filterDevice, setFilterDevice] = useState('All') // All, Desktop, Mobile

  const activeStyle = typographyStyles[active.device][active.size][active.id]

  const devices = ['Desktop', 'Mobile'] as const
  const filteredDevices = devices.filter(
    d => filterDevice === 'All' || filterDevice === d
  )

  const getWeightName = (weight: string) => {
    switch (weight) {
      case '100':
        return 'Thin'
      case '200':
        return 'Extra Light'
      case '300':
        return 'Light'
      case '400':
        return 'Regular'
      case '500':
        return 'Medium'
      case '600':
        return 'Semibold'
      case '700':
        return 'Bold'
      case '800':
        return 'Extra Bold'
      case '900':
        return 'Black'
      default:
        return weight
    }
  }

  return (
    <div className="mb-24 w-full">
      <div className="mb-6">
        <h2 className="mb-2 text-3xl font-bold tracking-tight">
          2. Typography System
        </h2>
        <p className="text-foreground">
          Explore typography variants across devices and sizes.
        </p>
      </div>

      <div className="border-border bg-card flex h-[85vh] w-full flex-col overflow-hidden border md:flex-row">
        {/* Left Panel */}
        <div className="border-border bg-muted/10 h-full w-full [scrollbar-width:none] overflow-y-auto border-r [-ms-overflow-style:none] md:w-[45%] [&::-webkit-scrollbar]:hidden">
          {/* Sticky Header with Filters */}
          <div className="bg-background/95 border-border sticky top-0 z-20 space-y-3 border-b p-4 backdrop-blur">
            <div className="flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
              {['All', 'Desktop', 'Mobile'].map(device => (
                <button
                  key={device}
                  onClick={() => setFilterDevice(device)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    filterDevice === device
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background border-border hover:bg-muted'
                  }`}
                >
                  {device}
                </button>
              ))}
            </div>
            <div>
              <input
                type="text"
                placeholder="Search typography..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="border-border bg-background focus:ring-primary w-full rounded-md border px-3 py-2 text-sm focus:ring-1 focus:outline-none"
              />
            </div>
          </div>

          {filteredDevices.map(device => {
            // Filter categories based on search query
            const filteredCategories = typographyStructure.categories
              .map(cat => ({
                ...cat,
                items: cat.items.filter(
                  item =>
                    item.label
                      .toLowerCase()
                      .includes(searchQuery.toLowerCase()) ||
                    item.id.toLowerCase().includes(searchQuery.toLowerCase())
                ),
              }))
              .filter(cat => cat.items.length > 0)

            if (filteredCategories.length === 0) return null

            return (
              <div
                key={device}
                className="border-border border-b last:border-b-0"
              >
                <div className="bg-muted/95 border-border sticky top-[108px] z-10 border-b p-4 backdrop-blur-md">
                  <h3 className="text-sm font-bold tracking-wider uppercase">
                    {device}
                  </h3>
                </div>

                <div className="space-y-10 p-6">
                  {filteredCategories.map(category => (
                    <div key={category.name} className="space-y-4">
                      <h3 className="text-xs font-semibold uppercase">
                        {category.name}
                      </h3>

                      {category.items.map(item => (
                        <div key={item.id} className="grid grid-cols-3 gap-3">
                          {(['Small', 'Medium', 'Large'] as const).map(size => {
                            const isSelected =
                              active.id === item.id &&
                              active.device === device &&
                              active.size === size
                            const styleInfo =
                              typographyStyles[device][size][item.id]

                            return (
                              <div
                                key={size}
                                onClick={() =>
                                  setActive({
                                    id: item.id,
                                    label: item.label,
                                    device,
                                    size,
                                  })
                                }
                                className={`group flex cursor-pointer flex-col items-center justify-center rounded-lg border p-4 transition-all ${
                                  isSelected
                                    ? 'border-primary bg-background ring-primary shadow-sm ring-1'
                                    : 'border-border/50 bg-background/50 hover:border-border hover:bg-background'
                                }`}
                              >
                                <div
                                  className={`mb-3 ${styleInfo.tailwindClass}`}
                                >
                                  A
                                </div>
                                <div className="w-full text-center">
                                  <p
                                    className={`mb-1 text-[10px] font-bold tracking-wider uppercase ${isSelected ? 'text-primary' : ''}`}
                                  >
                                    {size}
                                  </p>
                                  <p className="text-xs font-medium">
                                    {item.id}
                                  </p>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}

          {filteredDevices.every(() => {
            const hasItems = typographyStructure.categories.some(cat =>
              cat.items.some(
                item =>
                  item.label
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()) ||
                  item.id.toLowerCase().includes(searchQuery.toLowerCase())
              )
            )
            return !hasItems
          }) && (
            <div className="text-foreground py-10 text-center">
              No typography found.
            </div>
          )}
        </div>

        {/* Right Panel */}
        <div className="bg-background flex h-full w-full flex-col md:w-[55%]">
          <div className="border-border bg-card border-b p-6">
            <p className="mb-1 text-xs font-semibold tracking-widest uppercase">
              {active.device} / {active.size}
            </p>
            <h3 className="text-2xl font-bold md:text-4xl">
              {active.label}{' '}
              <span className="text-2xl opacity-50">({active.id})</span>
            </h3>
          </div>

          <div className="flex w-full flex-1 [scrollbar-width:none] items-center justify-center overflow-y-auto p-8 [-ms-overflow-style:none] md:p-12 [&::-webkit-scrollbar]:hidden">
            <div
              className={`${activeStyle.tailwindClass} text-foreground w-full max-w-2xl text-center break-words`}
            >
              The quick brown fox jumps over the lazy dog.
            </div>
          </div>

          <div className="border-border bg-card grid grid-cols-3 gap-4 border-t p-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold tracking-widest uppercase">
                Font Size
              </label>
              <div className="text-foreground font-mono text-lg font-medium">
                {activeStyle.fontSize}
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold tracking-widest uppercase">
                Line Height
              </label>
              <div className="text-foreground font-mono text-lg font-medium">
                {activeStyle.lineHeight}
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold tracking-widest uppercase">
                Weight
              </label>
              <div className="text-foreground font-mono text-lg font-medium capitalize">
                {getWeightName(activeStyle.fontWeight)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
