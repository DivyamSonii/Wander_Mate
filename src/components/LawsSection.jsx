import React from 'react';
import { INDIA_STATES_DATA, LAWS_KNOWLEDGE_BASE } from '../assets/travelData';

function LawsSection({ submittedMode, destCountry, submittedDestState }) {
  let activeLaws = LAWS_KNOWLEDGE_BASE.general;
  let portalUrl = 'https://www.india.gov.in';
  let portalName = 'Official Government Legal Source';

  if (submittedMode === 'international' && destCountry) {
    portalUrl = destCountry.officialPortal;
    portalName = `${destCountry.name} Official Legal Portal`;
    if (LAWS_KNOWLEDGE_BASE[destCountry.code]) {
      activeLaws = [...activeLaws, ...LAWS_KNOWLEDGE_BASE[destCountry.code]];
    }
  } else {
    const stateObj = INDIA_STATES_DATA.find(s => s.name === submittedDestState);
    if (stateObj) {
      portalUrl = stateObj.portal;
      portalName = `${submittedDestState} Government Portal`;
    }
  }

  return (
    <section id="laws-section" className="section-card card">
      <div className="section-header">
        <h2>
          <i className="fa-solid fa-scale-balanced"></i> Laws & Rules for Tourists
        </h2>
        <p className="section-sub">
          Essential travel regulations, customs, and official legal resources.
        </p>
      </div>
      <div className="laws-grid" id="laws-container">
        {activeLaws.map(law => (
          <div key={law.title} className="law-item-card">
            <div className="law-header">
              <i className={`fa-solid ${law.icon}`}></i>
              <h4>{law.title}</h4>
            </div>
            <p>{law.text}</p>
          </div>
        ))}
      </div>
      <div className="official-portal-box">
        <i className="fa-solid fa-building-columns"></i>
        <div>
          <h4 id="legal-portal-title">{portalName}</h4>
          <p id="legal-portal-desc">
            Access official government laws and visitor regulations for your destination.
          </p>
        </div>
        <a
          href={portalUrl}
          id="legal-portal-link"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline"
        >
          Visit Official Portal <i className="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
      <div className="disclaimer-alert legal-disclaimer">
        <i className="fa-solid fa-shield-halved"></i>
        <span>
          <strong>Legal Disclaimer:</strong> This is a travel-research tool, not legal
          advice. Always verify important laws using official government sources before
          travelling.
        </span>
      </div>
    </section>
  );
}

export default LawsSection;
