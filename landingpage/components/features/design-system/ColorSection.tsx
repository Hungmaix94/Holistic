'use client'

import { useState } from 'react'
import {
  colorCategories,
  ColorShade,
} from '../../../constants/design-system/colors'

type SelectedColorState = {
  categoryId: string
  groupName: string
  shades: ColorShade[]
  activeShadeIndex: number
}

export function ColorSection() {
  const defaultCategory = colorCategories[0]
  const defaultGroup = defaultCategory.groups[0]

  const [selected, setSelected] = useState<SelectedColorState>({
    categoryId: defaultCategory.id,
    groupName: defaultGroup.name,
    shades: defaultGroup.shades,
    activeShadeIndex: 0,
  })

  const [searchQuery, setSearchQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')

  const activeShade = selected.shades[selected.activeShadeIndex]

  const getMainShade = (shades: ColorShade[]) => {
    const shade500 = shades.find(s => s.name === '500')
    if (shade500) return shade500
    const primary = shades.find(s => s.name.includes('primary'))
    if (primary) return primary
    return shades[0]
  }

  const filteredCategories = colorCategories
    .map(category => {
      return {
        ...category,
        groups: category.groups
          .map(group => {
            const filteredShades = group.shades.filter(
              shade =>
                shade.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                group.name.toLowerCase().includes(searchQuery.toLowerCase())
            )
            if (group.name.toLowerCase().includes(searchQuery.toLowerCase())) {
              return group
            }
            return { ...group, shades: filteredShades }
          })
          .filter(group => group.shades.length > 0),
      }
    })
    .filter(
      category =>
        category.groups.length > 0 &&
        (filterCategory === 'All' || filterCategory === category.id)
    )

  return (
    <section className="mb-24 w-full">
      <div className="mb-6">
        <h2 className="mb-2 text-3xl font-bold tracking-tight">
          1. Colors System
        </h2>
        <p className="text-foreground">
          Explore and copy theme, brand, global, and functional color tokens.
        </p>
      </div>

      <div className="border-border bg-card flex h-[85vh] w-full flex-col overflow-hidden border md:flex-row">
        {/* Left Panel */}
        <div className="border-border bg-muted/10 h-full w-full [scrollbar-width:none] overflow-y-auto border-r [-ms-overflow-style:none] md:w-1/3 [&::-webkit-scrollbar]:hidden">
          {/* Sticky Header with Filters */}
          <div className="bg-background/95 border-border sticky top-0 z-10 space-y-3 border-b p-4 backdrop-blur">
            <div className="flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
              <button
                onClick={() => setFilterCategory('All')}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  filterCategory === 'All'
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-border hover:bg-muted'
                }`}
              >
                All
              </button>
              {colorCategories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setFilterCategory(category.id)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    filterCategory === category.id
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background border-border hover:bg-muted'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
            <div>
              <input
                type="text"
                placeholder="Search colors..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="border-border bg-background focus:ring-primary w-full rounded-md border px-3 py-2 text-sm focus:ring-1 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-10 p-6">
            {filteredCategories.length > 0 ? (
              filteredCategories.map(category => (
                <section key={category.id}>
                  <div className="mb-4">
                    <h3 className="text-foreground text-sm font-bold tracking-wider uppercase">
                      {category.name}
                    </h3>
                    {category.metadata?.description && (
                      <p className="text-muted-foreground mt-1 text-[10px]">
                        {category.metadata.description}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    {category.groups.map(group => {
                      const mainShade = getMainShade(group.shades)
                      return (
                        <div
                          key={group.name}
                          onClick={() =>
                            setSelected({
                              categoryId: category.id,
                              groupName: group.name,
                              shades: group.shades,
                              activeShadeIndex:
                                group.shades.indexOf(mainShade) !== -1
                                  ? group.shades.indexOf(mainShade)
                                  : 0,
                            })
                          }
                          className={`group flex cursor-pointer flex-col items-center gap-2 ${
                            selected.categoryId === category.id &&
                            selected.groupName === group.name
                              ? 'ring-primary ring-offset-card bg-background rounded-lg p-1 ring-2 ring-offset-2'
                              : 'hover:bg-muted/50 rounded-lg p-1 transition-colors'
                          }`}
                        >
                          <div
                            className="border-border/50 h-10 w-10 rounded-full border shadow-sm"
                            style={{ backgroundColor: mainShade.hex }}
                            title={group.name}
                          />
                          <span className="text-foreground w-full truncate text-center text-[10px] font-medium capitalize md:text-xs">
                            {group.name.replace('-', ' ')}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </section>
              ))
            ) : (
              <div className="text-foreground py-10 text-center">
                No colors found.
              </div>
            )}
          </div>
        </div>

        {/* Right Panel */}
        <div className="bg-background flex h-full w-full flex-col md:w-2/3">
          <div className="border-border bg-card flex items-end justify-between border-b p-6">
            <div>
              <p className="mb-1 text-xs font-semibold tracking-widest uppercase">
                {colorCategories.find(c => c.id === selected.categoryId)
                  ?.name || selected.categoryId}
              </p>
              <h3 className="text-2xl font-bold capitalize md:text-4xl">
                {selected.groupName.replace('-', ' ')}
                {activeShade.name !== selected.groupName &&
                  activeShade.name !== 'Brand' && (
                    <span className="ml-2 font-medium opacity-50">
                      {activeShade.name}
                    </span>
                  )}
              </h3>
            </div>
          </div>

          <div
            className="w-full flex-1 shadow-inner transition-colors duration-500"
            style={{ backgroundColor: activeShade.hex }}
          />

          <div className="border-border bg-card grid grid-cols-1 items-center gap-6 border-t p-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase">
                HEX Value
              </label>
              <div className="text-foreground font-mono text-xl font-semibold tracking-wide md:text-2xl">
                {activeShade.hex.toUpperCase()}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold tracking-widest uppercase">
                Tailwind Class
              </label>
              <div className="bg-muted border-border/50 inline-block w-full rounded-md border px-4 py-2 font-mono text-sm break-all md:text-base">
                {activeShade.tailwind}
              </div>
            </div>
          </div>

          {selected.shades.length > 1 && (
            <div className="border-border bg-muted/20 flex flex-nowrap items-center gap-4 overflow-x-auto border-t p-4">
              <span className="mr-2 shrink-0 text-xs font-semibold tracking-wider uppercase">
                Shades
              </span>
              {selected.shades.map((shade, idx) => (
                <button
                  key={shade.name}
                  onClick={() =>
                    setSelected(prev => ({ ...prev, activeShadeIndex: idx }))
                  }
                  className={`group flex shrink-0 flex-col items-center gap-1.5 transition-all ${
                    selected.activeShadeIndex === idx
                      ? 'scale-105'
                      : 'opacity-70 hover:scale-105 hover:opacity-100'
                  }`}
                >
                  <div
                    className={`border-border/50 h-10 w-10 rounded-md border shadow-sm transition-all ${
                      selected.activeShadeIndex === idx
                        ? 'ring-primary ring-offset-background ring-2 ring-offset-2'
                        : ''
                    }`}
                    style={{ backgroundColor: shade.hex }}
                    title={shade.name}
                  />
                  <span
                    className={`text-[10px] font-medium ${selected.activeShadeIndex === idx ? 'text-foreground font-bold' : ''}`}
                  >
                    {shade.name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
