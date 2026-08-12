import { expect, test } from '@playwright/test'
import { visualBaselines } from './baselines'
import {
  captureRuntimeEvidence,
  prepareVisualPage,
  stabilizeVisualPage,
} from './helpers'

for (const baseline of visualBaselines.filter(item => item.enabled.geometry)) {
  test(`${baseline.name} captures implementation evidence`, async ({
    page,
  }, testInfo) => {
    await prepareVisualPage(page)
    await page.goto('/')
    await stabilizeVisualPage(page)

    const evidence = await captureRuntimeEvidence(page, testInfo, baseline)
    expect(
      evidence.page.horizontalOverflow,
      'Unexpected page horizontal overflow'
    ).toBe(0)
    if (baseline.scope === 'section')
      expect(
        evidence.section,
        `Missing semantic section: ${baseline.name}`
      ).not.toBeNull()
  })
}

test('not-found page renders without horizontal overflow', async ({ page }) => {
  await prepareVisualPage(page)
  const response = await page.goto('/this-page-does-not-exist')
  await stabilizeVisualPage(page)

  expect(response?.status()).toBe(404)
  await expect(page.locator('[data-visual-section="not-found"]')).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Page not found' })
  ).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'Back to home' })
  ).toHaveAttribute('href', '/')
  await expect(page.locator('[data-visual-section="header"]')).toBeHidden()
  await expect(page.locator('[data-visual-section="footer"]')).toBeHidden()
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      )
    )
    .toBe(0)
})
