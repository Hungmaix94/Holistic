"use client";

import { useState } from "react";
import type { ComponentType, SVGProps } from "react";
import { ASSET_META } from "../../assets/meta";

// Characteristic colors from globals.css
const COLOR_PALETTE = [
  { name: "Primary", hex: "#31BBAC" },
  { name: "Foreground", hex: "#36383B" },
  { name: "Blue", hex: "#3B82F6" },
  { name: "Green", hex: "#22C55E" },
  { name: "Orange", hex: "#F97316" },
  { name: "Red", hex: "#EF4444" },
  { name: "Purple", hex: "#A855F7" },
  { name: "Yellow", hex: "#EAB308" },
  { name: "Gray", hex: "#A3A7B0" },
  { name: "White", hex: "#FFFFFF" },
];

export function SvgSection() {
  const [selectedGroup, setSelectedGroup] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Default selected icon is the first one
  const [selectedIconName, setSelectedIconName] = useState<string>(ASSET_META[0]?.name || "");
  const [iconSize, setIconSize] = useState<number>(64);
  
  // A mapping of colorIndex -> colorHex for the selected icon
  const [selectedColors, setSelectedColors] = useState<Record<number, string>>({});

  const groups = ["All", ...Array.from(new Set(ASSET_META.map((meta) => meta.group)))];
  
  const filteredAssets = ASSET_META.filter((meta) => {
    const matchesGroup = selectedGroup === "All" || meta.group === selectedGroup;
    const matchesSearch = meta.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  const selectedMeta = ASSET_META.find((m) => m.name === selectedIconName);
  const SelectedComponent = selectedMeta?.component as ComponentType<SVGProps<SVGSVGElement>> | undefined;

  // Compute inline styles for CSS variables dynamically
  const styleProps: Record<string, string> = {};
  if (selectedMeta) {
    for (let i = 1; i <= selectedMeta.colorsCount; i++) {
      if (selectedColors[i]) {
        styleProps[`--icon-color-${i}`] = selectedColors[i];
      }
    }
  }

  const handleColorChange = (index: number, hex: string) => {
    setSelectedColors(prev => ({ ...prev, [index]: hex }));
  };

  return (
    <section className="mb-24 w-full">
      <div className="mb-6">
        <h2 className="text-3xl font-bold tracking-tight mb-2">3. SVG System</h2>
        <p className="text-foreground">Explore, resize, and recolor asset components generated from SVGs.</p>
      </div>

      <div className="w-full flex flex-col md:flex-row border border-border overflow-hidden h-[85vh] bg-card">
        {/* Left Panel - List of Icons */}
        <div className="w-full md:w-1/3 h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] border-r border-border bg-muted/10">
          
          {/* Sticky Header with Filters */}
          <div className="sticky top-0 bg-background/95 backdrop-blur z-10 p-4 border-b border-border space-y-3">
            <div className="flex gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden pb-1">
              {groups.map((group) => (
                <button
                  key={group}
                  onClick={() => setSelectedGroup(group)}
                  className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap rounded-md border transition-colors ${
                    selectedGroup === group ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:bg-muted"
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
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="p-6 space-y-10">
            {filteredAssets.length > 0 ? (
              <div className="grid grid-cols-3 gap-4">
                {filteredAssets.map((meta) => {
                  const Comp = meta.component as ComponentType<SVGProps<SVGSVGElement>>;
                  const isSelected = selectedIconName === meta.name;
                  return (
                    <div
                      key={meta.name}
                      onClick={() => {
                        setSelectedIconName(meta.name);
                        setSelectedColors({}); // reset colors when switching icon
                      }}
                      className={`cursor-pointer group flex flex-col items-center gap-2 ${
                        isSelected
                          ? "ring-2 ring-primary ring-offset-2 ring-offset-card rounded-lg p-2 bg-background"
                          : "p-2 hover:bg-muted/50 rounded-lg transition-colors border border-transparent hover:border-border"
                      }`}
                    >
                      <div className="flex items-center justify-center w-12 h-12 bg-muted/30 rounded-md">
                        <Comp width={24} height={24} />
                      </div>
                      <span className="text-[10px] text-foreground font-medium truncate w-full text-center" title={meta.name}>
                        {meta.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-10 text-foreground">No icons found.</div>
            )}
          </div>
        </div>

        {/* Right Panel - Icon Playground */}
        <div className="w-full md:w-2/3 h-full flex flex-col bg-background">
          {selectedMeta ? (
            <>
              <div className="p-6 border-b border-border flex items-end justify-between bg-card">
                <div>
                  <p className="text-xs uppercase tracking-widest font-semibold mb-1">{selectedMeta.group}</p>
                  <h3 className="text-2xl md:text-4xl font-bold">{selectedMeta.name}</h3>
                </div>
              </div>

              {/* Preview Area */}
              <div className="flex-1 w-full bg-checker flex items-center justify-center bg-muted/20 relative overflow-hidden pattern-dots">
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
              <div className="p-6 border-t border-border bg-card space-y-6">
                
                {/* Size Control */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-widest">Icon Size</label>
                    <span className="text-sm font-mono">{iconSize}px</span>
                  </div>
                  <input 
                    type="range" 
                    min="16" 
                    max="256" 
                    step="8" 
                    value={iconSize} 
                    onChange={(e) => setIconSize(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                </div>

                {/* Color Controls */}
                {selectedMeta.colorsCount > 0 ? (
                  <div className="space-y-4">
                    <label className="text-xs font-bold uppercase tracking-widest">
                      Colors ({selectedMeta.colorsCount} configurable)
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Array.from({ length: selectedMeta.colorsCount }).map((_, idx) => {
                        const colorIndex = idx + 1;
                        return (
                          <div key={colorIndex} className="space-y-2 p-3 border border-border rounded-lg bg-background">
                            <div className="text-xs font-medium text-foreground mb-2">Color {colorIndex}</div>
                            <div className="flex flex-wrap gap-2">
                              {COLOR_PALETTE.map((color) => (
                                <button
                                  key={color.name}
                                  onClick={() => handleColorChange(colorIndex, color.hex)}
                                  className={`w-6 h-6 rounded-full border shadow-sm transition-all ${
                                    selectedColors[colorIndex] === color.hex 
                                      ? "ring-2 ring-primary ring-offset-1 scale-110" 
                                      : "border-border hover:scale-110"
                                  }`}
                                  style={{ backgroundColor: color.hex }}
                                  title={color.name}
                                />
                              ))}
                              <button 
                                onClick={() => {
                                  const newColors = { ...selectedColors };
                                  delete newColors[colorIndex];
                                  setSelectedColors(newColors);
                                }}
                                className="w-6 h-6 rounded-full border border-border bg-muted flex items-center justify-center text-[10px] hover:bg-destructive hover:text-destructive-foreground transition-colors"
                                title="Reset Color"
                              >
                                ✕
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground p-4 bg-muted/30 rounded-lg border border-border">
                    This icon has no configurable colors (it may use gradients, none, or lack standard fill/stroke).
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              Select an icon to preview
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
