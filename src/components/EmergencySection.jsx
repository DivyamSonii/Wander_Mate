import React from 'react';
import { SAFETY_GUIDELINES } from '../assets/travelData';

function EmergencySection({ submittedMode, destCountry }) {
  let police = '112 / 100';
  let ambulance = '108';
  let fire = '101';
  let helpline = '1363';

  if (submittedMode === 'international' && destCountry) {
    police = destCountry.police || '112';
    ambulance = destCountry.ambulance || '112';
    fire = destCountry.fire || '112';
    helpline = destCountry.touristHelpline || '112';
  }

  return (
    <section id="emergency-section" className="section-card card">
      <div className="section-header">
        <h2>
          <i className="fa-solid fa-shield-cat"></i> Emergency & Safety Information
        </h2>
        <p className="section-sub">
          Emergency contact numbers and travel safety awareness guidelines.
        </p>
      </div>
      <div className="emergency-grid">
        <div className="emergency-numbers-box">
          <h3>
            <i className="fa-solid fa-phone-flip"></i> Emergency Hotlines
          </h3>
          <div className="numbers-list" id="emergency-numbers-list">
            <div className="number-card">
              <i className="fa-solid fa-shield-halved"></i>
              <div>
                <label>Police</label>
                <strong>{police}</strong>
              </div>
            </div>
            <div className="number-card">
              <i className="fa-solid fa-truck-medical"></i>
              <div>
                <label>Ambulance</label>
                <strong>{ambulance}</strong>
              </div>
            </div>
            <div className="number-card">
              <i className="fa-solid fa-fire-extinguisher"></i>
              <div>
                <label>Fire Brigade</label>
                <strong>{fire}</strong>
              </div>
            </div>
            <div className="number-card">
              <i className="fa-solid fa-headset"></i>
              <div>
                <label>Tourist Helpline</label>
                <strong>{helpline}</strong>
              </div>
            </div>
          </div>
        </div>
        <div className="safety-awareness-box">
          <h3>
            <i className="fa-solid fa-triangle-exclamation"></i> Travel Safety Awareness
          </h3>
          <div className="safety-tips-list" id="safety-tips-list">
            {SAFETY_GUIDELINES.map(tip => (
              <div key={tip.title} className="safety-tip-item">
                <strong>
                  <i className={`fa-solid ${tip.icon}`}></i> {tip.title}:
                </strong>{' '}
                {tip.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EmergencySection;
