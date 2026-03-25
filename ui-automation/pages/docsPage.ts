import { Page, Locator, expect } from '@playwright/test';

export class DocsPage {
  readonly page: Page;
  readonly searchButton: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.searchInput = page.getByPlaceholder('Search docs');
  }

  async goto() {
    await this.page.goto('/');
  }

  /**
   * Performs a search and selects the first matching result
   * @param term - The text to search for
   */
  async searchAndSelect(term: string) {
    await this.searchButton.click();
    await this.searchInput.fill(term);
    
    const firstResult = this.page.getByRole('link', { name: term, exact: true }).first();
    await expect(firstResult).toBeVisible();
    await firstResult.click();
  }
}