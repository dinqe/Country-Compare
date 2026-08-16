export interface Currency {
  code?: string;
  name?: string;
  symbol?: string;
}

export interface Language {
  name?: string;
  iso639_1?: string;
  iso639_2?: string;
  nativeName?: string;
}

export interface CountryData {
  name?: string;
  nativeName?: string;
  alpha2Code?: string;
  alpha3Code?: string;
  callingCodes?: string[];
  capital?: string;
  region?: string;
  subregion?: string;
  population?: number;
  demonym?: string;
  area?: number;
  timezones?: string[];
  borders?: string[];
  currencies?: Currency[];
  languages?: Language[];
  language?: string;
  flag?: string;
  flags?: {
    png?: string;
    svg?: string;
  };
  maps?: {
    googleMaps?: string;
    openStreetMaps?: string;
  };
  populationDensity?: number;
}

export { type CountryOption, ALL_COUNTRIES } from '@/data/countries';
