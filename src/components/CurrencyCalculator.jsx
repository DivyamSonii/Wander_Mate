import React from 'react';
import { COUNTRIES_DATA } from '../assets/travelData';

function CurrencyCalculator({
  mode,
  calcAmount,
  setCalcAmount,
  calcFromCurr,
  setCalcFromCurr,
  calcToCurr,
  setCalcToCurr,
  exchangeRates,
  ratesOffline,
  swapCurrencies
}) {
  const amount = parseFloat(calcAmount) || 0;

  let resultFromText = '1,000 INR =';
  let resultToText = '— EUR';
  let rateRatioText = 'Loading...';
  let rateDateText = '—';

  if (exchangeRates && exchangeRates.rates) {
    const rate = exchangeRates.rates[calcToCurr] || 1;
    const converted = (amount * rate).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    resultFromText = `${amount.toLocaleString()} ${calcFromCurr} =`;
    resultToText = `${converted} ${calcToCurr}`;
    rateRatioText = `1 ${calcFromCurr} = ${rate.toFixed(4)} ${calcToCurr}`;
    rateDateText = exchangeRates.time_last_update_utc
      ? new Date(exchangeRates.time_last_update_utc).toLocaleDateString()
      : 'Today';
  } else if (ratesOffline) {
    resultToText = 'Rates unavailable';
    rateDateText = 'Rates currently offline';
  }

  return (
    <section
      id="currency-section"
      className={`section-card card ${mode !== 'international' ? 'hidden' : ''}`}
    >
      <div className="section-header">
        <h2>
          <i className="fa-solid fa-coins"></i> Currency Calculator
        </h2>
        <p className="section-sub">
          Live reference exchange rates — updated daily from public rate servers.
        </p>
      </div>
      <div className="currency-calculator-grid">
        <div className="calc-input-box">
          <div className="form-group">
            <label htmlFor="calc-amount">Amount to Convert</label>
            <input
              type="number"
              id="calc-amount"
              min="0.01"
              step="any"
              className="form-control"
              value={calcAmount}
              onChange={e => setCalcAmount(e.target.value)}
            />
          </div>
          <div className="calc-selects">
            <div className="form-group">
              <label htmlFor="calc-from-curr">From</label>
              <select
                id="calc-from-curr"
                className="form-control"
                value={calcFromCurr}
                onChange={e => setCalcFromCurr(e.target.value)}
              >
                {COUNTRIES_DATA.map(c => (
                  <option key={`${c.code}-from`} value={c.currency}>
                    {`${c.currency} — ${c.name}`}
                  </option>
                ))}
              </select>
            </div>
            <div className="calc-swap" onClick={swapCurrencies} title="Swap currencies">
              <i className="fa-solid fa-arrow-right-arrow-left"></i>
            </div>
            <div className="form-group">
              <label htmlFor="calc-to-curr">To</label>
              <select
                id="calc-to-curr"
                className="form-control"
                value={calcToCurr}
                onChange={e => setCalcToCurr(e.target.value)}
              >
                {COUNTRIES_DATA.map(c => (
                  <option key={`${c.code}-to`} value={c.currency}>
                    {`${c.currency} — ${c.name}`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="calc-result-box" id="calc-result-box">
          <div className="result-amount-display">
            <span className="result-from" id="result-from-text">
              {resultFromText}
            </span>
            <span className="result-to" id="result-to-text">
              {resultToText}
            </span>
          </div>
          <div className="rate-details">
            <p>
              <i className="fa-solid fa-chart-line"></i> Rate:{' '}
              <strong id="rate-ratio-text">{rateRatioText}</strong>
            </p>
            <p>
              <i className="fa-regular fa-clock"></i> Updated:{' '}
              <span id="rate-date-text">{rateDateText}</span>
            </p>
          </div>
        </div>
      </div>
      <div className="disclaimer-alert">
        <i className="fa-solid fa-circle-info"></i>
        <span>
          <strong>Note:</strong> Bank, card, and cash-exchange rates may differ from
          mid-market rates due to transaction fees.
        </span>
      </div>
    </section>
  );
}

export default CurrencyCalculator;
