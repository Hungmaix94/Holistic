"use client";

import { ColorSection } from "../../components/features/design-system/ColorSection";
import { TypographySection } from "../../components/features/design-system/TypographySection";
import { SvgSection } from "../../components/features/design-system/SvgSection";

export default function DesignSystemPage() {
  return (
    <div className="w-full py-10 px-4 md:px-8">
      <div className="mb-12 border-b border-border pb-8">
        <h2 className="text-5xl font-extrabold tracking-tight mb-4">Design System</h2>
        <p className="text-xl max-w-2xl text-foreground">
          The central hub for all our design tokens, showcasing colors and typography variants synced from Figma.
        </p>
      </div>
      
      <ColorSection />
      <TypographySection />
      <SvgSection />
    </div>
  );
}
