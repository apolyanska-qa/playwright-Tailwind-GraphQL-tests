# Playwright UI Test Suite

This project demonstrates automated UI testing for the Playwright documentation website using **TypeScript** and **Page Object Model (POM)**.

## Features
- **POM Architecture**: Decouples test logic from UI locators.
- **Robust Locators**: Uses Playwright's `getByRole` and `getByPlaceholder` for stability.
- **Negative Testing**: Includes scenarios for "No results found" and UI interactions (Escape key).
- **Reporting**: Generates HTML reports with screenshots and traces on failure.

## Getting Started
1. Install dependencies:
   ```bash
   npm install

2. Run tests:
   ```bash
   npx playwright test

3. View report:
   ```bash
   npx playwright show-report