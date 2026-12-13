export async function fetchCityCoordinates(city, context) {
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );
    if (response.ok) {
      const data = await response.json();
      if (data && data.results && data.results.length > 0) {
        const item = data.results[0];
        return {
          lat: parseFloat(item.latitude),
          lon: parseFloat(item.longitude),
          displayName: `${item.name}, ${item.country || context}`
        };
      }
    }
  } catch (err) {
    console.warn('Open-Meteo geocoding error:', err);
  }

  return {
    lat: 48.8566,
    lon: 2.3522,
    displayName: `${city}, ${context}`
  };
}
