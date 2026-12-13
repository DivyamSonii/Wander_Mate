import { CURATED_LANDMARKS } from '../assets/travelData';
import { isExcludedArticle } from '../utils/attractionUtils';

async function fetchAttractionsByTitles(titles) {
  try {
    const detailsUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts|pageimages|coordinates&titles=${encodeURIComponent(titles)}&exintro&explaintext&exchars=200&piprop=thumbnail&pithumbsize=500&format=json&origin=*`;
    const res = await fetch(detailsUrl);

    if (res.ok) {
      const data = await res.json();
      return { pages: Object.values(data.query.pages), error: false };
    }
  } catch (err) {
    console.warn('Fetch by titles error:', err);
  }

  return { pages: [], error: true };
}

async function fetchAttractionsByPageIds(pageIds) {
  try {
    const detailsUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts|pageimages|coordinates&pageids=${pageIds}&exintro&explaintext&exchars=200&piprop=thumbnail&pithumbsize=500&format=json&origin=*`;
    const res = await fetch(detailsUrl);

    if (res.ok) {
      const data = await res.json();
      return { pages: Object.values(data.query.pages), error: false };
    }
  } catch (err) {
    console.warn('Fetch by pageids error:', err);
  }

  return { pages: [], error: true };
}

export async function fetchAttractionsApi(city, cityCoords) {
  // Check if city exists in our curated landmarks dataset
  const curatedKey = Object.keys(CURATED_LANDMARKS).find(
    k => k.toLowerCase() === city.toLowerCase()
  );

  if (curatedKey) {
    const titlesList = CURATED_LANDMARKS[curatedKey].join('|');
    return fetchAttractionsByTitles(titlesList);
  }

  // Tier 2: Wikipedia Geosearch API (Coordinate-based) - Finds real physical places within 15km
  const { lat, lon } = cityCoords;
  try {
    const geoUrl = `https://en.wikipedia.org/w/api.php?action=query&list=geosearch&gscoord=${lat}|${lon}&gsradius=15000&gslimit=12&format=json&origin=*`;
    const geoRes = await fetch(geoUrl);

    if (geoRes.ok) {
      const geoData = await geoRes.json();
      if (geoData.query && geoData.query.geosearch && geoData.query.geosearch.length > 0) {
        const filteredList = geoData.query.geosearch
          .filter(item => !isExcludedArticle(item.title))
          .slice(0, 6)
          .map(item => item.pageid)
          .join('|');

        if (filteredList) {
          return fetchAttractionsByPageIds(filteredList);
        }
      }
    }
  } catch (err) {
    console.warn('Geosearch API error:', err);
  }

  // Tier 3: Targeted Search Fallback
  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(city + ' landmark OR monument OR museum OR palace OR temple')}&format=json&origin=*&srlimit=8`;
    const searchRes = await fetch(searchUrl);

    if (searchRes.ok) {
      const searchData = await searchRes.json();
      if (searchData.query && searchData.query.search && searchData.query.search.length > 0) {
        const pageIds = searchData.query.search
          .filter(item => !isExcludedArticle(item.title))
          .slice(0, 6)
          .map(item => item.pageid)
          .join('|');

        if (pageIds) {
          return fetchAttractionsByPageIds(pageIds);
        }
      }
    }
  } catch (err) {
    console.warn('Search fallback error:', err);
  }

  return { pages: [], error: false, empty: true };
}
