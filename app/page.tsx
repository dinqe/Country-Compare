'use client';

import { useState } from 'react';
import { AVAILABLE_COUNTRIES, CountryData } from '@/types/country';
import { fetchCountriesComparison } from '@/lib/api';
import { CountryCard } from '@/components/CountryCard';

export default function HomePage() {
  const [selectedCountry1, setSelectedCountry1] = useState<string>('');
  const [selectedCountry2, setSelectedCountry2] = useState<string>('');
  const [comparisonData, setComparisonData] = useState<[CountryData, CountryData] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSameCountry, setIsSameCountry] = useState<boolean>(false);

  const handleCompare = async () => {
    if (!selectedCountry1 || !selectedCountry2) {
      setErrorMessage('Please select a country from both dropdown boxes to begin comparison.');
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);

    try {
      const data = await fetchCountriesComparison(selectedCountry1, selectedCountry2);
      setComparisonData(data);
      setIsSameCountry(selectedCountry1 === selectedCountry2);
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
            Select two nations to compare demographic data, currencies, official languages, and geographical metrics side by side.
          </p>
        </header>

        {/* Console Card */}
        <section className="console-card">
          <div className="selectors-grid">
            <div className="selector-field">
              <label className="field-label" htmlFor="country1-select">
                <span>First Country</span>
                {selectedCountry1 && (
                  <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                    {AVAILABLE_COUNTRIES.find((c) => c.code === selectedCountry1)?.name}
                  </span>
                )}
              </label>
              <div className="select-wrapper">
                <select
                  id="country1-select"
                  data-testid="country-select-1"
                  className="select-custom"
                  value={selectedCountry1}
                  onChange={(e) => {
                    setSelectedCountry1(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                >
                  <option value="">Select country...</option>
                  {AVAILABLE_COUNTRIES.map((country) => (
                    <option key={`c1-${country.code}`} value={country.code}>
                      {country.name}
                    </option>
                  ))}
                </select>
                <div className="select-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            <div className="vs-divider" aria-hidden="true">
              <span>VS</span>
            </div>

            <div className="selector-field">
              <label className="field-label" htmlFor="country2-select">
                <span>Second Country</span>
                {selectedCountry2 && (
                  <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                    {AVAILABLE_COUNTRIES.find((c) => c.code === selectedCountry2)?.name}
                  </span>
                )}
              </label>
              <div className="select-wrapper">
                <select
                  id="country2-select"
                  data-testid="country-select-2"
                  className="select-custom"
                  value={selectedCountry2}
                  onChange={(e) => {
                    setSelectedCountry2(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                >
                  <option value="">Select country...</option>
                  {AVAILABLE_COUNTRIES.map((country) => (
                    <option key={`c2-${country.code}`} value={country.code}>
                      {country.name}
                    </option>
                  ))}
                </select>
                <div className="select-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>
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
                <span>Fetching data...</span>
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
            <CountryCard country={comparisonData[0]} />
            <CountryCard country={comparisonData[1]} />
          </section>
        )}

        {/* Initial Empty State */}
        {!isLoading && !comparisonData && !errorMessage && (
          <div className="welcome-placeholder">
            <div className="placeholder-icon">🌍</div>
            <h3 className="placeholder-title">Ready for Side-by-Side Comparison</h3>
            <p className="placeholder-desc">
              Choose two countries from the control panel above and click <strong>Compare Countries</strong> to inspect their official data.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
