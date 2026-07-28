import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AmazonSearchPage extends BasePage {
  readonly searchBox: Locator;
  readonly firstResultLink: Locator;
  readonly productTitle: Locator;
  readonly resultsContainer: Locator;

  constructor(page: Page) {
    super(page);
    this.searchBox = page.locator('#twotabsearchtextbox').first();
    this.firstResultLink = page.locator('[data-component-type="s-search-result"] h2 a').first();
    this.productTitle = page.locator('#productTitle, h1').first();
    this.resultsContainer = page.locator('[data-component-type="s-search-result"]').first();
  }

  async isLoaded(): Promise<void> {
    await expect(this.searchBox).toBeVisible({ timeout: 20000 });
  }

  async acceptCookies(): Promise<void> {
    const acceptBtn = this.page
      .locator('button:has-text("Accept All"), input[name="accept"], span:has-text("Accept All")')
      .first();

    if (await acceptBtn.count()) {
      try {
        await acceptBtn.click({ timeout: 3000 });
      } catch {
        // Ignore if the cookie banner is not present
      }
    }
  }

  async search(keyword: string): Promise<void> {
    await this.navigate('https://www.amazon.in');
    await this.acceptCookies();
    await this.isLoaded();
    await this.fill(this.searchBox, keyword);
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  async openFirstProduct(): Promise<void> {
    await expect(this.firstResultLink).toBeVisible({ timeout: 20000 });
    await this.click(this.firstResultLink);
  }

  async verifyResultsVisible(): Promise<void> {
    await expect(this.resultsContainer).toBeVisible({ timeout: 20000 });
  }

  async verifyProductPageOpened(): Promise<void> {
    await expect(this.productTitle).toBeVisible({ timeout: 20000 });
  }
}
