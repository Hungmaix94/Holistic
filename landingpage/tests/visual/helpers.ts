import { Page, TestInfo } from '@playwright/test';

export async function prepareVisualPage(page: Page) {
  // Empty stub
}

export async function stabilizeVisualPage(page: Page) {
  await page.waitForLoadState('networkidle');
}

export async function captureRuntimeEvidence(page: Page, testInfo: TestInfo, baseline: any) {
  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  
  let section = null;
  if (baseline.scope === 'section') {
    const count = await page.locator(`[data-visual-section="${baseline.name}"]`).count();
    if (count > 0) {
      section = true;
    }
  }

  return {
    page: { horizontalOverflow },
    section,
  };
}
