'use client';

import { useState } from 'react';
import { ALL_COUNTRIES, CountryData } from '@/types/country';
import { fetchCountriesComparison, fetchExchangeRates } from '@/lib/api';
import { CountryCard } from '@/components/CountryCard';
import { CountrySearchCombobox } from '@/components/CountrySearchCombobox';

export default function HomePage() {
  const [selectedCountry1, setSelectedCountry1] = useState<string>('');
  const [selectedCountry2, setSelectedCountry2] = useState<string>('');
  const [comparisonData, setComparisonData] = useState<[CountryData, CountryData] | null>(null);
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSameCountry, setIsSameCountry] = useState<boolean>(false);

  const handleCompare = async () => {
    if (!selectedCountry1 || !selectedCountry2) {
      setErrorMessage('Please select a country from both search boxes to begin comparison.');
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);

    try {
      const [data, rates] = await Promise.all([
        fetchCountriesComparison(selectedCountry1, selectedCountry2),
        fetchExchangeRates(),
      ]);

      setComparisonData(data);
      setExchangeRates(rates);
      setIsSameCountry(selectedCountry1.toUpperCase() === selectedCountry2.toUpperCase());
    } catch (err) {
      console.error(err);
      setErrorMessage('Could not load the comparison. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedCountry1('');
    setSelectedCountry2('');
    setComparisonData(null);
    setIsSameCountry(false);
    setErrorMessage(null);
  };

  return (
    <div className="app-wrapper">
      <main className="main-content">
        {/* Hero Header */}
        <header className="hero-section">
          <div className="brand-tag">
            <span>Global Intelligence</span>
          </div>
          <h1 className="hero-title">Country Compare</h1>
          <p className="hero-subtitle">
            Search and compare any of the {ALL_COUNTRIES.length} nations across the globe. Inspect demographics, live currency rates vs USD, official languages, and geographic metrics side by side.
          </p>
        </header>

        {/* Search Console Card */}
        <section className="console-card">
          <div className="selectors-grid">
            <CountrySearchCombobox
              id="country1-search"
              label="First Country"
              value={selectedCountry1}
              onChange={(code) => {
                setSelectedCountry1(code);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="Search country or code (e.g. United Kingdom, GB)..."
              disabled={isLoading}
            />

            <div className="vs-divider" aria-hidden="true">
              <span>VS</span>
            </div>

            <CountrySearchCombobox
              id="country2-search"
              label="Second Country"
              value={selectedCountry2}
              onChange={(code) => {
                setSelectedCountry2(code);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="Search country or code (e.g. Turkey, TR)..."
              disabled={isLoading}
            />
          </div>

          <div className="buttons-group">
            <button
              type="button"
              id="compare-btn"
              data-testid="compare-btn"
              className="btn-core btn-brand"
              onClick={handleCompare}
              disabled={isLoading}
            >
              {isLoading ? (
                <span>Fetching country data & live rates...</span>
              ) : (
                <>
                  <span>Compare Countries</span>
                  <span aria-hidden="true">⚡</span>
                </>
              )}
            </button>

            <button
              type="button"
              id="reset-btn"
              data-testid="reset-btn"
              className="btn-core btn-outline"
              onClick={handleReset}
              disabled={isLoading || (!selectedCountry1 && !selectedCountry2 && !comparisonData)}
            >
              Reset
            </button>
          </div>
        </section>

        {/* Validation / Error Message */}
        {errorMessage && (
          <div className="notice-box" style={{ backgroundColor: '#fef2f2', borderColor: '#fecaca', color: '#991b1b' }}>
            <span className="notice-emoji">⚠️</span>
            <div className="notice-text">
              <strong>Notice:</strong> {errorMessage}
            </div>
          </div>
        )}

        {/* Same-Country Humorous Callout */}
        {isSameCountry && comparisonData && (
          <div className="notice-box" data-testid="same-country-notice">
            <span className="notice-emoji">🕵️‍♂️</span>
            <div className="notice-text">
              <strong>Plot twist:</strong> Corporate needs you to find the difference between this country and this country... They&apos;re the exact same nation!
            </div>
          </div>
        )}

        {/* Loading State Shimmer */}
        {isLoading && (
          <section className="comparison-container" data-testid="loading-state">
            <div className="skeleton-card">
              <div className="skeleton-bar" style={{ width: '40%', height: '36px' }}></div>
              <div className="skeleton-bar" style={{ width: '60%', height: '24px' }}></div>
              <div className="skeleton-bar" style={{ width: '100%', height: '80px', marginTop: '1rem' }}></div>
              <div className="skeleton-bar" style={{ width: '100%', height: '180px', marginTop: '1rem' }}></div>
            </div>
            <div className="skeleton-card">
              <div className="skeleton-bar" style={{ width: '40%', height: '36px' }}></div>
              <div className="skeleton-bar" style={{ width: '60%', height: '24px' }}></div>
              <div className="skeleton-bar" style={{ width: '100%', height: '80px', marginTop: '1rem' }}></div>
              <div className="skeleton-bar" style={{ width: '100%', height: '180px', marginTop: '1rem' }}></div>
            </div>
          </section>
        )}

        {/* Comparison Result Cards */}
        {!isLoading && comparisonData && (
          <section className="comparison-container" data-testid="comparison-results">
            <CountryCard
              country={comparisonData[0]}
              cardVariant="left"
              exchangeRates={exchangeRates}
            />
            <CountryCard
              country={comparisonData[1]}
              cardVariant="right"
              exchangeRates={exchangeRates}
            />
          </section>
        )}

        {/* Initial Empty State */}
        {!isLoading && !comparisonData && !errorMessage && (
          <div className="welcome-placeholder">
            <div className="placeholder-icon">🌍</div>
            <h3 className="placeholder-title">Ready for Side-by-Side Comparison</h3>
            <p className="placeholder-desc">
              Search and select any two countries from the {ALL_COUNTRIES.length} available nations above, then click <strong>Compare Countries</strong> to inspect their data and live USD rates.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
