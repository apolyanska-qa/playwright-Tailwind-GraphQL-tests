/**
 * GraphQL Query to fetch country details by its code
 * @param code - Two-letter country code (e.g., 'BG', 'US')
 */
export const GET_COUNTRY_DETAILS = (code: string) => {
  return {
    query: `
      query GetCountry($code: ID!) {
        country(code: $code) {
          name
          capital
          currency
          languages {
            name
          }
        }
      }
    `,
    variables: { code }
  };
};