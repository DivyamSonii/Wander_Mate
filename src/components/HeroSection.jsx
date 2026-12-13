import React from 'react';
import { COUNTRIES_DATA, INDIA_STATES_DATA } from '../assets/travelData';

function HeroSection({
  mode,
  switchTravelMode,
  homeCountryCode,
  setHomeCountryCode,
  destCountryCode,
  onDestCountryChange,
  intlDestCity,
  setIntlDestCity,
  homeState,
  setHomeState,
  destState,
  onDestStateChange,
  indiaDestCity,
  setIndiaDestCity,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  handleTravelSubmit
}) {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-header">
          <h1>Explore The World With Confidence</h1>
          <p>
            Plan your journey, convert live currencies, check date-specific weather,
            discover attractions, and navigate local laws effortlessly.
          </p>
        </div>

        {/* Main Travel Selection Card */}
        <div className="travel-card">
          {/* Mode Switcher Tabs */}
          <div className="mode-tabs">
            <button
              type="button"
              className={`tab-btn ${mode === 'international' ? 'active' : ''}`}
              id="tab-intl"
              onClick={() => switchTravelMode('international')}
            >
              <i className="fa-solid fa-plane-departure"></i> International Travel
            </button>
            <button
              type="button"
              className={`tab-btn ${mode === 'india' ? 'active' : ''}`}
              id="tab-india"
              onClick={() => switchTravelMode('india')}
            >
              <i className="fa-solid fa-map-location-dot"></i> India State-to-State Travel
            </button>
          </div>

          <form id="travel-form" onSubmit={handleTravelSubmit}>
            {/* International Inputs */}
            <div
              id="intl-inputs"
              className={`form-grid ${mode !== 'international' ? 'hidden' : ''}`}
            >
              <div className="form-group">
                <label htmlFor="home-country">
                  <i className="fa-solid fa-house"></i> Home Country
                </label>
                <select
                  id="home-country"
                  required={mode === 'international'}
                  className="form-control"
                  value={homeCountryCode}
                  onChange={e => setHomeCountryCode(e.target.value)}
                >
                  {COUNTRIES_DATA.map(c => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="dest-country">
                  <i className="fa-solid fa-location-dot"></i> Destination Country
                </label>
                <select
                  id="dest-country"
                  required={mode === 'international'}
                  className="form-control"
                  value={destCountryCode}
                  onChange={e => onDestCountryChange(e.target.value)}
                >
                  {COUNTRIES_DATA.map(c => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="intl-dest-city">
                  <i className="fa-solid fa-city"></i> Destination City
                </label>
                <input
                  type="text"
                  id="intl-dest-city"
                  placeholder="e.g. Paris, Tokyo, London"
                  required={mode === 'international'}
                  className="form-control"
                  list="intl-city-list"
                  value={intlDestCity}
                  onChange={e => setIntlDestCity(e.target.value)}
                />
                <datalist id="intl-city-list"></datalist>
              </div>
            </div>

            {/* India State-to-State Inputs */}
            <div
              id="india-inputs"
              className={`form-grid ${mode !== 'india' ? 'hidden' : ''}`}
            >
              <div className="form-group">
                <label htmlFor="home-state">
                  <i className="fa-solid fa-house-user"></i> Home State
                </label>
                <select
                  id="home-state"
                  className="form-control"
                  value={homeState}
                  onChange={e => setHomeState(e.target.value)}
                >
                  {INDIA_STATES_DATA.map(s => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="dest-state">
                  <i className="fa-solid fa-map-pin"></i> Destination State
                </label>
                <select
                  id="dest-state"
                  className="form-control"
                  value={destState}
                  onChange={e => onDestStateChange(e.target.value)}
                >
                  {INDIA_STATES_DATA.map(s => (
                    <option key={s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="india-dest-city">
                  <i className="fa-solid fa-building"></i> Destination City
                </label>
                <input
                  type="text"
                  id="india-dest-city"
                  placeholder="e.g. Jaipur, Mumbai, Kochi"
                  className="form-control"
                  list="india-city-list"
                  value={indiaDestCity}
                  onChange={e => setIndiaDestCity(e.target.value)}
                />
                <datalist id="india-city-list"></datalist>
              </div>
            </div>

            {/* Date Inputs */}
            <div className="form-grid dates-grid">
              <div className="form-group">
                <label htmlFor="start-date">
                  <i className="fa-solid fa-calendar-day"></i> Travel Start Date
                </label>
                <input
                  type="date"
                  id="start-date"
                  required
                  className="form-control"
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="end-date">
                  <i className="fa-solid fa-calendar-check"></i> Travel End Date
                </label>
                <input
                  type="date"
                  id="end-date"
                  required
                  className="form-control"
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary submit-btn" id="submit-btn">
              <i className="fa-solid fa-magnifying-glass"></i> Explore Destination
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
