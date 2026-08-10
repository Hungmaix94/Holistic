'use client'

import { useState } from 'react'
import type { ComponentType, SVGProps } from 'react'
import { ASSET_META } from '../../assets/meta'

// Characteristic colors from globals.css
const COLOR_PALETTE = [
  { name: 'Primary', hex: '#31BBAC' },
  { name: 'Foreground', hex: '#36383B' },
  { name: 'Blue', hex: '#3B82F6' },
  { name: 'Green', hex: '#22C55E' },
  { name: 'Orange', hex: '#F97316' },
  { name: 'Red', hex: '#EF4444' },
  { name: 'Purple', hex: '#A855F7' },
  { name: 'Yellow', hex: '#EAB308' },
  { name: 'Gray', hex: '#A3A7B0' },
  { name: 'White', hex: '#FFFFFF' },
]

export function SvgSection() {
  const [selectedGroup, setSelectedGroup] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')

  // Default selected icon is the first one
  const [selectedIconName, setSelectedIconName] = useState<string>(
    ASSET_META[0]?.name || ''
  )
  const [iconSize, setIconSize] = useState<number>(64)

  // A mapping of colorIndex -> colorHex for the selected icon
  const [selectedColors, setSelectedColors] = useState<Record<number, string>>(
    {}
  )

  const groups = [
    'All',
    ...Array.from(new Set(ASSET_META.map(meta => meta.group))),
  ]

  const filteredAssets = ASSET_META.filter(meta => {
    const matchesGroup = selectedGroup === 'All' || meta.group === selectedGroup
    const matchesSearch = meta.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
    return matchesGroup && matchesSearch
  })

  const selectedMeta = ASSET_META.find(m => m.name === selectedIconName)
  const SelectedComponent = selectedMeta?.component as
    ComponentType<SVGProps<SVGSVGElement>> | undefined

  // Compute inline styles for CSS variables dynamically
  const styleProps: Record<string, string> = {}
  if (selectedMeta) {
    for (let i = 1; i <= selectedMeta.colorsCount; i++) {
      if (selectedColors[i]) {
        styleProps[`--icon-color-${i}`] = selectedColors[i]
      }
    }
  }

  const handleColorChange = (index: number, hex: string) => {
    setSelectedColors(prev => ({ ...prev, [index]: hex }))
  }

  return (
    <section className="mb-24 w-full">
      <div className="mb-6">
        <h2 className="mb-2 text-3xl font-bold tracking-tight">
          3. SVG System
        </h2>
        <p className="text-foreground">
          Explore, resize, and recolor asset components generated from SVGs.
        </p>
      </div>

      <div className="border-border bg-card flex h-[85vh] w-full flex-col overflow-hidden border md:flex-row">
        {/* Left Panel - List of Icons */}
        <div className="border-border bg-muted/10 h-full w-full [scrollbar-width:none] overflow-y-auto border-r [-ms-overflow-style:none] md:w-1/3 [&::-webkit-scrollbar]:hidden">
          {/* Sticky Header with Filters */}
          <div className="bg-background/95 border-border sticky top-0 z-10 space-y-3 border-b p-4 backdrop-blur">
            <div className="flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
              {groups.map(group => (
                <button
                  key={group}
                  onClick={() => setSelectedGroup(group)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    selectedGroup === group
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background border-border hover:bg-muted'
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
            <div>
              <input
                type="text"
                placeholder="Search icons..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="border-border bg-background focus:ring-primary w-full rounded-md border px-3 py-2 text-sm focus:ring-1 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-10 p-6">
            {filteredAssets.length > 0 ? (
              <div className="grid grid-cols-3 gap-4">
                {filteredAssets.map(meta => {
                  const Comp = meta.component as ComponentType<
                    SVGProps<SVGSVGElement>
                  >
                  const isSelected = selectedIconName === meta.name
                  if (!Comp) return null
                  return (
                    <div
                      key={meta.name}
                      onClick={() => {
                        setSelectedIconName(meta.name)
                        setSelectedColors({}) // reset colors when switching icon
                      }}
                      className={`group flex cursor-pointer flex-col items-center gap-2 ${
                        isSelected
                          ? 'ring-primary ring-offset-card bg-background rounded-lg p-2 ring-2 ring-offset-2'
                          : 'hover:bg-muted/50 hover:border-border rounded-lg border border-transparent p-2 transition-colors'
                      }`}
                    >
                      <div className="bg-muted/30 flex h-12 w-12 items-center justify-center rounded-md">
                        <Comp width={24} height={24} />
                      </div>
                      <span
                        className="text-foreground w-full truncate text-center text-[10px] font-medium"
                        title={meta.name}
                      >
                        {meta.name}
                      </span>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-foreground py-10 text-center">
                No icons found.
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Icon Playground */}
        <div className="bg-background flex h-full w-full flex-col md:w-2/3">
          {selectedMeta ? (
            <>
              <div className="border-border bg-card flex items-end justify-between border-b p-6">
                <div>
                  <p className="mb-1 text-xs font-semibold tracking-widest uppercase">
                    {selectedMeta.group}
                  </p>
                  <h3 className="text-2xl font-bold md:text-4xl">
                    {selectedMeta.name}
                  </h3>
                </div>
              </div>

              {/* Preview Area */}
              <div className="bg-checker bg-muted/20 pattern-dots relative flex w-full flex-1 items-center justify-center overflow-hidden">
                {SelectedComponent && (
                  <SelectedComponent
                    width={iconSize}
                    height={iconSize}
                    style={styleProps}
                    className="transition-all duration-300"
                  />
                )}
              </div>

              {/* Controls Area */}
              <div className="border-border bg-card space-y-6 border-t p-6">
                {/* Size Control */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold tracking-widest uppercase">
                      Icon Size
                    </label>
                    <span className="font-mono text-sm">{iconSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="16"
                    max="256"
                    step="8"
                    value={iconSize}
                    onChange={e => setIconSize(Number(e.target.value))}
                    className="accent-primary w-full"
                  />
                </div>

                {/* Color Controls */}
                {selectedMeta.colorsCount > 0 ? (
                  <div className="space-y-4">
                    <label className="text-xs font-bold tracking-widest uppercase">
                      Colors ({selectedMeta.colorsCount} configurable)
                    </label>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {Array.from({ length: selectedMeta.colorsCount }).map(
                        (_, idx) => {
                          const colorIndex = idx + 1
                          return (
                            <div
                              key={colorIndex}
                              className="border-border bg-background space-y-2 rounded-lg border p-3"
                            >
                              <div className="text-foreground mb-2 text-xs font-medium">
                                Color {colorIndex}
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {COLOR_PALETTE.map(color => (
                                  <button
                                    key={color.name}
                                    onClick={() =>
                                      handleColorChange(colorIndex, color.hex)
                                    }
                                    className={`h-6 w-6 rounded-full border shadow-sm transition-all ${
                                      selectedColors[colorIndex] === color.hex
                                        ? 'ring-primary scale-110 ring-2 ring-offset-1'
                                        : 'border-border hover:scale-110'
                                    }`}
                                    style={{ backgroundColor: color.hex }}
                                    title={color.name}
                                  />
                                ))}
                                <button
                                  onClick={() => {
                                    const newColors = { ...selectedColors }
                                    delete newColors[colorIndex]
                                    setSelectedColors(newColors)
                                  }}
                                  className="border-border bg-muted hover:bg-destructive hover:text-destructive-foreground flex h-6 w-6 items-center justify-center rounded-full border text-[10px] transition-colors"
                                  title="Reset Color"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>
                          )
                        }
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-muted-foreground bg-muted/30 border-border rounded-lg border p-4 text-sm">
                    This icon has no configurable colors (it may use gradients,
                    none, or lack standard fill/stroke).
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-muted-foreground flex flex-1 items-center justify-center">
              Select an icon to preview
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
