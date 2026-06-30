import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.goto('http://localhost:3002');
await page.waitForLoadState('networkidle');

// Navigate to a sale detail (click first sale row)
const firstRow = page.locator('table tbody tr, [data-testid="sale-row"], .cursor-pointer').first();
await firstRow.click().catch(() => {});

await page.waitForTimeout(500);
await page.screenshot({ path: 'screenshot-1-page.png', fullPage: false });

// Click on the "Détail" tab
const detailTab = page.locator('button:has-text("Détail")');
if (await detailTab.count() > 0) {
  await detailTab.click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'screenshot-2-detail-tab.png', fullPage: true });
}

// Try clicking the "..." button in a group header
const moreButtons = page.locator('button:has([data-slot="button"])').filter({ hasText: '' });
const dots = page.locator('[data-slot="button"]').filter({ has: page.locator('svg') });
await page.screenshot({ path: 'screenshot-3-before-dropdown.png', fullPage: true });

// Find and click the MoreHorizontal button (... button)
const dotsBtn = page.locator('button.h-7.w-7').first();
if (await dotsBtn.count() > 0) {
  console.log('Found dots button, clicking...');
  await dotsBtn.click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'screenshot-4-after-dropdown-click.png', fullPage: true });
} else {
  console.log('No dots button found');
}

await browser.close();
console.log('Done');
