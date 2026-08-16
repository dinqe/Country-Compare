import React from 'react';
import { CountryData } from '@/types/country';

interface CountryCardProps {
  country: CountryData;
  cardVariant?: 'left' | 'right';
  exchangeRates?: Record<string, number>;
}

const getRegionClass = (region?: string): string => {
  if (!region) return 'region-default';
  switch (region.toLowerCase()) {
    case 'europe':
      return 'region-europe';
    case 'americas':
      return 'region-americas';
    case 'asia':
      return 'region-asia';
    case 'africa':
      return 'region-africa';
    case 'oceania':
      return 'region-oceania';
    default:
      return 'region-default';
  }
};

export const CountryCard: React.FC<CountryCardProps> = ({
  country,
  cardVariant = 'left',
  exchangeRates = {},
}) => {
  const languagesList = country.languages && country.languages.length > 0
    ? country.languages.map((l) => l.name || 'Unknown').filter(Boolean)
    : country.language ? [country.language] : ['N/A'];

  const bordersList = country.borders && country.borders.length > 0
    ? country.borders
    : ['None'];

  const callingCodesDisplay = country.callingCodes && country.callingCodes.length > 0
    ? country.callingCodes.map((code) => (code.startsWith('+') ? code : `+${code}`)).join(', ')
    : 'N/A';

  const timezonesDisplay = country.timezones && country.timezones.length > 0
    ? country.timezones.join(', ')
    : 'N/A';

  const regionClass = getRegionClass(country.region);

  return (
    <article className={`country-panel panel-${cardVariant}`} data-testid="country-card">
      <header className="country-hero">
        <div className="country-hero-top">
          <div className="flag-frame">
            {country.flags?.svg ? (
              <img
                src={country.flags.svg}
                alt={`Official Flag of ${country.name || 'Country'}`}
                className="flag-media"
              />
            ) : (
              <span className="flag-glyph" role="img" aria-label="Flag">
                {country.flag || '🏳️'}
              </span>
            )}
          </div>
          <div className="hero-pills">
            <span className={`region-badge ${regionClass}`}>
              {country.region || 'Unknown Region'}
            </span>
            <span className="code-pill">
              {country.alpha2Code || '??'} • {country.alpha3Code || '???'}
            </span>
          </div>
        </div>

        <h2 className="country-title">{country.name || 'Unknown Country'}</h2>
        <p className="country-native">{country.nativeName || 'N/A'}</p>
      </header>

      <div className="card-content-stack">
        {/* Key Metrics Row with Color Accents & Null Safety */}
        <div className="metrics-row">
          <div className="metric-tile metric-pop">
            <div className="metric-header">
              <span className="metric-icon">👥</span>
              <span className="metric-label">Population</span>
            </div>
            <span className="metric-value">
              {country.population != null ? country.population.toLocaleString() : 'N/A'}
            </span>
          </div>

          <div className="metric-tile metric-area">
            <div className="metric-header">
              <span className="metric-icon">🗺️</span>
              <span className="metric-label">Area</span>
            </div>
            <span className="metric-value">
              {country.area != null ? (
                <>
                  {country.area.toLocaleString()} <small>km²</small>
                </>
              ) : (
                'N/A'
              )}
            </span>
          </div>

          <div className="metric-tile metric-density">
            <div className="metric-header">
              <span className="metric-icon">🏙️</span>
              <span className="metric-label">Density</span>
            </div>
            <span className="metric-value">
              {country.populationDensity != null ? (
                <>
                  {country.populationDensity} <small>/km²</small>
                </>
              ) : (
                'N/A'
              )}
            </span>
          </div>
        </div>

        {/* Administration Section */}
        <div className="section-group">
          <h3 className="section-title">
            <span className="title-bullet bullet-navy"></span>
            Administration & Geography
          </h3>
          <div className="data-pair-grid">
            <div className="data-pair">
              <span className="data-label">Capital City</span>
              <span className="data-text highlight-text">{country.capital || 'N/A'}</span>
            </div>

            <div className="data-pair">
              <span className="data-label">Demonym</span>
              <span className="data-text">{country.demonym || 'N/A'}</span>
            </div>

            <div className="data-pair">
              <span className="data-label">Subregion</span>
              <span className="data-text">{country.subregion || 'N/A'}</span>
            </div>

            <div className="data-pair">
              <span className="data-label">Calling Code</span>
              <span className="data-text">
                <span className="chip-calling">{callingCodesDisplay}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Travel & Details Section */}
        <div className="section-group">
          <h3 className="section-title">
            <span className="title-bullet bullet-amber"></span>
            Travel & Practical Info
          </h3>

          <div className="data-pair">
            <span className="data-label">Currencies & Live USD Rates</span>
            <div className="tag-collection">
              {country.currencies && country.currencies.length > 0 ? (
                country.currencies.map((curr, idx) => {
                  const codeUpper = curr.code?.toUpperCase() || '';
                  const rate = exchangeRates[codeUpper];
                  let rateText = '';

                  if (codeUpper === 'USD') {
                    rateText = 'Base: $1.00 USD';
                  } else if (rate != null) {
                    if (rate >= 1) {
                      rateText = `1 USD ≈ ${rate.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${codeUpper}`;
                    } else {
                      const inverted = 1 / rate;
                      rateText = `1 ${codeUpper} ≈ $${inverted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;
                    }
                  }

                  return (
                    <div key={curr.code || idx} className="chip-currency-group">
                      <span className="chip-currency">
                        <span className="curr-sym">{curr.symbol || '$'}</span>
                        <strong>{curr.code || 'N/A'}</strong> — {curr.name || 'N/A'}
                      </span>
                      {rateText && (
                        <span className="currency-rate-pill" title="Live USD Exchange Rate">
                          💱 {rateText}
                        </span>
                      )}
                    </div>
                  );
                })
              ) : (
                <span className="data-text">N/A</span>
              )}
            </div>
          </div>

          <div className="data-pair">
            <span className="data-label">Official Languages</span>
            <div className="tag-collection">
              {languagesList.map((lang, idx) => (
                <span key={idx} className="chip-language">
                  💬 {lang}
                </span>
              ))}
            </div>
          </div>

          <div className="data-pair">
            <span className="data-label">Land Borders</span>
            <div className="tag-collection">
              {bordersList.map((border, idx) => (
                <span key={idx} className="chip-border">
                  {border === 'None' ? '🏝️ Island / No land borders' : border}
                </span>
              ))}
            </div>
          </div>

          <div className="data-pair">
            <span className="data-label">Timezones</span>
            <div className="tag-collection">
              {timezonesDisplay.split(', ').map((tz, idx) => (
                <span key={idx} className="chip-timezone">
                  🕒 {tz}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Google Maps CTA */}
      <footer className="map-action-wrap">
        {country.maps?.googleMaps ? (
          <a
            href={country.maps.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="map-cta-link"
          >
            <span className="map-cta-content">
              <span className="map-pin-icon">📍</span>
              <span>Explore {country.name || 'Country'} on Google Maps</span>
            </span>
            <span className="map-arrow">→</span>
          </a>
        ) : (
          <span className="data-text" style={{ fontSize: '0.85rem' }}>Map unavailable</span>
        )}
      </footer>
    </article>
  );
};
