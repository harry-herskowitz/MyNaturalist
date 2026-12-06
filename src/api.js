// iNaturalist API client.
// api.inaturalist.org accepts cross-origin requests.

const BASE_URL = "https://api.inaturalist.org/v1";
const CACHE_TTL_MS = 10 * 60 * 1000;
const USERNAME_PATTERN = /^[A-Za-z0-9_-]{1,40}$/;

// Richmond, VA
export const DEFAULT_LOCATION = { lat: 37.5407, lng: -77.436 };

// Eastern Bluebird, used for the sample photo on the create page
export const BLUEBIRD_TAXON_ID = 12942;

// Per-visitor, in-memory cache
const cache = new Map();

export const isValidUsername = (name) => USERNAME_PATTERN.test(name);

function filterParams({ quality, category, origin }) {
  const params = {};
  if (quality && quality !== "any") params.quality_grade = quality;
  if (category) params.iconic_taxa = category;
  if (origin === "native") params.native = "true";
  if (origin === "introduced") params.introduced = "true";
  return params;
}

function toObservation(o) {
  const photo = o.photos[0];
  return {
    id: o.id,
    speciesName: o.taxon?.name ?? "Unknown species",
    commonName: o.taxon?.preferred_common_name ?? o.taxon?.name ?? "Unidentified",
    // Swap the 'square' thumbnail for the 'medium' (500px) image
    photoUrl: photo.url.replace("/square.", "/medium."),
    attribution: photo.attribution ?? "iNaturalist user",
    observedOn: o.observed_on ?? o.observed_on_string ?? "Unknown date",
  };
}

async function fetchJson(path, params, signal) {
  const query = params ? `?${params}` : "";
  const res = await fetch(`${BASE_URL}/${path}${query}`, { signal });
  if (!res.ok) {
    throw new Error(
      res.status === 429
        ? "iNaturalist is limiting requests right now. Wait a minute and try again."
        : `iNaturalist returned ${res.status}`
    );
  }
  return res.json();
}

async function fetchObservations(query, signal) {
  const params = new URLSearchParams({
    ...query,
    photos: "true",
    order: "desc",
    order_by: "created_at",
    per_page: "20",
  });

  const key = params.toString();
  const hit = cache.get(key);
  if (hit && hit.expires > Date.now()) return hit.value;

  const data = await fetchJson("observations", params, signal);
  const value = (data.results ?? [])
    .filter((o) => o.photos?.length > 0)
    .map(toObservation);

  cache.set(key, { value, expires: Date.now() + CACHE_TTL_MS });
  return value;
}

// Recent observations near a location
export function getNearbyObservations({ lat, lng, radius = 10, ...filters }, signal) {
  // Round to ~1 km so nearby positions share a cache entry
  const round = (n) => (Math.round(n * 100) / 100).toString();
  return fetchObservations(
    { lat: round(lat), lng: round(lng), radius: String(radius), ...filterParams(filters) },
    signal
  );
}

// Recent observations by one iNaturalist user (user_id accepts a username)
export function getUserObservations({ username, ...filters }, signal) {
  const name = username.trim();
  if (!isValidUsername(name)) return Promise.reject(new Error("Invalid username."));
  return fetchObservations({ user_id: name, ...filterParams(filters) }, signal);
}

// The default photo of a taxon, or null if it has none
export async function getTaxonPhoto(taxonId, signal) {
  const data = await fetchJson(`taxa/${taxonId}`, null, signal);
  const photo = data.results?.[0]?.default_photo;
  const url = photo?.medium_url ?? photo?.url?.replace("/square.", "/medium.");
  return url ? { url, attribution: photo.attribution ?? "" } : null;
}
