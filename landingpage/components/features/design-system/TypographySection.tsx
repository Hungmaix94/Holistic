"use client";

import { useState } from "react";
import { typographyStructure, typographyStyles, ActiveTypographySelection } from "../../../constants/design-system/typography";

export function TypographySection() {
  const [active, setActive] = useState<ActiveTypographySelection>({
    id: "H1",
    label: "Heading 1",
    device: "Desktop",
    size: "Medium",
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [filterDevice, setFilterDevice] = useState("All"); // All, Desktop, Mobile

  const activeStyle = typographyStyles[active.device][active.size][active.id];

  const devices = ["Desktop", "Mobile"] as const;
  const filteredDevices = devices.filter((d) => filterDevice === "All" || filterDevice === d);

  const getWeightName = (weight: string) => {
    switch (weight) {
      case "100": return "Thin";
      case "200": return "Extra Light";
      case "300": return "Light";
      case "400": return "Regular";
      case "500": return "Medium";
      case "600": return "Semibold";
      case "700": return "Bold";
      case "800": return "Extra Bold";
      case "900": return "Black";
      default: return weight;
    }
  };

  return (
    <div className="mb-24 w-full">
      <div className="mb-6">
        <h2 className="text-3xl font-bold tracking-tight mb-2">2. Typography System</h2>
        <p className="text-foreground">Explore typography variants across devices and sizes.</p>
      </div>

      <div className="w-full flex flex-col md:flex-row border border-border overflow-hidden h-[85vh] bg-card">
        {/* Left Panel */}
        <div className="w-full md:w-[45%] h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] border-r border-border bg-muted/10">
          
          {/* Sticky Header with Filters */}
          <div className="sticky top-0 bg-background/95 backdrop-blur z-20 p-4 border-b border-border space-y-3">
            <div className="flex gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden pb-1">
              {["All", "Desktop", "Mobile"].map((device) => (
                <button
                  key={device}
                  onClick={() => setFilterDevice(device)}
                  className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap rounded-md border transition-colors ${
                    filterDevice === device ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:bg-muted"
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
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {filteredDevices.map((device) => {
            // Filter categories based on search query
            const filteredCategories = typographyStructure.categories.map(cat => ({
              ...cat,
              items: cat.items.filter(item => 
                item.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
                item.id.toLowerCase().includes(searchQuery.toLowerCase())
              )
            })).filter(cat => cat.items.length > 0);

            if (filteredCategories.length === 0) return null;

            return (
              <div key={device} className="border-b border-border last:border-b-0">
                <div className="sticky top-[108px] bg-muted/95 backdrop-blur-md p-4 border-b border-border z-10">
                  <h3 className="text-sm font-bold uppercase tracking-wider">{device}</h3>
                </div>
                
                <div className="p-6 space-y-10">
                  {filteredCategories.map((category) => (
                    <div key={category.name} className="space-y-4">
                      <h3 className="text-xs font-semibold uppercase">{category.name}</h3>
                      
                      {category.items.map((item) => (
                        <div key={item.id} className="grid grid-cols-3 gap-3">
                          {(["Small", "Medium", "Large"] as const).map((size) => {
                            const isSelected = active.id === item.id && active.device === device && active.size === size;
                            const styleInfo = typographyStyles[device][size][item.id];
                            
                            return (
                              <div
                                key={size}
                                onClick={() => setActive({ id: item.id, label: item.label, device, size })}
                                className={`cursor-pointer group flex flex-col items-center justify-center p-4 border rounded-lg transition-all ${
                                  isSelected 
                                    ? "border-primary bg-background shadow-sm ring-1 ring-primary" 
                                    : "border-border/50 bg-background/50 hover:border-border hover:bg-background"
                                }`}
                              >
                                <div 
                                  className={`mb-3 ${styleInfo.tailwindClass}`}
                                  style={{
                                    fontFamily: `var(--${styleInfo.fontFamilyClass})`,
                                    fontWeight: styleInfo.fontWeight,
                                  }}
                                >
                                  Ag
                                </div>
                                <div className="text-center w-full">
                                  <p className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${isSelected ? "text-primary" : ""}`}>{size}</p>
                                  <p className="text-xs font-medium">{item.id}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          
          {filteredDevices.every(d => {
            const hasItems = typographyStructure.categories.some(cat => 
              cat.items.some(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase()))
            );
            return !hasItems;
          }) && (
            <div className="text-center py-10 text-foreground">No typography found.</div>
          )}
        </div>

        {/* Right Panel */}
        <div className="w-full md:w-[55%] h-full flex flex-col bg-background">
          <div className="p-6 border-b border-border bg-card">
            <p className="text-xs uppercase tracking-widest font-semibold mb-1">{active.device} / {active.size}</p>
            <h3 className="text-2xl md:text-4xl font-bold">{active.label} <span className="opacity-50 text-2xl">({active.id})</span></h3>
          </div>

          <div className="flex-1 w-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] p-8 md:p-12 flex items-center justify-center">
             <div 
                className={`${activeStyle.tailwindClass} text-foreground break-words w-full max-w-2xl text-center`}
                style={{
                  fontFamily: `var(--${activeStyle.fontFamilyClass})`,
                  fontWeight: activeStyle.fontWeight,
                  fontSize: activeStyle.fontSize
                }}
              >
                The quick brown fox jumps over the lazy dog.
             </div>
          </div>

          <div className="p-6 border-t border-border bg-card grid grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest">Font Size</label>
              <div className="font-mono text-lg font-medium text-foreground">{activeStyle.fontSize}</div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest">Line Height</label>
              <div className="font-mono text-lg font-medium text-foreground">{activeStyle.lineHeight}</div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-widest">Weight</label>
              <div className="font-mono text-lg font-medium text-foreground capitalize">
                {getWeightName(activeStyle.fontWeight)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
