import React from 'react';
import { CountryData } from '@/types/country';

interface CountryCardProps {
  country: CountryData;
}

export const CountryCard: React.FC<CountryCardProps> = ({ country }) => {
  const languagesDisplay = country.languages && country.languages.length > 0
    ? country.languages.map((l) => l.name).join(', ')
    : country.language || 'N/A';

  const currenciesDisplay = country.currencies && country.currencies.length > 0
    ? country.currencies.map((c) => `${c.name} (${c.symbol || ''}) [${c.code}]`).join(', ')
    : 'N/A';

  const bordersDisplay = country.borders && country.borders.length > 0
    ? country.borders.join(', ')
    : 'None';

  const callingCodesDisplay = country.callingCodes && country.callingCodes.length > 0
    ? country.callingCodes.map((code) => (code.startsWith('+') ? code : `+${code}`)).join(', ')
    : 'N/A';

  const timezonesDisplay = country.timezones && country.timezones.length > 0
    ? country.timezones.join(', ')
    : 'N/A';

  return (
    <article className="country-card" data-testid="country-card">
      <header className="card-header">
        <div className="flag-badge">
          {country.flags?.svg ? (
            <img
              src={country.flags.svg}
              alt={`Flag of ${country.name}`}
              className="country-flag-img"
            />
          ) : (
            <span className="flag-emoji" role="img" aria-label="Flag">
              {country.flag}
            </span>
          )}
        </div>
        <div>
          <h2 className="country-name">{country.name}</h2>
          <p className="country-native-name">Native: {country.nativeName}</p>
        </div>
      </header>

      <div className="card-body">
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Alpha Codes:</span>
            <span className="info-value">{country.alpha2Code} / {country.alpha3Code}</span>
          </div>

          <div className="info-item">
            <span className="info-label">Capital:</span>
            <span className="info-value">{country.capital || 'N/A'}</span>
          </div>

          <div className="info-item">
            <span className="info-label">Region / Subregion:</span>
            <span className="info-value">{country.region} / {country.subregion}</span>
          </div>

          <div className="info-item">
            <span className="info-label">Demonym:</span>
            <span className="info-value">{country.demonym || 'N/A'}</span>
          </div>

          <div className="info-item">
            <span className="info-label">Population:</span>
            <span className="info-value">{country.population.toLocaleString()}</span>
          </div>

          <div className="info-item">
            <span className="info-label">Surface Area:</span>
            <span className="info-value">{country.area.toLocaleString()} km²</span>
          </div>

          <div className="info-item">
            <span className="info-label">Population Density:</span>
            <span className="info-value">{country.populationDensity} / km²</span>
          </div>

          <div className="info-item">
            <span className="info-label">Calling Code:</span>
            <span className="info-value">{callingCodesDisplay}</span>
          </div>

          <div className="info-item">
            <span className="info-label">Currencies:</span>
            <span className="info-value">{currenciesDisplay}</span>
          </div>

          <div className="info-item">
            <span className="info-label">Languages:</span>
            <span className="info-value">{languagesDisplay}</span>
          </div>

          <div className="info-item full-width">
            <span className="info-label">Timezones:</span>
            <span className="info-value">{timezonesDisplay}</span>
          </div>

          <div className="info-item full-width">
            <span className="info-label">Borders:</span>
            <span className="info-value">{bordersDisplay}</span>
          </div>

          <div className="info-item full-width">
            <span className="info-label">Google Maps:</span>
            <span className="info-value">
              {country.maps?.googleMaps ? (
                <a
                  href={country.maps.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="maps-link"
                >
                  Open in Google Maps ↗
                </a>
              ) : (
                'N/A'
              )}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
