export async function fetchDateBasedWeatherApi(lat, lon, startDate, endDate) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,windspeed_10m_max&start_date=${startDate}&end_date=${endDate}&timezone=auto`;
    const res = await fetch(url);

    if (res.ok) {
      const data = await res.json();
      if (data.daily && data.daily.time && data.daily.time.length > 0) {
        return data.daily;
      }
    }
  } catch (err) {
    console.warn('Weather forecast fetch error:', err);
  }

  return null;
}
