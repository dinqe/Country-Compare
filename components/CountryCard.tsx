import React from 'react';
import { CountryData } from '@/types/country';

interface CountryCardProps {
  country: CountryData;
}

export const CountryCard: React.FC<CountryCardProps> = ({ country }) => {
  const languagesList = country.languages && country.languages.length > 0
    ? country.languages.map((l) => l.name)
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

  return (
    <article className="country-panel" data-testid="country-card">
      <header className="country-hero">
        <div className="country-hero-top">
          <div className="flag-frame">
            {country.flags?.svg ? (
              <img
                src={country.flags.svg}
                alt={`Official Flag of ${country.name}`}
                className="flag-media"
              />
            ) : (
              <span className="flag-glyph" role="img" aria-label="Flag">
                {country.flag}
              </span>
            )}
          </div>
          <span className="code-pill">
            {country.alpha2Code} • {country.alpha3Code}
          </span>
        </div>

        <h2 className="country-title">{country.name}</h2>
        <p className="country-native">{country.nativeName}</p>
      </header>

      <div className="card-content-stack">
        {/* Key Metrics Row */}
        <div className="metrics-row">
          <div className="metric-tile">
            <span className="metric-label">Population</span>
            <span className="metric-value">{country.population.toLocaleString()}</span>
          </div>

          <div className="metric-tile">
            <span className="metric-label">Area</span>
            <span className="metric-value">{country.area.toLocaleString()} km²</span>
          </div>

          <div className="metric-tile">
            <span className="metric-label">Density</span>
            <span className="metric-value">{country.populationDensity}/km²</span>
          </div>
        </div>

        {/* Administration Section */}
        <div className="section-group">
          <h3 className="section-title">Administration & Geography</h3>
          <div className="data-pair-grid">
            <div className="data-pair">
              <span className="data-label">Capital City</span>
              <span className="data-text">{country.capital || 'N/A'}</span>
            </div>

            <div className="data-pair">
              <span className="data-label">Demonym</span>
              <span className="data-text">{country.demonym || 'N/A'}</span>
            </div>

            <div className="data-pair">
              <span className="data-label">Region</span>
              <span className="data-text">{country.region}</span>
            </div>

            <div className="data-pair">
              <span className="data-label">Subregion</span>
              <span className="data-text">{country.subregion}</span>
            </div>
          </div>
        </div>

        {/* Travel & Commerce Section */}
        <div className="section-group">
          <h3 className="section-title">Travel & Details</h3>
          <div className="data-pair-grid">
            <div className="data-pair">
              <span className="data-label">Calling Code</span>
              <span className="data-text">{callingCodesDisplay}</span>
            </div>

            <div className="data-pair">
              <span className="data-label">Timezones</span>
              <span className="data-text">{timezonesDisplay}</span>
            </div>
          </div>

          <div className="data-pair" style={{ marginTop: '0.25rem' }}>
            <span className="data-label">Currencies</span>
            <div className="tag-collection" style={{ marginTop: '0.35rem' }}>
              {country.currencies && country.currencies.length > 0 ? (
                country.currencies.map((curr) => (
                  <span key={curr.code} className="chip-tag">
                    <strong>{curr.code}</strong> — {curr.name} ({curr.symbol || ''})
                  </span>
                ))
              ) : (
                <span className="data-text">N/A</span>
              )}
            </div>
          </div>

          <div className="data-pair" style={{ marginTop: '0.25rem' }}>
            <span className="data-label">Official Languages</span>
            <div className="tag-collection" style={{ marginTop: '0.35rem' }}>
              {languagesList.map((lang, idx) => (
                <span key={idx} className="chip-tag">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          <div className="data-pair" style={{ marginTop: '0.25rem' }}>
            <span className="data-label">Land Borders</span>
            <div className="tag-collection" style={{ marginTop: '0.35rem' }}>
              {bordersList.map((border, idx) => (
                <span key={idx} className="chip-tag">
                  {border}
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
            <span>Explore on Google Maps</span>
            <span className="map-arrow">→</span>
          </a>
        ) : (
          <span className="data-text" style={{ fontSize: '0.85rem' }}>Map unavailable</span>
        )}
      </footer>
    </article>
  );
};
