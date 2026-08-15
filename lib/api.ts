import { CountryData } from '@/types/country';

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
