import { test, expect } from '@playwright/test';
import { AmazonSearchPage } from '../pages/AmazonSearchPage';

test.describe('Amazon.in product search scenarios', () => {
  test('TC01 - valid keyword returns relevant results', async ({ page }) => {
    const amazonSearchPage = new AmazonSearchPage(page);
    await amazonSearchPage.search('wireless mouse');
    await expect(page).toHaveURL(/\/s\?k=/i);
    await amazonSearchPage.verifyResultsVisible();
  });

  test('TC02 - mixed-case keyword returns results', async ({ page }) => {
    const amazonSearchPage = new AmazonSearchPage(page);
    await amazonSearchPage.search('WIRELESS MOUSE');
    await expect(page).toHaveURL(/\/s\?k=/i);
    await amazonSearchPage.verifyResultsVisible();
  });

  test('TC03 - different product category search returns results', async ({ page }) => {
    const amazonSearchPage = new AmazonSearchPage(page);
    await amazonSearchPage.search('laptop');
    await expect(page).toHaveURL(/\/s\?k=laptop/i);
    await amazonSearchPage.verifyResultsVisible();
  });

  test('TC04 - user can open a product from search results', async ({ page }) => {
    const amazonSearchPage = new AmazonSearchPage(page);
    await amazonSearchPage.search('wireless mouse');
    await amazonSearchPage.openFirstProduct();
    await amazonSearchPage.verifyProductPageOpened();
  });

  test('TC05 - invalid search shows no matching products', async ({ page }) => {
    const amazonSearchPage = new AmazonSearchPage(page);
    await amazonSearchPage.search('zzzznonexistentproductabc123');
    await expect(page).toHaveURL(/\/s\?k=/i);

    const resultCount = await page.locator('[data-component-type="s-search-result"]').count();
    const noResultsText = page.locator('text=/no results|try checking your spelling/i');
    const hasNoResultsText = await noResultsText.count();

    expect(resultCount === 0 || hasNoResultsText > 0).toBeTruthy();
  });
});
