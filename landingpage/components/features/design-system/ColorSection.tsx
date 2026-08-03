"use client";

import { useState } from "react";
import { colorCategories, ColorShade } from "../../../constants/design-system/colors";

type SelectedColorState = {
  categoryId: string;
  groupName: string;
  shades: ColorShade[];
  activeShadeIndex: number;
};

export function ColorSection() {
  const defaultCategory = colorCategories[0];
  const defaultGroup = defaultCategory.groups[0];
  
  const [selected, setSelected] = useState<SelectedColorState>({
    categoryId: defaultCategory.id,
    groupName: defaultGroup.name,
    shades: defaultGroup.shades,
    activeShadeIndex: 0,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const activeShade = selected.shades[selected.activeShadeIndex];

  const getMainShade = (shades: ColorShade[]) => {
    const shade500 = shades.find((s) => s.name === "500");
    if (shade500) return shade500;
    const primary = shades.find((s) => s.name.includes("primary"));
    if (primary) return primary;
    return shades[0];
  };

  const filteredCategories = colorCategories.map(category => {
    return {
      ...category,
      groups: category.groups.map(group => {
        const filteredShades = group.shades.filter(shade => 
          shade.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
          group.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        if (group.name.toLowerCase().includes(searchQuery.toLowerCase())) {
          return group;
        }
        return { ...group, shades: filteredShades };
      }).filter(group => group.shades.length > 0)
    };
  }).filter(category => category.groups.length > 0 && (filterCategory === "All" || filterCategory === category.id));

  return (
    <section className="mb-24 w-full">
      <div className="mb-6">
        <h2 className="text-3xl font-bold tracking-tight mb-2">1. Colors System</h2>
        <p className="text-foreground">Explore and copy theme, brand, global, and functional color tokens.</p>
      </div>

      <div className="w-full flex flex-col md:flex-row border border-border overflow-hidden h-[85vh] bg-card">
        {/* Left Panel */}
        <div className="w-full md:w-1/3 h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] border-r border-border bg-muted/10">
          
          {/* Sticky Header with Filters */}
          <div className="sticky top-0 bg-background/95 backdrop-blur z-10 p-4 border-b border-border space-y-3">
            <div className="flex gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden pb-1">
              <button
                onClick={() => setFilterCategory("All")}
                className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap rounded-md border transition-colors ${
                  filterCategory === "All" ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:bg-muted"
                }`}
              >
                All
              </button>
              {colorCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setFilterCategory(category.id)}
                  className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap rounded-md border transition-colors ${
                    filterCategory === category.id ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:bg-muted"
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
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="p-6 space-y-10">
            {filteredCategories.length > 0 ? (
              filteredCategories.map(category => (
                <section key={category.id}>
                  <div className="mb-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">{category.name}</h3>
                    {category.metadata?.description && (
                      <p className="text-[10px] text-muted-foreground mt-1">{category.metadata.description}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    {category.groups.map((group) => {
                      const mainShade = getMainShade(group.shades);
                      return (
                        <div
                          key={group.name}
                          onClick={() => setSelected({ categoryId: category.id, groupName: group.name, shades: group.shades, activeShadeIndex: group.shades.indexOf(mainShade) !== -1 ? group.shades.indexOf(mainShade) : 0 })}
                          className={`cursor-pointer group flex flex-col items-center gap-2 ${
                            selected.categoryId === category.id && selected.groupName === group.name
                              ? "ring-2 ring-primary ring-offset-2 ring-offset-card rounded-lg p-1 bg-background"
                              : "p-1 hover:bg-muted/50 rounded-lg transition-colors"
                          }`}
                        >
                          <div className="w-10 h-10 rounded-full border border-border/50 shadow-sm" style={{ backgroundColor: mainShade.hex }} title={group.name} />
                          <span className="text-[10px] md:text-xs text-foreground font-medium capitalize truncate w-full text-center">{group.name.replace("-", " ")}</span>
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))
            ) : (
              <div className="text-center py-10 text-foreground">No colors found.</div>
            )}
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-full md:w-2/3 h-full flex flex-col bg-background">
          <div className="p-6 border-b border-border flex items-end justify-between bg-card">
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold mb-1">
                {colorCategories.find(c => c.id === selected.categoryId)?.name || selected.categoryId}
              </p>
              <h3 className="text-2xl md:text-4xl font-bold capitalize">
                {selected.groupName.replace("-", " ")}
                {activeShade.name !== selected.groupName && activeShade.name !== "Brand" && <span className="ml-2 font-medium opacity-50">{activeShade.name}</span>}
              </h3>
            </div>
          </div>

          <div className="flex-1 w-full transition-colors duration-500 shadow-inner" style={{ backgroundColor: activeShade.hex }} />

          <div className="p-6 border-t border-border bg-card grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest">HEX Value</label>
              <div className="font-mono text-xl md:text-2xl font-semibold tracking-wide text-foreground">{activeShade.hex.toUpperCase()}</div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest">Tailwind Class</label>
              <div className="font-mono text-sm md:text-base bg-muted py-2 px-4 rounded-md break-all border border-border/50 inline-block w-full">{activeShade.tailwind}</div>
            </div>
          </div>

          {selected.shades.length > 1 && (
            <div className="p-4 border-t border-border bg-muted/20 overflow-x-auto flex flex-nowrap items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider shrink-0 mr-2">Shades</span>
              {selected.shades.map((shade, idx) => (
                <button
                  key={shade.name}
                  onClick={() => setSelected((prev) => ({ ...prev, activeShadeIndex: idx }))}
                  className={`group flex flex-col items-center gap-1.5 transition-all shrink-0 ${
                    selected.activeShadeIndex === idx ? "scale-105" : "opacity-70 hover:opacity-100 hover:scale-105"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-md shadow-sm border border-border/50 transition-all ${
                      selected.activeShadeIndex === idx ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
                    }`}
                    style={{ backgroundColor: shade.hex }}
                    title={shade.name}
                  />
                  <span className={`text-[10px] font-medium ${selected.activeShadeIndex === idx ? "text-foreground font-bold" : ""}`}>{shade.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
