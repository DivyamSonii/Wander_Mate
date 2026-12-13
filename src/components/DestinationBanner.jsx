import React from 'react';
import { formatDisplayDate } from '../utils/dateUtils';

function DestinationBanner({
  mode,
  destinationTitle,
  submittedStartDate,
  submittedEndDate,
  cityCoords
}) {
  return (
    <div className="destination-overview-banner card">
      <div className="overview-info">
        <span className="badge" id="travel-type-badge">
          {mode === 'international'
            ? 'International Travel'
            : 'India State-to-State Travel'}
        </span>
        <h2 id="destination-title">{destinationTitle}</h2>
        <p id="travel-dates-summary">
          <i className="fa-regular fa-calendar"></i>{' '}
          {submittedStartDate && submittedEndDate
            ? `${formatDisplayDate(submittedStartDate)} – ${formatDisplayDate(submittedEndDate)}`
            : 'Select dates above'}
        </p>
      </div>
      <div className="overview-stats" id="overview-stats">
        <div className="stat-chip">
          <span>Latitude</span>
          <strong>{cityCoords.lat.toFixed(2)}° N</strong>
        </div>
        <div className="stat-chip">
          <span>Longitude</span>
          <strong>{cityCoords.lon.toFixed(2)}° E</strong>
        </div>
      </div>
    </div>
  );
}

export default DestinationBanner;
