export function getWeatherConditionInfo(code) {
  if (code === 0) return { label: 'Clear Sky', icon: 'fa-solid fa-sun' };
  if (code >= 1 && code <= 3) return { label: 'Partly Cloudy', icon: 'fa-solid fa-cloud-sun' };
  if (code >= 45 && code <= 48) return { label: 'Foggy', icon: 'fa-solid fa-smog' };
  if (code >= 51 && code <= 67) return { label: 'Rainy Drizzle', icon: 'fa-solid fa-cloud-rain' };
  if (code >= 71 && code <= 77) return { label: 'Snowy', icon: 'fa-regular fa-snowflake' };
  if (code >= 80 && code <= 82) return { label: 'Heavy Showers', icon: 'fa-solid fa-cloud-showers-heavy' };
  if (code >= 95) return { label: 'Thunderstorm', icon: 'fa-solid fa-cloud-bolt' };
  return { label: 'Mild / Clear', icon: 'fa-solid fa-cloud' };
}
