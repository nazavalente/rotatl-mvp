function getTrustStatus(item) {
  return item?.verification?.status || (item?.sourceUrl ? 'public_source' : 'needs_local_check');
}

export function getTrustLabel(item, t) {
  const status = getTrustStatus(item);

  if (status === 'operator_verified') return t('operatorVerified');
  if (status === 'public_source_checked') return t('publicSourceChecked');
  if (status === 'public_source') return t('publicSource');
  return t('needsLocalCheck');
}

export function getTrustTone(item) {
  const status = getTrustStatus(item);

  if (status === 'operator_verified') return 'bg-emerald-50 text-emerald-700';
  if (status === 'public_source_checked') return 'bg-blue-50 text-blue-700';
  if (status === 'public_source') return 'bg-amber-50 text-amber-700';
  return 'bg-slate-100 text-slate-600';
}

/**
 * Returns `lastChecked` as display text (YYYY-MM-DD). Accepts a string, a
 * Date, or a Firestore Timestamp; rendering a Timestamp object directly
 * would crash React ("Objects are not valid as a React child").
 */
export function formatLastChecked(value) {
  if (!value) return '';
  if (typeof value === 'string') return value;

  const date = toDate(value);
  return date ? date.toISOString().slice(0, 10) : '';
}

/** Converts a Date, Firestore Timestamp, {seconds} object or date string to a Date (or null). */
export function toDate(value) {
  if (!value) return null;

  let date = null;
  if (value instanceof Date) date = value;
  else if (typeof value.toDate === 'function') date = value.toDate();
  else if (typeof value.seconds === 'number') date = new Date(value.seconds * 1000);
  else if (typeof value === 'string') date = new Date(value);

  return date && !Number.isNaN(date.getTime()) ? date : null;
}

export function getLocationAccuracy(item, t) {
  const accuracy = item?.verification?.locationAccuracy;

  if (accuracy === 'exact') return t('exactLocation');
  if (accuracy === 'approximate') return t('approximateLocation');
  return t('confirmLocation');
}
