import React from 'react';
import { formatDisplayDate } from '../utils/dateUtils';
import { getWeatherConditionInfo } from '../utils/weatherUtils';

function WeatherSection({ weatherDaily, weatherLoading, weatherUnavailable }) {
  return (
    <section id="weather-section" className="section-card card">
      <div className="section-header">
        <h2>
          <i className="fa-solid fa-cloud-sun-rain"></i> Date-Based Weather Forecast
        </h2>
        <p className="section-sub" id="weather-subtitle">
          Daily forecast for your destination city during your chosen travel dates.
        </p>
      </div>
      <div
        id="weather-alert"
        className={`alert-box alert-info ${!weatherUnavailable ? 'hidden' : ''}`}
      >
        <i className="fa-solid fa-triangle-exclamation"></i>
        <span id="weather-alert-msg">
          {weatherUnavailable
            ? 'Note: The selected dates are outside the 16-day live forecast window. Please select dates closer to today for day-by-day precision.'
            : ''}
        </span>
      </div>
      <div className="weather-grid" id="weather-cards-container">
        {weatherLoading && (
          <div className="empty-state">
            <i className="fa-solid fa-spinner fa-spin"></i>
            <p>Fetching weather forecast...</p>
          </div>
        )}

        {!weatherLoading && weatherUnavailable && (
          <div className="empty-state">
            <i className="fa-solid fa-cloud-moon"></i>
            <p>
              Weather forecast is currently unavailable for distant historical or
              future dates.
            </p>
          </div>
        )}

        {!weatherLoading &&
          !weatherUnavailable &&
          weatherDaily &&
          weatherDaily.time &&
          weatherDaily.time.map((dateStr, index) => {
            const maxTemp = weatherDaily.temperature_2m_max[index];
            const minTemp = weatherDaily.temperature_2m_min[index];
            const rainProb = weatherDaily.precipitation_probability_max
              ? weatherDaily.precipitation_probability_max[index]
              : 'N/A';
            const windSpeed = weatherDaily.windspeed_10m_max
              ? weatherDaily.windspeed_10m_max[index]
              : 'N/A';
            const weatherCode = weatherDaily.weathercode[index];
            const condition = getWeatherConditionInfo(weatherCode);

            return (
              <div key={dateStr} className="weather-card">
                <div className="date-header">{formatDisplayDate(dateStr)}</div>
                <div className="weather-icon-wrapper">
                  <i className={condition.icon}></i>
                </div>
                <div className="condition-name">{condition.label}</div>
                <div className="temp-range">
                  <span className="temp-max" title="Max Temp">
                    {Math.round(maxTemp)}°C
                  </span>
                  <span className="temp-min" title="Min Temp">
                    {Math.round(minTemp)}°C
                  </span>
                </div>
                <div className="weather-details-row">
                  <span>
                    <i className="fa-solid fa-umbrella"></i> {rainProb}%
                  </span>
                  <span>
                    <i className="fa-solid fa-wind"></i> {windSpeed} km/h
                  </span>
                </div>
              </div>
            );
          })}
      </div>
    </section>
  );
}

export default WeatherSection;
