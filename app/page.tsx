'use client';

import { useState } from 'react';
import { AVAILABLE_COUNTRIES, CountryData } from '@/types/country';
import { fetchCountriesComparison } from '@/lib/api';
import { CountryCard } from '@/components/CountryCard';

export default function HomePage() {
  const [selectedCountry1, setSelectedCountry1] = useState<string>('');
  const [selectedCountry2, setSelectedCountry2] = useState<string>('');
  const [comparisonData, setComparisonData] = useState<[CountryData, CountryData] | null>(null);
  const [isSameCountry, setIsSameCountry] = useState<boolean>(false);

  const handleCompare = async () => {
    if (!selectedCountry1 || !selectedCountry2) {
      return;
    }

    try {
      const data = await fetchCountriesComparison(selectedCountry1, selectedCountry2);
      setComparisonData(data);
      setIsSameCountry(selectedCountry1 === selectedCountry2);
    } catch (err) {
      console.error(err);
    }
  };

  const handleReset = () => {
    setSelectedCountry1('');
    setSelectedCountry2('');
    setComparisonData(null);
    setIsSameCountry(false);
  };

  return (
    <main className="container">
      <header className="app-header">
        <h1>Country Comparison</h1>
        <p>Select two countries to compare them side by side</p>
      </header>

      <section className="controls-panel">
        <div className="selectors-row">
          <div className="selector-group">
            <label htmlFor="country1-select">First Country</label>
            <select
              id="country1-select"
              data-testid="country-select-1"
              className="dropdown-select"
              value={selectedCountry1}
              onChange={(e) => setSelectedCountry1(e.target.value)}
            >
              <option value="">-- Select Country --</option>
              {AVAILABLE_COUNTRIES.map((country) => (
                <option key={`c1-${country.code}`} value={country.code}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>

          <div className="selector-group">
            <label htmlFor="country2-select">Second Country</label>
            <select
              id="country2-select"
              data-testid="country-select-2"
              className="dropdown-select"
              value={selectedCountry2}
              onChange={(e) => setSelectedCountry2(e.target.value)}
            >
              <option value="">-- Select Country --</option>
              {AVAILABLE_COUNTRIES.map((country) => (
                <option key={`c2-${country.code}`} value={country.code}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="actions-row">
          <button
            type="button"
            id="compare-btn"
            data-testid="compare-btn"
            className="btn btn-primary"
            onClick={handleCompare}
          >
            Compare
          </button>
          <button
            type="button"
            id="reset-btn"
            data-testid="reset-btn"
            className="btn btn-secondary"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </section>

      {isSameCountry && comparisonData && (
        <div className="funny-notice" data-testid="same-country-notice">
          <span className="notice-icon">🕵️‍♂️</span>
          <div className="notice-content">
            <strong>Plot twist:</strong> Corporate needs you to find the difference between this country and this country... They&apos;re the exact same country!
          </div>
        </div>
      )}

      {comparisonData && (
        <section className="comparison-grid" data-testid="comparison-results">
          <CountryCard country={comparisonData[0]} />
          <CountryCard country={comparisonData[1]} />
        </section>
      )}
    </main>
  );
}
