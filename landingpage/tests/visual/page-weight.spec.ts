import { expect, test } from '@playwright/test'

/**
 * The home page once shipped 16 MB of base64-encoded photos inside SVG
 * components, which lands in the HTML/RSC payload instead of in a cacheable
 * image request. Nothing in the suite noticed, because the page still looked
 * correct. These two assertions describe the shape of the payload rather than
 * its pixels, so the same mistake cannot come back silently.
 */

/** generous next to the ~0.6 MB the page actually sends; a regression of this class is measured in MB */
const DOCUMENT_BUDGET_BYTES = 1_500_000

/** small inline icons are fine; a photo never is */
const INLINE_IMAGE_BUDGET_BYTES = 8_192

test('home document stays inside its transfer budget', async ({ request }) => {
  const response = await request.get('/')
  expect(response.status()).toBe(200)

  const html = await response.body()
  expect(
    html.byteLength,
    `home document is ${Math.round(html.byteLength / 1024)} KB`
  ).toBeLessThan(DOCUMENT_BUDGET_BYTES)
})

test('home document embeds no oversized base64 images', async ({ request }) => {
  const html = await (await request.get('/')).text()

  const oversized = [...html.matchAll(/data:image\/[a-z+]+;base64,([A-Za-z0-9+/=]+)/g)]
    .map(match => match[1].length)
    .filter(length => length > INLINE_IMAGE_BUDGET_BYTES)

  expect(
    oversized,
    'inline base64 images belong in /public so the browser can cache them'
  ).toEqual([])
})
