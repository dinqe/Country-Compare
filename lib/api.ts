import { CountryData } from '@/types/country';

let cachedRates: Record<string, number> | null = null;
let lastFetchTime = 0;
const CACHE_DURATION = 1000 * 60 * 30; // 30 minutes cache

export async function fetchExchangeRates(): Promise<Record<string, number>> {
  const now = Date.now();
  if (cachedRates && (now - lastFetchTime) < CACHE_DURATION) {
    return cachedRates;
  }

  try {
    const response = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!response.ok) {
      throw new Error('Failed to fetch exchange rates');
    }
    const data = await response.json();
    if (data && data.rates) {
      cachedRates = data.rates;
      lastFetchTime = now;
      return data.rates;
    }
  } catch (err) {
    console.error('Exchange rate fetch error:', err);
  }

  return cachedRates || {};
}

export async function fetchCountryData(code: string): Promise<CountryData> {
  const response = await fetch(`https://countries.dev/alpha/${encodeURIComponent(code)}?full=true`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch country data for code: ${code}`);
  }

  const data: CountryData = await response.json();
  return data;
}

export async function fetchCountriesComparison(
  code1: string,
  code2: string
): Promise<[CountryData, CountryData]> {
  return Promise.all([
    fetchCountryData(code1),
    fetchCountryData(code2),
  ]);
}
