import { useState, useCallback } from 'react';
import { COUNTRIES_DATA, INDIA_STATES_DATA } from '../assets/travelData';
import { getDefaultDateRange } from '../utils/dateUtils';
import { fetchCityCoordinates } from '../services/geocodingService';
import { fetchExchangeRatesApi } from '../services/currencyService';
import { fetchDateBasedWeatherApi } from '../services/weatherService';
import { fetchAttractionsApi } from '../services/attractionsService';

export function useTravelPlanner(showToast, dashboardRef) {
  const defaultDates = getDefaultDateRange();

  const [mode, setMode] = useState('international');
  const [homeCountryCode, setHomeCountryCode] = useState('IN');
  const [destCountryCode, setDestCountryCode] = useState('FR');
  const [intlDestCity, setIntlDestCity] = useState('Paris');
  const [homeState, setHomeState] = useState('Maharashtra');
  const [destState, setDestState] = useState('Rajasthan');
  const [indiaDestCity, setIndiaDestCity] = useState(INDIA_STATES_DATA[0].cities[0]);
  const [startDate, setStartDate] = useState(defaultDates.startDate);
  const [endDate, setEndDate] = useState(defaultDates.endDate);

  // Currency Calculator State
  const [calcAmount, setCalcAmount] = useState('1000');
  const [calcFromCurr, setCalcFromCurr] = useState('INR');
  const [calcToCurr, setCalcToCurr] = useState('EUR');
  const [exchangeRates, setExchangeRates] = useState(null);
  const [ratesOffline, setRatesOffline] = useState(false);

  // Dashboard / Submitted State
  const [showDashboard, setShowDashboard] = useState(false);
  const [submittedMode, setSubmittedMode] = useState('international');
  const [destinationTitle, setDestinationTitle] = useState('Paris, France');
  const [submittedStartDate, setSubmittedStartDate] = useState('');
  const [submittedEndDate, setSubmittedEndDate] = useState('');
  const [destCountry, setDestCountry] = useState(null);
  const [submittedDestState, setSubmittedDestState] = useState('Rajasthan');
  const [destCity, setDestCity] = useState('Paris');
  const [cityCoords, setCityCoords] = useState({
    lat: 48.8566,
    lon: 2.3522,
    displayName: 'Paris, France'
  });

  // Weather State
  const [weatherDaily, setWeatherDaily] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherUnavailable, setWeatherUnavailable] = useState(false);

  // Attractions State
  const [attractions, setAttractions] = useState([]);
  const [attractionsLoading, setAttractionsLoading] = useState(false);
  const [attractionsStatus, setAttractionsStatus] = useState('idle');

  const switchTravelMode = useCallback(newMode => {
    setMode(newMode);
  }, []);

  const onDestCountryChange = useCallback(
    newDestCode => {
      setDestCountryCode(newDestCode);
      const countryObj = COUNTRIES_DATA.find(c => c.code === newDestCode);
      if (countryObj) {
        setIntlDestCity(countryObj.capital);
        const homeObj = COUNTRIES_DATA.find(c => c.code === homeCountryCode);
        if (homeObj) {
          setCalcFromCurr(homeObj.currency);
        }
        setCalcToCurr(countryObj.currency);
      }
    },
    [homeCountryCode]
  );

  const onDestStateChange = useCallback(newStateName => {
    setDestState(newStateName);
    const stateObj = INDIA_STATES_DATA.find(s => s.name === newStateName);
    if (stateObj && stateObj.cities.length > 0) {
      setIndiaDestCity(stateObj.cities[0]);
    }
  }, []);

  const fetchExchangeRates = useCallback(
    async fromCurr => {
      setRatesOffline(false);
      const data = await fetchExchangeRatesApi(fromCurr);
      if (data) {
        setExchangeRates(data);
        return;
      }
      setExchangeRates(null);
      setRatesOffline(true);
      showToast('Currency API rate fetch failed. Using fallback rates.', 'warning');
    },
    [showToast]
  );

  const swapCurrencies = useCallback(() => {
    const nextFrom = calcToCurr;
    const nextTo = calcFromCurr;
    setCalcFromCurr(nextFrom);
    setCalcToCurr(nextTo);
    fetchExchangeRates(nextFrom);
  }, [calcFromCurr, calcToCurr, fetchExchangeRates]);

  const processDestinationData = useCallback(
    async (city, context, currentMode, fromCurr, sDate, eDate) => {
      showToast(`Fetching live travel data for ${city}...`, 'info');

      // 1. Geocode City Coordinates
      const coords = await fetchCityCoordinates(city, context);
      setCityCoords(coords);

      // 2. Fetch Currency Rates (if international mode)
      if (currentMode === 'international') {
        await fetchExchangeRates(fromCurr);
      }

      // 3. Fetch Weather
      setWeatherLoading(true);
      setWeatherUnavailable(false);
      const daily = await fetchDateBasedWeatherApi(coords.lat, coords.lon, sDate, eDate);
      if (daily) {
        setWeatherDaily(daily);
        setWeatherUnavailable(false);
      } else {
        setWeatherDaily(null);
        setWeatherUnavailable(true);
      }
      setWeatherLoading(false);

      // 4. Fetch Accurate Tourist Attractions
      setAttractionsLoading(true);
      setAttractionsStatus('idle');
      const attrResult = await fetchAttractionsApi(city, coords);
      if (attrResult.error) {
        setAttractions([]);
        setAttractionsStatus('error');
      } else if (attrResult.empty || !attrResult.pages || attrResult.pages.length === 0) {
        setAttractions([]);
        setAttractionsStatus('empty');
      } else {
        setAttractions(attrResult.pages);
        setAttractionsStatus('loaded');
      }
      setAttractionsLoading(false);
    },
    [fetchExchangeRates, showToast]
  );

  const handleTravelSubmit = useCallback(
    async e => {
      e.preventDefault();

      if (new Date(startDate) > new Date(endDate)) {
        showToast('Start date cannot be after end date.', 'warning');
        return;
      }

      let resolvedCity = '';
      let queryContext = '';
      let targetFromCurr = calcFromCurr;

      if (mode === 'international') {
        const homeCountryObj = COUNTRIES_DATA.find(c => c.code === homeCountryCode);
        const destCountryObj = COUNTRIES_DATA.find(c => c.code === destCountryCode);
        const queryCity = intlDestCity.trim();

        resolvedCity = queryCity || destCountryObj.capital;
        queryContext = destCountryObj.name;
        setDestCountry(destCountryObj);

        if (homeCountryObj && destCountryObj) {
          targetFromCurr = homeCountryObj.currency;
          setCalcFromCurr(homeCountryObj.currency);
          setCalcToCurr(destCountryObj.currency);
        }
      } else {
        const queryCity = indiaDestCity.trim();
        resolvedCity = queryCity || 'Jaipur';
        queryContext = `${destState}, India`;
        setSubmittedDestState(destState);
      }

      setSubmittedMode(mode);
      setDestCity(resolvedCity);
      setSubmittedStartDate(startDate);
      setSubmittedEndDate(endDate);
      setDestinationTitle(`${resolvedCity}, ${queryContext}`);
      setShowDashboard(true);

      setTimeout(() => {
        if (dashboardRef && dashboardRef.current) {
          dashboardRef.current.scrollIntoView({ behavior: 'smooth' });
        }
      }, 0);

      await processDestinationData(
        resolvedCity,
        queryContext,
        mode,
        targetFromCurr,
        startDate,
        endDate
      );
    },
    [
      startDate,
      endDate,
      mode,
      homeCountryCode,
      destCountryCode,
      intlDestCity,
      indiaDestCity,
      destState,
      calcFromCurr,
      dashboardRef,
      processDestinationData,
      showToast
    ]
  );

  return {
    mode,
    homeCountryCode,
    setHomeCountryCode,
    destCountryCode,
    intlDestCity,
    setIntlDestCity,
    homeState,
    setHomeState,
    destState,
    indiaDestCity,
    setIndiaDestCity,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    calcAmount,
    setCalcAmount,
    calcFromCurr,
    setCalcFromCurr,
    calcToCurr,
    setCalcToCurr,
    exchangeRates,
    ratesOffline,
    showDashboard,
    submittedMode,
    destinationTitle,
    submittedStartDate,
    submittedEndDate,
    destCountry,
    submittedDestState,
    destCity,
    cityCoords,
    weatherDaily,
    weatherLoading,
    weatherUnavailable,
    attractions,
    attractionsLoading,
    attractionsStatus,
    switchTravelMode,
    onDestCountryChange,
    onDestStateChange,
    swapCurrencies,
    handleTravelSubmit
  };
}
