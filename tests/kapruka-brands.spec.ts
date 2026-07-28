import { test } from '@playwright/test';

test('scrape kapruka brand names', async ({ page }) => {
  await page.goto('https://www.kapruka.com/online_brands.jsp', { waitUntil: 'networkidle' });

  // allow any JS-rendered content to settle
  await page.waitForTimeout(1000);

  const brands: string[] = await page.evaluate(() => {
    const set = new Set<string>();

    // 1) image alt attributes (many brand logos use alt text)
    document.querySelectorAll('img').forEach(img => {
      const a = img.getAttribute('alt')?.trim();
      if (a) set.add(a);
    });

    // 2) anchor/link visible text
    document.querySelectorAll('a').forEach(a => {
      const t = a.textContent?.trim();
      if (t && t.length > 0 && t.length < 80) set.add(t);
    });

    // 3) any element with class name containing "brand"
    document.querySelectorAll('[class*="brand"]') .forEach(el => {
      const t = el.textContent?.trim();
      if (t && t.length > 0 && t.length < 80) set.add(t);
    });

    // filter out obvious non-brand entries (navigation, empty, long blocks)
    return Array.from(set).map(s => s.replace(/\s+/g, ' ').trim()).filter(s => s.length > 0 && s.length < 80);
  });

  console.log('Found', brands.length, 'candidate brand names:');
  for (const b of brands) console.log(b);
  // single-line output of all brand names for easy copy/paste
  console.log('All brands:', brands.join(', '));
});
