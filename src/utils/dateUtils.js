export function formatDateISO(dateObj) {
  return dateObj.toISOString().split('T')[0];
}

export function getDefaultDateRange() {
  const today = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 5);

  return {
    startDate: formatDateISO(today),
    endDate: formatDateISO(nextWeek)
  };
}

export function formatDisplayDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}
