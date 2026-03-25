import { test, expect } from '@playwright/test';
import { DocsPage } from '../pages/docsPage';

test.describe('Search Functionality', () => {
  let docsPage: DocsPage;

  test.beforeEach(async ({ page }) => {
    docsPage = new DocsPage(page);
    await docsPage.goto();
  });

  test('should find and navigate to Locators page', async ({ page }) => {
    await docsPage.searchAndSelect('Locators');
    await expect(page.getByRole('heading', { name: 'Locators', exact: true })).toBeVisible();
    await expect(page).toHaveURL(/.*locators/);
  });

  test('should show "No results" for invalid search terms', async ({ page }) => {
    await docsPage.searchButton.click();
    await docsPage.searchInput.fill('NonExistingTerm12345');
    
    const noResultsMessage = page.locator('.DocSearch-NoResults p').first();
    await expect(noResultsMessage).toBeVisible();
    await expect(noResultsMessage).toHaveText(/No results for/);
  });

  test('should close search modal using Escape key', async ({ page }) => {
    await docsPage.searchButton.click();
    const modal = page.locator('.DocSearch-Modal');
    
    await expect(modal).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(modal).not.toBeVisible();
  });
});