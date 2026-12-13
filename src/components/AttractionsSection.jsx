import React from 'react';
import { getAttractionCategoryTag } from '../utils/attractionUtils';

function AttractionsSection({
  destCity,
  attractions,
  attractionsLoading,
  attractionsStatus
}) {
  return (
    <section id="attractions-section" className="section-card card">
      <div className="section-header">
        <h2>
          <i className="fa-solid fa-landmark"></i> Famous Places & Tourist Attractions
        </h2>
        <p className="section-sub">
          Verified landmarks sourced from geographic encyclopedia data.
        </p>
      </div>
      <div id="attractions-container" className="attractions-grid">
        {attractionsLoading && (
          <div className="empty-state">
            <i className="fa-solid fa-spinner fa-spin"></i>
            <p>Discovering verified landmarks in {destCity}...</p>
          </div>
        )}

        {!attractionsLoading && attractionsStatus === 'error' && (
          <div className="empty-state">
            <p>No attraction information is currently available for this destination.</p>
          </div>
        )}

        {!attractionsLoading && attractionsStatus === 'empty' && (
          <div className="empty-state">
            <i className="fa-solid fa-landmark-flag"></i>
            <p>
              No verified attraction information is currently available for this
              destination.
            </p>
          </div>
        )}

        {!attractionsLoading &&
          attractionsStatus === 'loaded' &&
          attractions.map(page => {
            const title = page.title;
            const snippet =
              page.extract ||
              `Top-rated iconic landmark and tourist attraction in ${destCity}.`;
            const imgUrl = page.thumbnail
              ? page.thumbnail.source
              : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80';
            const wikiUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(
              title.replace(/ /g, '_')
            )}`;
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              title + ' ' + destCity
            )}`;
            const categoryTag = getAttractionCategoryTag(title);

            return (
              <div key={page.pageid || title} className="attraction-card">
                <img
                  className="attraction-img"
                  src={imgUrl}
                  alt={title}
                  loading="lazy"
                />
                <div className="attraction-body">
                  <span className="attraction-tag">
                    <i className={categoryTag.icon}></i> {categoryTag.label}
                  </span>
                  <h3>{title}</h3>
                  <p>{snippet}</p>
                  <div
                    style={{
                      display: 'flex',
                      gap: '0.5rem',
                      marginTop: 'auto',
                      flexWrap: 'wrap'
                    }}
                  >
                    <a
                      href={wikiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                      style={{ padding: '0.5rem 0.85rem', fontSize: '0.85rem' }}
                    >
                      Wikipedia <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ padding: '0.5rem 0.85rem', fontSize: '0.85rem' }}
                    >
                      Google Maps <i className="fa-solid fa-location-dot"></i>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </section>
  );
}

export default AttractionsSection;
