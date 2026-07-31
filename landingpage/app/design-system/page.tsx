"use client";

import { useState } from "react";
import { brandColors, globalColors, functionalColors, ColorShade, ColorGroup } from "./colors";

type SelectedColorState = {
  category: string;
  groupName: string;
  shades: ColorShade[];
  activeShadeIndex: number;
};

export default function DesignSystemPage() {
  const [selected, setSelected] = useState<SelectedColorState>({
    category: "Brand Colors",
    groupName: brandColors[0].name,
    shades: [brandColors[0]],
    activeShadeIndex: 0,
  });

  const activeShade = selected.shades[selected.activeShadeIndex];

  const getMainShade = (shades: ColorShade[]) => {
    const shade500 = shades.find((s) => s.name === "500");
    if (shade500) return shade500;
    const primary = shades.find((s) => s.name.includes("primary"));
    if (primary) return primary;
    return shades[0];
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="mb-6">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Design System</h1>
        <p className="text-muted-foreground">
          Explore and copy brand, global, and functional color tokens.
        </p>
      </div>

      {/* Main Container */}
      <section className="flex flex-col md:flex-row border border-border  shadow-sm overflow-hidden w-full h-[85vh] bg-card">
        <h2 className="sr-only">Color Showcase</h2>
        {/* Left Panel - Color List (Hidden Scrollbar) */}
        <div className="w-full md:w-1/3 h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] border-r border-border p-6 bg-muted/10 space-y-10">
          
          {/* Brand Colors */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Brand Colors</h2>
            <div className="grid grid-cols-4 gap-4">
              {brandColors.map((color) => (
                <div
                  key={color.name}
                  onClick={() =>
                    setSelected({
                      category: "Brand Colors",
                      groupName: color.name,
                      shades: [color],
                      activeShadeIndex: 0,
                    })
                  }
                  className={`cursor-pointer group flex flex-col items-center gap-2 ${
                    selected.category === "Brand Colors" && selected.groupName === color.name
                      ? "ring-2 ring-primary ring-offset-2 ring-offset-card rounded-lg p-1 bg-background"
                      : "p-1 hover:bg-muted/50 rounded-lg transition-colors"
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-full border border-border/50 shadow-sm"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                  <span className="text-[10px] md:text-xs text-foreground font-medium truncate w-full text-center">
                    {color.name.replace("%", "")}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Global Colors */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Global Colors</h2>
            <div className="grid grid-cols-4 gap-4">
              {globalColors.map((group) => {
                const mainShade = getMainShade(group.shades);
                return (
                  <div
                    key={group.name}
                    onClick={() =>
                      setSelected({
                        category: "Global Colors",
                        groupName: group.name,
                        shades: group.shades,
                        activeShadeIndex: group.shades.indexOf(mainShade) !== -1 ? group.shades.indexOf(mainShade) : 0,
                      })
                    }
                    className={`cursor-pointer group flex flex-col items-center gap-2 ${
                      selected.category === "Global Colors" && selected.groupName === group.name
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-card rounded-lg p-1 bg-background"
                        : "p-1 hover:bg-muted/50 rounded-lg transition-colors"
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-full border border-border/50 shadow-sm"
                      style={{ backgroundColor: mainShade.hex }}
                      title={group.name}
                    />
                    <span className="text-[10px] md:text-xs text-foreground font-medium capitalize truncate w-full text-center">
                      {group.name.replace("-", " ")}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Functional Colors */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Functional Colors</h2>
            <div className="grid grid-cols-4 gap-4">
              {functionalColors.map((group) => {
                const mainShade = getMainShade(group.shades);
                return (
                  <div
                    key={group.name}
                    onClick={() =>
                      setSelected({
                        category: "Functional Colors",
                        groupName: group.name,
                        shades: group.shades,
                        activeShadeIndex: group.shades.indexOf(mainShade) !== -1 ? group.shades.indexOf(mainShade) : 0,
                      })
                    }
                    className={`cursor-pointer group flex flex-col items-center gap-2 ${
                      selected.category === "Functional Colors" && selected.groupName === group.name
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-card rounded-lg p-1 bg-background"
                        : "p-1 hover:bg-muted/50 rounded-lg transition-colors"
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-full border border-border/50 shadow-sm"
                      style={{ backgroundColor: mainShade.hex }}
                      title={group.name}
                    />
                    <span className="text-[10px] md:text-xs text-foreground font-medium capitalize truncate w-full text-center">
                      {group.name.replace("-", " ")}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Panel - Showcase */}
        <div className="w-full md:w-2/3 h-full flex flex-col bg-background">
          
          {/* Title Area */}
          <div className="p-6 border-b border-border flex items-end justify-between bg-card">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">
                {selected.category}
              </p>
              <h2 className="text-2xl md:text-4xl font-bold capitalize">
                {selected.groupName.replace("-", " ")}
                {activeShade.name !== selected.groupName && (
                  <span className="text-muted-foreground/50 ml-2 font-medium">
                    {activeShade.name}
                  </span>
                )}
              </h2>
            </div>
          </div>

          {/* Color Demo Area (Main Focus) */}
          <div
            className="flex-1 w-full transition-colors duration-500 shadow-inner"
            style={{ backgroundColor: activeShade.hex }}
          />

          {/* Sub Info Area */}
          <div className="p-6 border-t border-border bg-card grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                HEX Value
              </label>
              <div className="font-mono text-xl md:text-2xl font-semibold tracking-wide text-foreground">
                {activeShade.hex.toUpperCase()}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                Tailwind Class
              </label>
              <div className="font-mono text-sm md:text-base bg-muted py-2 px-4 rounded-md break-all border border-border/50 inline-block w-full">
                {activeShade.tailwind}
              </div>
            </div>
          </div>

          {/* Variant Selector */}
          {selected.shades.length > 1 && (
            <div className="p-4 border-t border-border bg-muted/20 overflow-x-auto flex flex-nowrap items-center gap-4">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider shrink-0 mr-2">
                Shades
              </span>
              {selected.shades.map((shade, idx) => (
                <button
                  key={shade.name}
                  onClick={() => setSelected((prev) => ({ ...prev, activeShadeIndex: idx }))}
                  className={`group flex flex-col items-center gap-1.5 transition-all shrink-0 ${
                    selected.activeShadeIndex === idx
                      ? "scale-105"
                      : "opacity-70 hover:opacity-100 hover:scale-105"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-md shadow-sm border border-border/50 transition-all ${
                      selected.activeShadeIndex === idx
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                        : ""
                    }`}
                    style={{ backgroundColor: shade.hex }}
                    title={shade.name}
                  />
                  <span
                    className={`text-[10px] font-medium ${
                      selected.activeShadeIndex === idx ? "text-foreground font-bold" : "text-muted-foreground"
                    }`}
                  >
                    {shade.name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
