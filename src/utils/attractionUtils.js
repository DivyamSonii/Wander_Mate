export function isExcludedArticle(title) {
  const lower = title.toLowerCase();
  const badKeywords = [
    'list of',
    'demographics of',
    'geography of',
    'economy of',
    'history of',
    'timeline of',
    'transport in',
    'climate of',
    'district',
    'subdivision'
  ];
  return badKeywords.some(kw => lower.includes(kw));
}

export function getAttractionCategoryTag(title) {
  const lower = title.toLowerCase();
  if (lower.includes('museum') || lower.includes('gallery')) {
    return { icon: 'fa-solid fa-building-columns', label: 'Museum / Gallery' };
  }
  if (
    lower.includes('temple') ||
    lower.includes('church') ||
    lower.includes('cathedral') ||
    lower.includes('mosque') ||
    lower.includes('basilica')
  ) {
    return { icon: 'fa-solid fa-place-of-worship', label: 'Religious & Spiritual Site' };
  }
  if (
    lower.includes('fort') ||
    lower.includes('palace') ||
    lower.includes('castle') ||
    lower.includes('tower')
  ) {
    return { icon: 'fa-solid fa-chess-rook', label: 'Historic Fort & Palace' };
  }
  if (
    lower.includes('park') ||
    lower.includes('garden') ||
    lower.includes('beach') ||
    lower.includes('lake') ||
    lower.includes('falls')
  ) {
    return { icon: 'fa-solid fa-tree', label: 'Nature & Outdoors' };
  }
  return { icon: 'fa-solid fa-star', label: 'Must-Visit Landmark' };
}
