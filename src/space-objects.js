import { json2satrec, propagate } from "satellite.js";

const CACHE_TTL = 6 * 60 * 60 * 1000;
const inMemoryCache = new Map();
const fallbackFiles = { active: "active", launches: "active", debris: "debris", rockets: "rockets" };
function indexedCache(mode, value, key = "active") {
  if (!globalThis.indexedDB) return Promise.resolve(null);
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("cosmic-atlas-orbits", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("feeds");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result,
        store = db.transaction("feeds", mode).objectStore("feeds"),
        request = mode === "readonly" ? store.get(key) : store.put(value, key);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
      request.transaction?.addEventListener("complete", () => db.close(), { once: true });
    };
  });
}
const FEEDS = {
  active: "https://celestrak.org/NORAD/elements/gp.php?GROUP=ACTIVE&FORMAT=JSON",
  launches:
    "https://celestrak.org/NORAD/elements/gp.php?GROUP=LAST-30-DAYS&FORMAT=JSON",
  decaying:
    "https://celestrak.org/NORAD/elements/gp.php?SPECIAL=DECAYING&FORMAT=JSON",
  debris: "https://celestrak.org/NORAD/elements/gp.php?NAME=DEB&FORMAT=JSON",
  rockets: "https://celestrak.org/NORAD/elements/gp.php?NAME=R%2FB&FORMAT=JSON",
};
const SATCAT_FEEDS = {
  active: "https://celestrak.org/satcat/records.php?GROUP=ACTIVE&FORMAT=JSON",
  launches: "https://celestrak.org/satcat/records.php?GROUP=LAST-30-DAYS&FORMAT=JSON",
  debris: "https://celestrak.org/satcat/records.php?NAME=DEB&FORMAT=JSON&ONORBIT=1",
  rockets: "https://celestrak.org/satcat/records.php?NAME=R%2FB&FORMAT=JSON&ONORBIT=1",
};
export async function fetchOrbitalObjects(feed = "active", forceRefresh = false) {
  let cached = inMemoryCache.get(feed);
  if (!cached) {
    try {
      cached = await indexedCache("readonly", undefined, feed);
      if (cached) inMemoryCache.set(feed, cached);
    } catch {
      // Ignore stale or malformed local cache and fetch a fresh catalogue.
    }
  }
  if (!forceRefresh && cached?.data?.length && Date.now() - cached.savedAt < CACHE_TTL)
    return { data: prepareRecords(cached.data), fetchedAt: cached.savedAt, cached: true };
  try {
    const requests = [fetch(FEEDS[feed], { signal: AbortSignal.timeout(8000) })];
    if (SATCAT_FEEDS[feed])
      requests.push(fetch(SATCAT_FEEDS[feed], { signal: AbortSignal.timeout(8000) }));
    const responses = await Promise.all(requests);
    if (responses.some((response) => !response.ok)) {
      const errors = await Promise.all(
        responses.map((response) => response.ok ? "" : response.text()),
      );
      const unchanged = responses.some((response, index) =>
        response.status === 403 && /not updated since your last successful download/i.test(errors[index]),
      );
      if (!unchanged) throw new Error("Orbital catalogue unavailable");
      if (cached?.data?.length)
        return { data: prepareRecords(cached.data), fetchedAt: cached.savedAt, cached: true };
      return await loadFallback(feed);
    }
    const data = await responses[0].json();
    if (!Array.isArray(data)) throw new Error("Unexpected orbital catalogue format");
    if (responses[1]) {
      const satcat = await responses[1].json(),
        byCatalogId = new Map(
          satcat.map((item) => [String(item.NORAD_CAT_ID), item]),
        );
      for (const object of data) {
        const metadata = byCatalogId.get(String(object.NORAD_CAT_ID));
        if (metadata) {
          object.OBJECT_TYPE = metadata.OBJECT_TYPE;
          object.OPS_STATUS_CODE = metadata.OPS_STATUS_CODE;
          object.LAUNCH_DATE = metadata.LAUNCH_DATE;
        }
      }
    }
    const fetchedAt = Date.now();
    inMemoryCache.set(feed, { savedAt: fetchedAt, data });
    try {
      await indexedCache("readwrite", { savedAt: fetchedAt, data }, feed);
    } catch {
      // The current catalogue remains available when browser storage is full.
    }
    return { data: prepareRecords(data), fetchedAt, cached: false };
  } catch {
    if (cached?.data?.length)
      return { data: prepareRecords(cached.data), fetchedAt: cached.savedAt, cached: true };
    return loadFallback(feed);
  }
}

async function loadFallback(feed) {
  const name = fallbackFiles[feed];
  if (!name) throw new Error("Orbital catalogue unavailable");
  const response = await fetch(`${import.meta.env.BASE_URL}earth-orbit-fallback/${name}.json`);
  if (!response.ok) throw new Error("Orbital fallback snapshot unavailable");
  const snapshot = await response.json();
  let data = snapshot.data;
  if (feed === "launches") {
    const cutoff = Date.now() - 30 * 86400000;
    data = data.filter((object) => {
      const launch = Date.parse(object.LAUNCH_DATE || "");
      return Number.isFinite(launch) && launch >= cutoff;
    });
  }
  return {
    data: prepareRecords(data),
    fetchedAt: Date.parse(snapshot.fetchedAt),
    cached: false,
    fallback: true,
  };
}

function prepareRecords(objects) {
  return objects.map((object) => {
    try {
      Object.defineProperty(object, "_satrec", {
        value: json2satrec(object),
        enumerable: false,
        configurable: true,
      });
    } catch {
      // Propagation skips invalid element sets.
    }
    return object;
  });
}

export function propagateOrbitalObjects(objects, date) {
  const positions = [];
  for (const object of objects) {
    try {
      const satrec = object._satrec || json2satrec(object);
      const state = propagate(satrec, date);
      if (!state.position || typeof state.position === "string") continue;
      positions.push({
        object,
        x: state.position.x,
        y: state.position.y,
        z: state.position.z,
        speed: state.velocity ? Math.hypot(state.velocity.x, state.velocity.y, state.velocity.z) : null,
      });
    } catch {
      // Skip malformed or expired element sets without blocking the catalogue.
    }
  }
  return positions;
}

export function elementEpoch(value) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? null : date;
}

export function objectType(object, feed = "active") {
  const type = String(object.OBJECT_TYPE || "").toUpperCase();
  if (type === "R/B" || type.includes("ROCKET")) return "Rocket body";
  if (type === "DEB" || type.includes("DEBRIS")) return "Debris";
  if (type === "PAY" || type.includes("PAYLOAD")) return "Satellite";
  if (type === "UNK") return "Other";
  const name = String(object.OBJECT_NAME || "").toUpperCase();
  if (feed === "rockets") return "Rocket body";
  if (feed === "debris") return "Debris";
  if (/\bR\/B\b|ROCKET/.test(name)) return "Rocket body";
  if (/\bDEB\b|DEBRIS/.test(name)) return "Debris";
  if (feed === "active" || feed === "launches") return "Satellite";
  return "Other";
}
