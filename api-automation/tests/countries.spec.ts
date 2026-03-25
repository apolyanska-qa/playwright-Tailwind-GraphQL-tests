import { test, expect } from '@playwright/test';
import { GET_COUNTRY_DETAILS } from '../lib/graphqlClient';

test.describe('GraphQL API: Countries Validation', () => {
  let apiUrl: string;

  test.beforeEach(({}, testInfo) => {
    apiUrl = testInfo.config.metadata.apiURL;
  });

  // Дефинираме тестовите данни на едно място
  const testCountries = [
    { code: 'BG', expectedName: 'Bulgaria', expectedCapital: 'Sofia', expectedCurrency: 'BGN' },
    { code: 'GB', expectedName: 'United Kingdom', expectedCapital: 'London', expectedCurrency: 'GBP' },
    { code: 'DE', expectedName: 'Germany', expectedCapital: 'Berlin', expectedCurrency: 'EUR' }
  ];

  // Динамично генерираме тестове за всяка държава в масива
  for (const countryData of testCountries) {
    test(`should fetch correct data for ${countryData.expectedName}`, async ({ request }) => {
      const response = await request.post(apiUrl, {
        data: GET_COUNTRY_DETAILS(countryData.code)
      });

      const body = await response.json();
      const country = body.data.country;

      expect(response.ok()).toBeTruthy();
      expect(country.name).toBe(countryData.expectedName);
      expect(country.capital).toBe(countryData.expectedCapital);
      expect(country.currency).toBe(countryData.expectedCurrency);
    });
  }

  // Негативният тест си остава отделен, защото има различна логика (проверява за null)
  test('should return null for non-existing country code', async ({ request }) => {
    const response = await request.post(apiUrl, {
      data: GET_COUNTRY_DETAILS('XX') 
    });

    const body = await response.json();
    expect(body.data.country).toBeNull();
  });
});