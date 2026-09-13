/* ==========================================================================
   WanderMate 🌍 — Master Front-End Application Logic
   Pure Vanilla JavaScript (ES6+)
   ========================================================================== */

// --- Global Application State ---
const state = {
  mode: 'international', // 'international' | 'india'
  homeCountry: 'IN',
  destCountry: 'FR',
  destCity: 'Paris',
  homeState: 'Maharashtra',
  destState: 'Rajasthan',
  startDate: '',
  endDate: '',
  cityCoords: { lat: 48.8566, lon: 2.3522, displayName: 'Paris, France' },
  exchangeRates: null,
  leafletMap: null,
  mapMarker: null,
  speechRecognition: null,
  isListening: false
};

// --- Comprehensive Datasets ---

// International Countries Database
const COUNTRIES_DATA = [
  { code: 'IN', name: 'India', currency: 'INR', symbol: '₹', capital: 'New Delhi', lang: 'hi', officialPortal: 'https://www.india.gov.in', police: '112 / 100', ambulance: '108', fire: '101', touristHelpline: '1363' },
  { code: 'FR', name: 'France', currency: 'EUR', symbol: '€', capital: 'Paris', lang: 'fr', officialPortal: 'https://www.legifrance.gouv.fr', police: '17', ambulance: '15', fire: '18', touristHelpline: '112' },
  { code: 'US', name: 'United States', currency: 'USD', symbol: '$', capital: 'Washington, D.C.', lang: 'en', officialPortal: 'https://www.usa.gov', police: '911', ambulance: '911', fire: '911', touristHelpline: '1-888-407-4747' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', symbol: '£', capital: 'London', lang: 'en', officialPortal: 'https://www.gov.uk', police: '999', ambulance: '999', fire: '999', touristHelpline: '101' },
  { code: 'JP', name: 'Japan', currency: 'JPY', symbol: '¥', capital: 'Tokyo', lang: 'ja', officialPortal: 'https://japan.go.jp', police: '110', ambulance: '119', fire: '119', touristHelpline: '050-3816-2720' },
  { code: 'CA', name: 'Canada', currency: 'CAD', symbol: 'C$', capital: 'Ottawa', lang: 'en', officialPortal: 'https://www.canada.ca', police: '911', ambulance: '911', fire: '911', touristHelpline: '911' },
  { code: 'AU', name: 'Australia', currency: 'AUD', symbol: 'A$', capital: 'Canberra', lang: 'en', officialPortal: 'https://www.australia.gov.au', police: '000', ambulance: '000', fire: '000', touristHelpline: '131 450' },
  { code: 'DE', name: 'Germany', currency: 'EUR', symbol: '€', capital: 'Berlin', lang: 'de', officialPortal: 'https://www.bundesregierung.de', police: '110', ambulance: '112', fire: '112', touristHelpline: '112' },
  { code: 'IT', name: 'Italy', currency: 'EUR', symbol: '€', capital: 'Rome', lang: 'it', officialPortal: 'https://www.governo.it', police: '113', ambulance: '118', fire: '115', touristHelpline: '112' },
  { code: 'ES', name: 'Spain', currency: 'EUR', symbol: '€', capital: 'Madrid', lang: 'es', officialPortal: 'https://www.lamoncloa.gob.es', police: '091', ambulance: '061', fire: '080', touristHelpline: '112' },
  { code: 'AE', name: 'United Arab Emirates', currency: 'AED', symbol: 'AED', capital: 'Abu Dhabi', lang: 'ar', officialPortal: 'https://u.ae', police: '999', ambulance: '998', fire: '997', touristHelpline: '800 4438' },
  { code: 'SG', name: 'Singapore', currency: 'SGD', symbol: 'S$', capital: 'Singapore', lang: 'en', officialPortal: 'https://www.gov.sg', police: '999', ambulance: '995', fire: '995', touristHelpline: '1800 736 2000' },
  { code: 'TH', name: 'Thailand', currency: 'THB', symbol: '฿', capital: 'Bangkok', lang: 'th', officialPortal: 'https://www.thaigov.go.th', police: '191', ambulance: '1669', fire: '199', touristHelpline: '1155' },
  { code: 'CH', name: 'Switzerland', currency: 'CHF', symbol: 'CHF', capital: 'Bern', lang: 'de', officialPortal: 'https://www.admin.ch', police: '117', ambulance: '144', fire: '118', touristHelpline: '112' }
];

// Indian States Database
const INDIA_STATES_DATA = [
  { name: 'Rajasthan', cities: ['Jaipur', 'Udaipur', 'Jodhpur', 'Jaisalmer'], portal: 'https://rajasthan.gov.in' },
  { name: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'], portal: 'https://maharashtra.gov.in' },
  { name: 'Kerala', cities: ['Kochi', 'Thiruvananthapuram', 'Munnar', 'Kozhikode'], portal: 'https://kerala.gov.in' },
  { name: 'Goa', cities: ['Panaji', 'Margao', 'Calangute', 'Vasco da Gama'], portal: 'https://goa.gov.in' },
  { name: 'Tamil Nadu', cities: ['Chennai', 'Madurai', 'Coimbatore', 'Ooty'], portal: 'https://tn.gov.in' },
  { name: 'Karnataka', cities: ['Bengaluru', 'Mysuru', 'Hampi', 'Mangaluru'], portal: 'https://karnataka.gov.in' },
  { name: 'Delhi', cities: ['New Delhi', 'Delhi NCR'], portal: 'https://delhi.gov.in' },
  { name: 'Uttar Pradesh', cities: ['Varanasi', 'Agra', 'Lucknow', 'Kanpur'], portal: 'https://up.gov.in' },
  { name: 'Himachal Pradesh', cities: ['Shimla', 'Manali', 'Dharamshala', 'Kasauli'], portal: 'https://himachal.nic.in' },
  { name: 'West Bengal', cities: ['Kolkata', 'Darjeeling', 'Siliguri', 'Digha'], portal: 'https://wb.gov.in' },
  { name: 'Uttarakhand', cities: ['Rishikesh', 'Dehradun', 'Nainital', 'Mussoorie'], portal: 'https://uk.gov.in' },
  { name: 'Punjab', cities: ['Amritsar', 'Ludhiana', 'Jalandhar', 'Patiala'], portal: 'https://punjab.gov.in' }
];

// Laws & Regulations Knowledge Base
const LAWS_KNOWLEDGE_BASE = {
  general: [
    { title: 'Identification & Documents', icon: 'fa-id-card', text: 'Carrying valid passport/government ID is mandatory for tourists. Digital copies are recommended.' },
    { title: 'Public Conduct & Photography', icon: 'fa-camera', text: 'Avoid photographing government buildings, military posts, and security checkpoints without permission.' },
    { title: 'Customs & Prohibited Items', icon: 'fa-box-open', text: 'Declare high-value electronics and cash above statutory limits. Narcotics and weapons are strictly illegal.' },
    { title: 'Traffic & Driving Rules', icon: 'fa-car-side', text: 'International Driving Permit (IDP) required alongside your native driver license.' }
  ],
  FR: [
    { title: 'Public Identification', icon: 'fa-passport', text: 'You must carry official photo ID at all times. Police may perform spot identity checks.' },
    { title: 'Smoking & Public Places', icon: 'fa-joint', text: 'Smoking is prohibited in enclosed public spaces, public transport, and workplace environments.' },
    { title: 'Public Behaviour', icon: 'fa-users', text: 'Concealing facial features in public spaces (face-covering law) is prohibited by French law.' }
  ],
  US: [
    { title: 'Legal Drinking Age', icon: 'fa-glass-cheers', text: 'Minimum legal age to purchase/consume alcohol is 21. Valid photo ID required everywhere.' },
    { title: 'Smoking Laws', icon: 'fa-ban-smoking', text: 'Smoking prohibited inside restaurants, bars, and public buildings across most states.' }
  ],
  IN: [
    { title: 'Alcohol Regulations', icon: 'fa-wine-bottle', text: 'Permit rules vary by state (e.g. Gujarat & Bihar are dry states; Goa has lower liquor taxes).' },
    { title: 'Drones & Aerial Photography', icon: 'fa-circle-dot', text: 'Flying civilian drones requires prior Digital Sky registration and permission.' }
  ]
};

// Travel Safety Guidelines
const SAFETY_GUIDELINES = [
  { icon: 'fa-user-ninja', title: 'Pickpocketing Awareness', text: 'Keep passports and valuables secured in crowded markets, train stations, and tourist hotspots.' },
  { icon: 'fa-taxi', title: 'Transport & Cab Scams', text: 'Use official taxi meters or verified ride-hailing apps. Avoid unmetered street solicitors.' },
  { icon: 'fa-hand-holding-dollar', title: 'Card Swiping Security', text: 'Never let your credit/debit card leave your sight during transactions to prevent card cloning.' },
  { icon: 'fa-circle-info', title: 'Local Emergency Assistance', text: 'Store local embassy and emergency helpline numbers in your phone offline.' }
];

// --- Initialization ---

document.addEventListener('DOMContentLoaded', () => {
  populateDropdowns();
  setDefaultDates();
  setupSpeechRecognition();

  // Set default city based on country
  onDestCountryChange();
});

// --- UI Helper Functions ---

function populateDropdowns() {
  const homeCountrySelect = document.getElementById('home-country');
  const destCountrySelect = document.getElementById('dest-country');
  const homeStateSelect = document.getElementById('home-state');
  const destStateSelect = document.getElementById('dest-state');
  const fromCurrSelect = document.getElementById('calc-from-curr');
  const toCurrSelect = document.getElementById('calc-to-curr');

  homeCountrySelect.innerHTML = '';
  destCountrySelect.innerHTML = '';
  fromCurrSelect.innerHTML = '';
  toCurrSelect.innerHTML = '';

  COUNTRIES_DATA.forEach(c => {
    const optHome = new Option(`${c.name} (${c.currency})`, c.code);
    const optDest = new Option(`${c.name} (${c.currency})`, c.code);
    homeCountrySelect.add(optHome);
    destCountrySelect.add(optDest);

    const optFrom = new Option(`${c.currency} - ${c.name}`, c.currency);
    const optTo = new Option(`${c.currency} - ${c.name}`, c.currency);
    fromCurrSelect.add(optFrom);
    toCurrSelect.add(optTo);
  });

  // Set defaults: Home = India (IN), Dest = France (FR)
  homeCountrySelect.value = 'IN';
  destCountrySelect.value = 'FR';
  fromCurrSelect.value = 'INR';
  toCurrSelect.value = 'EUR';

  // Populate Indian States
  homeStateSelect.innerHTML = '';
  destStateSelect.innerHTML = '';
  INDIA_STATES_DATA.forEach(s => {
    homeStateSelect.add(new Option(s.name, s.name));
    destStateSelect.add(new Option(s.name, s.name));
  });

  homeStateSelect.value = 'Maharashtra';
  destStateSelect.value = 'Rajasthan';
  onDestStateChange();
}

function setDefaultDates() {
  const today = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 5);

  document.getElementById('start-date').value = formatDateISO(today);
  document.getElementById('end-date').value = formatDateISO(nextWeek);
}

function formatDateISO(dateObj) {
  return dateObj.toISOString().split('T')[0];
}

function switchTravelMode(mode) {
  state.mode = mode;

  const intlTab = document.getElementById('tab-intl');
  const indiaTab = document.getElementById('tab-india');
  const intlInputs = document.getElementById('intl-inputs');
  const indiaInputs = document.getElementById('india-inputs');
  const currencySection = document.getElementById('currency-section');
  const badge = document.getElementById('travel-type-badge');

  if (mode === 'international') {
    intlTab.classList.add('active');
    indiaTab.classList.remove('active');
    intlInputs.classList.remove('hidden');
    indiaInputs.classList.add('hidden');
    currencySection.classList.remove('hidden');
    badge.innerText = 'International Travel';
  } else {
    indiaTab.classList.add('active');
    intlTab.classList.remove('active');
    indiaInputs.classList.remove('hidden');
    intlInputs.classList.add('hidden');
    currencySection.classList.add('hidden'); // Requirement: Hide currency for India state-to-state
    badge.innerText = 'India State-to-State Travel';
  }
}

function onDestCountryChange() {
  const destCode = document.getElementById('dest-country').value;
  const countryObj = COUNTRIES_DATA.find(c => c.code === destCode);
  const cityInput = document.getElementById('intl-dest-city');
  const cityDatalist = document.getElementById('intl-city-list');

  if (countryObj) {
    cityInput.value = countryObj.capital;
    
    // Set target currency & translator target language
    document.getElementById('calc-to-curr').value = countryObj.currency;
    document.getElementById('trans-tgt-lang').value = countryObj.lang || 'en';
  }
}

function onDestStateChange() {
  const stateName = document.getElementById('dest-state').value;
  const stateObj = INDIA_STATES_DATA.find(s => s.name === stateName);
  const cityInput = document.getElementById('india-dest-city');
  
  if (stateObj && stateObj.cities.length > 0) {
    cityInput.value = stateObj.cities[0];
  }
}

// --- Form Submit Handler ---

async function handleTravelSubmit(e) {
  e.preventDefault();

  const startDateVal = document.getElementById('start-date').value;
  const endDateVal = document.getElementById('end-date').value;

  if (new Date(startDateVal) > new Date(endDateVal)) {
    showToast('Start date cannot be after end date.', 'warning');
    return;
  }

  state.startDate = startDateVal;
  state.endDate = endDateVal;

  let queryCity = '';
  let queryContext = '';

  if (state.mode === 'international') {
    const homeCode = document.getElementById('home-country').value;
    const destCode = document.getElementById('dest-country').value;
    queryCity = document.getElementById('intl-dest-city').value.trim();

    const homeCountry = COUNTRIES_DATA.find(c => c.code === homeCode);
    const destCountry = COUNTRIES_DATA.find(c => c.code === destCode);

    state.homeCountry = homeCountry;
    state.destCountry = destCountry;
    state.destCity = queryCity || destCountry.capital;
    queryContext = destCountry.name;

    // Update Currency inputs
    document.getElementById('calc-from-curr').value = homeCountry.currency;
    document.getElementById('calc-to-curr').value = destCountry.currency;

  } else {
    const homeState = document.getElementById('home-state').value;
    const destState = document.getElementById('dest-state').value;
    queryCity = document.getElementById('india-dest-city').value.trim();

    state.homeState = homeState;
    state.destState = destState;
    state.destCity = queryCity || 'Jaipur';
    queryContext = `${destState}, India`;
  }

  // Show Dashboard
  document.getElementById('dashboard').style.display = 'flex';
  document.getElementById('destination-title').innerText = `${state.destCity}, ${queryContext}`;
  document.getElementById('travel-dates-summary').innerHTML = `<i class="fa-regular fa-calendar"></i> ${formatDisplayDate(state.startDate)} – ${formatDisplayDate(state.endDate)}`;

  // Scroll to dashboard
  document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });

  // Execute all asynchronous API calls
  await processDestinationData(state.destCity, queryContext);
}

async function processDestinationData(city, context) {
  showToast(`Fetching live travel data for ${city}...`, 'info');

  // 1. Geocode City Coordinates
  await fetchCityCoordinates(city, context);

  // 2. Fetch Currency Rates (if international mode)
  if (state.mode === 'international') {
    await fetchExchangeRates();
  }

  // 3. Fetch Weather
  await fetchDateBasedWeather();

  // 4. Update Interactive Map
  initOrUpdateMap();

  // 5. Fetch Attractions
  await fetchAttractions(city);

  // 6. Render Laws & Rules
  renderLawsAndRules();

  // 7. Render Emergency Info
  renderEmergencyInfo();

  // 8. Setup Guide Links
  renderGuideSection(city);
}

// --- 1. Geocoding API (Nominatim) ---

async function fetchCityCoordinates(city, context) {
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city + ', ' + context)}&limit=1`);
    if (response.ok) {
      const data = await response.json();
      if (data && data.length > 0) {
        state.cityCoords = {
          lat: parseFloat(data[0].lat),
          lon: parseFloat(data[0].lon),
          displayName: data[0].display_name
        };
        updateOverviewStats();
        return;
      }
    }
  } catch (err) {
    console.warn('Nominatim geocoding error:', err);
  }

  // Fallback defaults if geocoding fails
  state.cityCoords = { lat: 48.8566, lon: 2.3522, displayName: `${city}, ${context}` };
  updateOverviewStats();
}

function updateOverviewStats() {
  const statsContainer = document.getElementById('overview-stats');
  statsContainer.innerHTML = `
    <div class="stat-chip">
      <span>Latitude</span>
      <strong>${state.cityCoords.lat.toFixed(2)}° N</strong>
    </div>
    <div class="stat-chip">
      <span>Longitude</span>
      <strong>${state.cityCoords.lon.toFixed(2)}° E</strong>
    </div>
  `;
}

// --- 2. Currency Calculator & API ---

async function fetchExchangeRates() {
  const fromCurr = document.getElementById('calc-from-curr').value;
  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${fromCurr}`);
    if (res.ok) {
      const data = await res.json();
      state.exchangeRates = data;
      calculateCurrency();
      return;
    }
  } catch (err) {
    console.error('Exchange rate fetch error:', err);
  }

  document.getElementById('rate-date-text').innerText = 'Rates currently offline';
  showToast('Currency API rate fetch failed. Using fallback rates.', 'warning');
}

function calculateCurrency() {
  const amount = parseFloat(document.getElementById('calc-amount').value) || 0;
  const fromCurr = document.getElementById('calc-from-curr').value;
  const toCurr = document.getElementById('calc-to-curr').value;

  if (!state.exchangeRates || !state.exchangeRates.rates) {
    document.getElementById('result-to-text').innerText = 'Rates unavailable';
    return;
  }

  const rate = state.exchangeRates.rates[toCurr] || 1;
  const converted = (amount * rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  document.getElementById('result-from-text').innerText = `${amount.toLocaleString()} ${fromCurr} =`;
  document.getElementById('result-to-text').innerText = `${converted} ${toCurr}`;
  document.getElementById('rate-ratio-text').innerText = `1 ${fromCurr} = ${rate.toFixed(4)} ${toCurr}`;
  document.getElementById('rate-date-text').innerText = state.exchangeRates.time_last_update_utc ? new Date(state.exchangeRates.time_last_update_utc).toLocaleDateString() : 'Today';
}

function swapCurrencies() {
  const fromSelect = document.getElementById('calc-from-curr');
  const toSelect = document.getElementById('calc-to-curr');
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
  fetchExchangeRates();
}

// --- 3. Date-Based Weather API (Open-Meteo) ---

async function fetchDateBasedWeather() {
  const container = document.getElementById('weather-cards-container');
  const alertBox = document.getElementById('weather-alert');
  const alertMsg = document.getElementById('weather-alert-msg');
  
  container.innerHTML = '<div class="empty-state"><i class="fa-solid fa-spinner fa-spin"></i><p>Fetching weather forecast...</p></div>';
  alertBox.classList.add('hidden');

  const { lat, lon } = state.cityCoords;
  const sDate = state.startDate;
  const eDate = state.endDate;

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,windspeed_10m_max&start_date=${sDate}&end_date=${eDate}&timezone=auto`;
    const res = await fetch(url);

    if (res.ok) {
      const data = await res.json();
      if (data.daily && data.daily.time && data.daily.time.length > 0) {
        renderWeatherCards(data.daily);
        return;
      }
    }
  } catch (err) {
    console.warn('Weather forecast fetch error:', err);
  }

  // Handle forecast date range errors or API limits
  alertBox.classList.remove('hidden');
  alertMsg.innerText = 'Note: The selected dates are outside the 16-day live forecast window. Please select dates closer to today for day-by-day precision.';
  container.innerHTML = '<div class="empty-state"><i class="fa-solid fa-cloud-moon"></i><p>Weather forecast is currently unavailable for distant historical or future dates.</p></div>';
}

function renderWeatherCards(daily) {
  const container = document.getElementById('weather-cards-container');
  container.innerHTML = '';

  daily.time.forEach((dateStr, index) => {
    const maxTemp = daily.temperature_2m_max[index];
    const minTemp = daily.temperature_2m_min[index];
    const rainProb = daily.precipitation_probability_max ? daily.precipitation_probability_max[index] : 'N/A';
    const windSpeed = daily.windspeed_10m_max ? daily.windspeed_10m_max[index] : 'N/A';
    const weatherCode = daily.weathercode[index];

    const condition = getWeatherConditionInfo(weatherCode);

    const cardHtml = `
      <div class="weather-card">
        <div class="date-header">${formatDisplayDate(dateStr)}</div>
        <div class="weather-icon-wrapper">
          <i class="${condition.icon}"></i>
        </div>
        <div class="condition-name">${condition.label}</div>
        <div class="temp-range">
          <span class="temp-max" title="Max Temp">${Math.round(maxTemp)}°C</span>
          <span class="temp-min" title="Min Temp">${Math.round(minTemp)}°C</span>
        </div>
        <div class="weather-details-row">
          <span><i class="fa-solid fa-umbrella"></i> ${rainProb}%</span>
          <span><i class="fa-solid fa-wind"></i> ${windSpeed} km/h</span>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', cardHtml);
  });
}

function getWeatherConditionInfo(code) {
  if (code === 0) return { label: 'Clear Sky', icon: 'fa-solid fa-sun' };
  if (code >= 1 && code <= 3) return { label: 'Partly Cloudy', icon: 'fa-solid fa-cloud-sun' };
  if (code >= 45 && code <= 48) return { label: 'Foggy', icon: 'fa-solid fa-smog' };
  if (code >= 51 && code <= 67) return { label: 'Rainy Drizzle', icon: 'fa-solid fa-cloud-rain' };
  if (code >= 71 && code <= 77) return { label: 'Snowy', icon: 'fa-regular fa-snowflake' };
  if (code >= 80 && code <= 82) return { label: 'Heavy Showers', icon: 'fa-solid fa-cloud-showers-heavy' };
  if (code >= 95) return { label: 'Thunderstorm', icon: 'fa-solid fa-cloud-bolt' };
  return { label: 'Mild / Clear', icon: 'fa-solid fa-cloud' };
}

// --- 4. Interactive Map (Leaflet) ---

function initOrUpdateMap() {
  const { lat, lon } = state.cityCoords;
  const cityName = state.destCity;

  document.getElementById('map-city-name').innerText = cityName;

  if (!state.leafletMap) {
    state.leafletMap = L.map('map').setView([lat, lon], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors'
    }).addTo(state.leafletMap);

    state.mapMarker = L.marker([lat, lon]).addTo(state.leafletMap)
      .bindPopup(`<b>${cityName}</b><br>Destination City`)
      .openPopup();
  } else {
    state.leafletMap.setView([lat, lon], 12);
    state.mapMarker.setLatLng([lat, lon])
      .bindPopup(`<b>${cityName}</b><br>Destination City`)
      .openPopup();

    // Trigger resize recalculation
    setTimeout(() => {
      state.leafletMap.invalidateSize();
    }, 300);
  }
}

// --- 5. Famous Places & Tourist Attractions (Wikipedia API) ---

async function fetchAttractions(city) {
  const container = document.getElementById('attractions-container');
  container.innerHTML = '<div class="empty-state"><i class="fa-solid fa-spinner fa-spin"></i><p>Discovering top attractions in ' + city + '...</p></div>';

  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(city + ' tourist attractions landmarks')}&format=json&origin=*&srlimit=6`;
    const res = await fetch(searchUrl);

    if (res.ok) {
      const data = await res.json();
      if (data.query && data.query.search && data.query.search.length > 0) {
        const pageIds = data.query.search.map(item => item.pageid).join('|');
        await fetchAttractionDetails(pageIds, container);
        return;
      }
    }
  } catch (err) {
    console.warn('Attractions search error:', err);
  }

  container.innerHTML = `
    <div class="empty-state">
      <i class="fa-solid fa-landmark-flag"></i>
      <p>No attraction information is currently available for this destination.</p>
    </div>
  `;
}

async function fetchAttractionDetails(pageIds, container) {
  try {
    const detailsUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts|pageimages&pageids=${pageIds}&exintro&explaintext&exchars=180&piprop=thumbnail&pithumbsize=400&format=json&origin=*`;
    const res = await fetch(detailsUrl);

    if (res.ok) {
      const data = await res.json();
      const pages = data.query.pages;
      container.innerHTML = '';

      Object.values(pages).forEach(page => {
        const title = page.title;
        const snippet = page.extract || 'Famous historical point of interest and cultural landmark.';
        const imgUrl = page.thumbnail ? page.thumbnail.source : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80';
        const wikiUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;

        const cardHtml = `
          <div class="attraction-card">
            <img class="attraction-img" src="${imgUrl}" alt="${title}" loading="lazy">
            <div class="attraction-body">
              <span class="attraction-tag"><i class="fa-solid fa-star"></i> Landmark / Attraction</span>
              <h3>${title}</h3>
              <p>${snippet}</p>
              <a href="${wikiUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="align-self: flex-start;">
                Read More <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            </div>
          </div>
        `;
        container.insertAdjacentHTML('beforeend', cardHtml);
      });
      return;
    }
  } catch (err) {
    console.warn('Attraction details error:', err);
  }

  container.innerHTML = `<div class="empty-state"><p>No attraction information is currently available for this destination.</p></div>`;
}

// --- 6. Destination Laws & Rules for Tourists ---

function renderLawsAndRules() {
  const container = document.getElementById('laws-container');
  const portalTitle = document.getElementById('legal-portal-title');
  const portalLink = document.getElementById('legal-portal-link');

  let activeLaws = LAWS_KNOWLEDGE_BASE.general;
  let portalUrl = 'https://www.india.gov.in';
  let portalName = 'Official Government Legal Source';

  if (state.mode === 'international' && state.destCountry) {
    portalUrl = state.destCountry.officialPortal;
    portalName = `${state.destCountry.name} Official Legal Portal`;
    if (LAWS_KNOWLEDGE_BASE[state.destCountry.code]) {
      activeLaws = [...activeLaws, ...LAWS_KNOWLEDGE_BASE[state.destCountry.code]];
    }
  } else {
    const stateObj = INDIA_STATES_DATA.find(s => s.name === state.destState);
    if (stateObj) {
      portalUrl = stateObj.portal;
      portalName = `${state.destState} Government Portal`;
    }
  }

  portalTitle.innerText = portalName;
  portalLink.href = portalUrl;

  container.innerHTML = '';
  activeLaws.forEach(law => {
    const lawHtml = `
      <div class="law-item-card">
        <div class="law-header">
          <i class="fa-solid ${law.icon}"></i>
          <h4>${law.title}</h4>
        </div>
        <p>${law.text}</p>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', lawHtml);
  });
}

// --- 7. Emergency & Safety Information ---

function renderEmergencyInfo() {
  const numbersContainer = document.getElementById('emergency-numbers-list');
  const safetyContainer = document.getElementById('safety-tips-list');

  let police = '112 / 100';
  let ambulance = '108';
  let fire = '101';
  let helpline = '1363';

  if (state.mode === 'international' && state.destCountry) {
    police = state.destCountry.police || '112';
    ambulance = state.destCountry.ambulance || '112';
    fire = state.destCountry.fire || '112';
    helpline = state.destCountry.touristHelpline || '112';
  }

  numbersContainer.innerHTML = `
    <div class="number-card">
      <i class="fa-solid fa-shield-halved"></i>
      <div>
        <label>Police</label>
        <strong>${police}</strong>
      </div>
    </div>
    <div class="number-card">
      <i class="fa-solid fa-truck-medical"></i>
      <div>
        <label>Ambulance</label>
        <strong>${ambulance}</strong>
      </div>
    </div>
    <div class="number-card">
      <i class="fa-solid fa-fire-extinguisher"></i>
      <div>
        <label>Fire Brigade</label>
        <strong>${fire}</strong>
      </div>
    </div>
    <div class="number-card">
      <i class="fa-solid fa-headset"></i>
      <div>
        <label>Tourist Helpline</label>
        <strong>${helpline}</strong>
      </div>
    </div>
  `;

  safetyContainer.innerHTML = '';
  SAFETY_GUIDELINES.forEach(tip => {
    const tipHtml = `
      <div class="safety-tip-item">
        <strong><i class="fa-solid ${tip.icon}"></i> ${tip.title}:</strong> ${tip.text}
      </div>
    `;
    safetyContainer.insertAdjacentHTML('beforeend', tipHtml);
  });
}

// --- 8. Guide Here Section ---

function renderGuideSection(city) {
  document.getElementById('guide-city-name').innerText = city;
  const guideBtn = document.getElementById('find-guide-btn');
  guideBtn.href = `https://www.google.com/search?q=${encodeURIComponent('verified local tour guides tours in ' + city)}`;
}

// --- 9. Quick Translator & Voice-to-Text ---

function setupSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    document.getElementById('speech-status').innerText = 'Voice-to-text not supported in this browser version.';
    return;
  }

  state.speechRecognition = new SpeechRecognition();
  state.speechRecognition.continuous = false;
  state.speechRecognition.interimResults = false;

  state.speechRecognition.onstart = () => {
    state.isListening = true;
    const micBtn = document.getElementById('mic-btn');
    micBtn.classList.add('listening');
    document.getElementById('speech-status').innerText = 'Listening... Speak clearly into microphone.';
  };

  state.speechRecognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    document.getElementById('trans-input').value = transcript;
    document.getElementById('speech-status').innerText = 'Voice recorded! Translating...';
    translateText();
  };

  state.speechRecognition.onerror = (event) => {
    console.warn('Speech recognition error:', event.error);
    stopListening();
    document.getElementById('speech-status').innerText = 'Voice recognition error: ' + event.error;
  };

  state.speechRecognition.onend = () => {
    stopListening();
  };
}

function toggleSpeechRecognition() {
  if (!state.speechRecognition) {
    showToast('Speech Recognition is not available in your browser.', 'warning');
    return;
  }

  if (state.isListening) {
    state.speechRecognition.stop();
    stopListening();
  } else {
    const srcLang = document.getElementById('trans-src-lang').value;
    state.speechRecognition.lang = srcLang;
    state.speechRecognition.start();
  }
}

function stopListening() {
  state.isListening = false;
  const micBtn = document.getElementById('mic-btn');
  micBtn.classList.remove('listening');
}

async function translateText() {
  const text = document.getElementById('trans-input').value.trim();
  const srcLang = document.getElementById('trans-src-lang').value;
  const tgtLang = document.getElementById('trans-tgt-lang').value;
  const outputBox = document.getElementById('trans-output');

  if (!text) {
    outputBox.innerHTML = '<em>Please enter or speak text to translate.</em>';
    return;
  }

  outputBox.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Translating...';

  try {
    const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${srcLang}|${tgtLang}`);
    if (res.ok) {
      const data = await res.json();
      if (data.responseData && data.responseData.translatedText) {
        outputBox.innerHTML = `<strong>${data.responseData.translatedText}</strong>`;
        return;
      }
    }
  } catch (err) {
    console.warn('Translation API error:', err);
  }

  outputBox.innerHTML = `<span style="color: var(--danger);">Translation service unavailable. Try again shortly.</span>`;
}

// --- Global Utilities & Toast Notifications ---

function formatDisplayDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = 'fa-circle-info';
  if (type === 'warning') icon = 'fa-triangle-exclamation';
  if (type === 'success') icon = 'fa-circle-check';

  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}
