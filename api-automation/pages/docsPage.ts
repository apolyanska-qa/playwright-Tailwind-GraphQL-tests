import { Page, Locator, expect } from '@playwright/test';

export class DocsPage {
  readonly page: Page;
  readonly searchButton: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    // Използваме стабилни Role-based локатори
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.searchInput = page.getByPlaceholder('Search docs');
  }

  async open() {
    await this.page.goto('https://playwright.dev/');
  }

  async searchFor(term: string) {
    await this.searchButton.click();
    await this.searchInput.fill(term);
    await this.page.keyboard.press('Enter');
  }
}