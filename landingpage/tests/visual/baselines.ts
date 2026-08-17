/**
 * Sections instrumented with `data-visual-section` in the app, and what the
 * visual suite is allowed to assert about each of them.
 *
 * `enabled.geometry` gates the runtime-evidence test: a section that needs
 * data the CI environment does not have (Strapi) cannot be asserted on, but we
 * still keep it listed so the gap is visible rather than silently missing.
 */
export type VisualScope = 'page' | 'section'

export interface VisualBaseline {
  /** test name and evidence-attachment prefix */
  name: string
  /** `section` baselines must resolve to a `data-visual-section` element */
  scope: VisualScope
  enabled: {
    geometry: boolean
  }
  /** why a baseline is disabled — kept next to the flag on purpose */
  note?: string
}

export const visualBaselines: VisualBaseline[] = [
  { name: 'header', scope: 'section', enabled: { geometry: true } },
  { name: 'why-us', scope: 'section', enabled: { geometry: true } },
  { name: 'our-team', scope: 'section', enabled: { geometry: true } },
  {
    name: 'blog',
    scope: 'section',
    enabled: { geometry: false },
    note: 'BlogHighlight renders nothing without a reachable Strapi instance',
  },
  { name: 'footer', scope: 'section', enabled: { geometry: true } },
]

export const sectionSelector = (name: string) => `[data-visual-section="${name}"]`
