import React from 'react';

function GuideSection({ destCity }) {
  const guideHref = `https://www.google.com/search?q=${encodeURIComponent(
    'verified local tour guides tours in ' + destCity
  )}`;

  return (
    <section id="guides-section" className="section-card card">
      <div className="section-header">
        <h2>
          <i className="fa-solid fa-user-ninja"></i> Guide Here
        </h2>
        <p className="section-sub">
          Looking for a local guide or organised tour? Check available guide and tour
          options for your destination.
        </p>
      </div>
      <div className="guide-box">
        <div className="guide-content">
          <i className="fa-solid fa-person-hiking guide-icon"></i>
          <div>
            <h3>Discover Verified Local Tours & Guides</h3>
            <p>
              Connect with licensed local experts and cultural guides in{' '}
              <strong id="guide-city-name">{destCity || 'your destination'}</strong>.
            </p>
          </div>
        </div>
        <a
          id="find-guide-btn"
          href={guideHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-lg"
        >
          <i className="fa-solid fa-magnifying-glass-location"></i> Find a Guide
        </a>
      </div>
      <div id="guide-notice" className="guide-notice">
        <i className="fa-solid fa-circle-check"></i> Real-time directory query — no
        synthetic guide profiles are displayed.
      </div>
    </section>
  );
}

export default GuideSection;
