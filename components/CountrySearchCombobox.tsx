'use client';

import React, { useState, useRef, useEffect, useMemo, useId } from 'react';
import { CountryOption, ALL_COUNTRIES } from '@/types/country';

interface CountrySearchComboboxProps {
  id: string;
  label: string;
  value: string; // country code e.g. "GB"
  onChange: (code: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const CountrySearchCombobox: React.FC<CountrySearchComboboxProps> = ({
  id,
  label,
  value,
  onChange,
  placeholder = 'Search country or code (e.g. Japan, JP)...',
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const comboboxId = useId();

  // Find currently selected country
  const selectedCountry = useMemo(() => {
    return ALL_COUNTRIES.find((c) => c.code.toLowerCase() === value.toLowerCase()) || null;
  }, [value]);

  // Efficient filtered countries calculation
  const filteredCountries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return ALL_COUNTRIES;
    }

    return ALL_COUNTRIES.filter((country) => {
      const nameMatch = country.name.toLowerCase().includes(query);
      const codeMatch = country.code.toLowerCase() === query || country.code.toLowerCase().startsWith(query);
      const regionMatch = country.region.toLowerCase().includes(query);
      return nameMatch || codeMatch || regionMatch;
    });
  }, [searchQuery]);

  // Reset highlight index when query changes
  useEffect(() => {
    setHighlightedIndex(0);
  }, [searchQuery]);

  // Scroll active item into view
  useEffect(() => {
    if (isOpen && listRef.current) {
      const activeEl = listRef.current.children[highlightedIndex] as HTMLElement;
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [highlightedIndex, isOpen]);

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        // If user was searching but didn't select, reset query
        if (selectedCountry) {
          setSearchQuery('');
        }
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [selectedCountry]);

  const handleSelect = (country: CountryOption) => {
    onChange(country.code);
    setSearchQuery('');
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
    setSearchQuery('');
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter') {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < filteredCountries.length - 1 ? prev + 1 : prev
        );
        break;

      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0));
        break;

      case 'Enter':
        e.preventDefault();
        if (filteredCountries[highlightedIndex]) {
          handleSelect(filteredCountries[highlightedIndex]);
        }
        break;

      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        setSearchQuery('');
        break;

      case 'Tab':
        setIsOpen(false);
        break;
    }
  };

  return (
    <div className="combobox-container" ref={containerRef}>
      <div className="field-label">
        <label htmlFor={id}>{label}</label>
        {selectedCountry && (
          <span className="selected-indicator">
            {selectedCountry.flag} {selectedCountry.region}
          </span>
        )}
      </div>

      <div className="combobox-input-wrap">
        <div className="search-icon-badge" aria-hidden="true">
          {selectedCountry && !isOpen ? (
            <span className="selected-flag">{selectedCountry.flag}</span>
          ) : (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          )}
        </div>

        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls={`combobox-list-${comboboxId}`}
          aria-autocomplete="list"
          className="combobox-input"
          value={isOpen ? searchQuery : selectedCountry ? selectedCountry.name : searchQuery}
          placeholder={selectedCountry ? selectedCountry.name : placeholder}
          disabled={disabled}
          autoComplete="off"
          onFocus={() => {
            setIsOpen(true);
            setSearchQuery('');
          }}
          onClick={() => {
            if (!isOpen) setIsOpen(true);
          }}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
        />

        <div className="combobox-actions">
          {value && (
            <button
              type="button"
              className="combobox-clear-btn"
              onClick={handleClear}
              title="Clear selection"
              aria-label="Clear selection"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          )}

          <button
            type="button"
            className="combobox-toggle-btn"
            onClick={() => {
              if (isOpen) {
                setIsOpen(false);
              } else {
                inputRef.current?.focus();
                setIsOpen(true);
              }
            }}
            tabIndex={-1}
            aria-label="Toggle country list"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
              }}
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
        </div>
      </div>

      {/* Floating Dropdown Results */}
      {isOpen && (
        <div className="combobox-dropdown" id={`combobox-list-${comboboxId}`}>
          <div className="dropdown-header">
            <span>
              {filteredCountries.length === ALL_COUNTRIES.length
                ? `All ${ALL_COUNTRIES.length} Countries`
                : `${filteredCountries.length} matching result${filteredCountries.length === 1 ? '' : 's'}`}
            </span>
            <span className="dropdown-hint">↑↓ to navigate • Enter to select</span>
          </div>

          <ul ref={listRef} className="combobox-list" role="listbox">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country, index) => {
                const isSelected = country.code.toLowerCase() === value.toLowerCase();
                const isHighlighted = index === highlightedIndex;

                return (
                  <li
                    key={country.code}
                    role="option"
                    aria-selected={isSelected}
                    className={`combobox-item ${isHighlighted ? 'highlighted' : ''} ${isSelected ? 'selected' : ''}`}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    onClick={() => handleSelect(country)}
                  >
                    <span className="item-flag" role="img" aria-label={country.name}>
                      {country.flag}
                    </span>
                    <span className="item-name">{country.name}</span>
                    <span className="item-region">{country.region}</span>
                    <span className="item-code">{country.code}</span>
                  </li>
                );
              })
            ) : (
              <li className="combobox-empty">
                <span>No countries matching &quot;{searchQuery}&quot;</span>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
