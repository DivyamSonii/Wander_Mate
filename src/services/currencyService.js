export async function fetchExchangeRatesApi(fromCurr) {
  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${fromCurr}`);
    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch (err) {
    console.error('Exchange rate fetch error:', err);
  }
  return null;
}
