import React, { useState } from 'react';
import { TRANSLATOR_LANGUAGES } from '../assets/travelData';
import { translateTextApi } from '../services/translationService';

function TranslatorSection() {
  const [srcLang, setSrcLang] = useState('en');
  const [tgtLang, setTgtLang] = useState('fr');
  const [inputText, setInputText] = useState('');
  const [outputStatus, setOutputStatus] = useState('idle');
  const [translatedText, setTranslatedText] = useState('');

  const translateText = async () => {
    const text = inputText.trim();

    if (!text) {
      setOutputStatus('empty');
      return;
    }

    setOutputStatus('loading');

    const result = await translateTextApi(text, srcLang, tgtLang);
    if (result) {
      setTranslatedText(result);
      setOutputStatus('success');
      return;
    }

    setOutputStatus('error');
  };

  return (
    <section id="translator-section" className="section-card card">
      <div className="section-header">
        <h2>
          <i className="fa-solid fa-language"></i> Quick Travel Translator
        </h2>
        <p className="section-sub">
          Translate words and phrases instantly between languages.
        </p>
      </div>
      <div className="translator-grid">
        {/* Input Column */}
        <div className="translator-col">
          <div className="form-group">
            <label htmlFor="trans-src-lang">From Language</label>
            <select
              id="trans-src-lang"
              className="form-control"
              value={srcLang}
              onChange={e => setSrcLang(e.target.value)}
            >
              {TRANSLATOR_LANGUAGES.map(lang => (
                <option key={`src-${lang.code}`} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{ marginTop: '0.75rem' }}>
            <label htmlFor="trans-input">Text to Translate</label>
            <textarea
              id="trans-input"
              rows="5"
              className="form-control"
              placeholder="Type a word or phrase here..."
              value={inputText}
              onChange={e => setInputText(e.target.value)}
            ></textarea>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: '0.75rem', width: '100%' }}
            onClick={translateText}
          >
            <i className="fa-solid fa-arrow-right-arrow-left"></i> Translate
          </button>
        </div>
        {/* Output Column */}
        <div className="translator-col">
          <div className="form-group">
            <label htmlFor="trans-tgt-lang">To Language</label>
            <select
              id="trans-tgt-lang"
              className="form-control"
              value={tgtLang}
              onChange={e => setTgtLang(e.target.value)}
            >
              {TRANSLATOR_LANGUAGES.map(lang => (
                <option key={`tgt-${lang.code}`} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
          <div
            className="translation-output-box"
            id="trans-output"
            style={{ marginTop: '0.75rem' }}
          >
            {outputStatus === 'idle' && <em>Translation will appear here...</em>}
            {outputStatus === 'empty' && <em>Please enter text to translate.</em>}
            {outputStatus === 'loading' && (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i> Translating...
              </>
            )}
            {outputStatus === 'success' && <strong>{translatedText}</strong>}
            {outputStatus === 'error' && (
              <span style={{ color: 'var(--danger)' }}>
                Translation service unavailable. Please try again.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TranslatorSection;
