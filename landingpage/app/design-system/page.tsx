'use client'

import { ColorSection } from '../../components/features/design-system/ColorSection'
import { TypographySection } from '../../components/features/design-system/TypographySection'
import { SvgSection } from '../../components/features/design-system/SvgSection'

export default function DesignSystemPage() {
  return (
    <div className="w-full px-4 py-10 md:px-8">
      <div className="border-border mb-12 border-b pb-8">
        <h2 className="mb-4 text-5xl font-extrabold tracking-tight">
          Design System
        </h2>
        <p className="text-foreground max-w-2xl text-xl">
          The central hub for all our design tokens, showcasing colors and
          typography variants synced from Figma.
        </p>
      </div>

      <ColorSection />
      <TypographySection />
      <SvgSection />
    </div>
  )
}
