import type { Page, TestInfo } from '@playwright/test'
import { sectionSelector, type VisualBaseline } from './baselines'

export interface RuntimeEvidence {
  page: {
    horizontalOverflow: number
    scrollWidth: number
    innerWidth: number
    scrollHeight: number
  }
  section: {
    x: number
    y: number
    width: number
    height: number
  } | null
}

const FREEZE_MOTION = `
  *, *::before, *::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0s !important;
    transition-delay: 0s !important;
  }
  html { scroll-behavior: auto !important; }
`

/** Call before `page.goto` — motion is frozen from the first paint. */
export async function prepareVisualPage(page: Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(style => {
    const apply = () => {
      const el = document.createElement('style')
      el.textContent = style
      document.head.append(el)
    }
    if (document.head) apply()
    else document.addEventListener('DOMContentLoaded', apply, { once: true })
  }, FREEZE_MOTION)
}

/**
 * Scroll-triggered reveals leave sections at opacity 0 / translated until they
 * enter the viewport, so geometry read straight after `goto` is not the
 * geometry a user sees. Walk the page once, then return to the top.
 */
export async function stabilizeVisualPage(page: Page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8)
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise(resolve => requestAnimationFrame(() => resolve(null)))
    }
    window.scrollTo(0, 0)
    await document.fonts.ready
  })
  await page.waitForLoadState('networkidle')
}

export async function captureRuntimeEvidence(
  page: Page,
  testInfo: TestInfo,
  baseline: VisualBaseline
): Promise<RuntimeEvidence> {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    scrollHeight: document.documentElement.scrollHeight,
  }))

  let section: RuntimeEvidence['section'] = null
  if (baseline.scope === 'section') {
    const locator = page.locator(sectionSelector(baseline.name)).first()
    if ((await locator.count()) > 0) section = await locator.boundingBox()
  }

  const evidence: RuntimeEvidence = {
    page: {
      ...metrics,
      horizontalOverflow: Math.max(0, metrics.scrollWidth - metrics.innerWidth),
    },
    section,
  }

  await testInfo.attach(`${baseline.name}-evidence.json`, {
    body: JSON.stringify(evidence, null, 2),
    contentType: 'application/json',
  })
  return evidence
}
