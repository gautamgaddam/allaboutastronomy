import { useEffect, useState } from "react";

export const observingPlaces = [
  { label: "Hyderabad, India", lat: 17.385, lon: 78.4867 },
  { label: "Bengaluru, India", lat: 12.9716, lon: 77.5946 },
  { label: "London, UK", lat: 51.5074, lon: -0.1278 },
  { label: "New York, USA", lat: 40.7128, lon: -74.006 },
  { label: "Sydney, Australia", lat: -33.8688, lon: 151.2093 },
  { label: "Cape Town, South Africa", lat: -33.9249, lon: 18.4241 },
  { label: "Mauna Kea, Hawaii", lat: 19.8207, lon: -155.4681 },
];
export function LocationPanel({ value, onChange, onClose }) {
  const [lat, setLat] = useState(value.lat),
    [lon, setLon] = useState(value.lon),
    [label, setLabel] = useState(value.label),
    [error, setError] = useState("");
  function apply(event) {
    event.preventDefault();
    const latitude = Number(lat),
      longitude = Number(lon);
    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      Math.abs(latitude) > 90 ||
      Math.abs(longitude) > 180
    ) {
      setError("Enter latitude −90 to 90 and longitude −180 to 180.");
      return;
    }
    onChange({
      label: label || "Custom observing site",
      lat: latitude,
      lon: longitude,
    });
    onClose();
  }
  function locate() {
    setError("Requesting browser location…");
    if (!navigator.geolocation) {
      setError("Location is unavailable. Enter coordinates instead.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => {
        onChange({
          label: "My observing site",
          lat: p.coords.latitude,
          lon: p.coords.longitude,
        });
        onClose();
      },
      () =>
        setError(
          "Location access was unavailable. Choose a city or enter coordinates.",
        ),
      { timeout: 15000, maximumAge: 300000 },
    );
  }
  return (
    <section
      className="observing-panel"
      role="dialog"
      aria-label="Observing location"
    >
      <div className="rail-title">
        <h2>Observing location</h2>
        <button onClick={onClose} aria-label="Close location">
          ×
        </button>
      </div>
      <p>Set the viewpoint for the horizon, planets, and target visibility.</p>
      <div className="place-presets">
        {observingPlaces.map((place) => (
          <button
            key={place.label}
            onClick={() => {
              onChange(place);
              onClose();
            }}
          >
            {place.label}
          </button>
        ))}
      </div>
      <form onSubmit={apply}>
        <label>
          Site name
          <input value={label} onChange={(e) => setLabel(e.target.value)} />
        </label>
        <div className="coordinate-fields">
          <label>
            Latitude
            <input
              type="number"
              step="any"
              min="-90"
              max="90"
              required
              value={lat}
              onChange={(e) => setLat(e.target.value)}
            />
          </label>
          <label>
            Longitude
            <input
              type="number"
              step="any"
              min="-180"
              max="180"
              required
              value={lon}
              onChange={(e) => setLon(e.target.value)}
            />
          </label>
        </div>
        <button className="solid-action" type="submit">
          Apply coordinates
        </button>
      </form>
      <button className="text-action" onClick={locate}>
        Use my browser location
      </button>
      {error && <p role="status">{error}</p>}
      <small>
        Your coordinates are used in this browser. Location access starts only
        when you choose it.
      </small>
    </section>
  );
}
export function TimePanel({ time, rate, onTime, onRate, onClose }) {
  const [value, setValue] = useState(new Date(time).toISOString().slice(0, 16));
  useEffect(() => {
    setValue(new Date(time).toISOString().slice(0, 16));
  }, [Math.floor(time / 60000)]);
  function change(value) {
    setValue(value);
    const next = new Date(`${value}Z`).getTime();
    if (
      Number.isFinite(next) &&
      next >= Date.UTC(1900, 0, 1) &&
      next < Date.UTC(2101, 0, 1)
    ) {
      onTime(next);
      onRate(0);
    }
  }
  return (
    <section
      className="observing-panel time-panel"
      role="dialog"
      aria-label="Date and time"
    >
      <div className="rail-title">
        <h2>Date & time</h2>
        <button onClick={onClose} aria-label="Close time controls">
          ×
        </button>
      </div>
      <label>
        Observation time · UTC
        <input
          type="datetime-local"
          min="1900-01-01T00:00"
          max="2100-12-31T23:59"
          value={value}
          onChange={(e) => change(e.target.value)}
        />
      </label>
      <div className="time-step">
        <button
          onClick={() => {
            onTime(time - 3600000);
            onRate(0);
          }}
        >
          −1 hour
        </button>
        <button
          onClick={() => {
            onTime(Date.now());
            onRate(1);
          }}
        >
          Now
        </button>
        <button
          onClick={() => {
            onTime(time + 3600000);
            onRate(0);
          }}
        >
          +1 hour
        </button>
      </div>
      <label>
        Time flow
        <select value={rate} onChange={(e) => onRate(Number(e.target.value))}>
          <option value="-3600">Backward · 1 hour / second</option>
          <option value="-60">Backward · 1 minute / second</option>
          <option value="0">Paused</option>
          <option value="1">Real time</option>
          <option value="60">1 minute / second</option>
          <option value="3600">1 hour / second</option>
        </select>
      </label>
      <label>
        Time of day · UTC
        <input
          aria-label="Observation hour"
          type="range"
          min="0"
          max="1439"
          step="1"
          value={
            new Date(time).getUTCHours() * 60 + new Date(time).getUTCMinutes()
          }
          onChange={(e) => {
            const date = new Date(time);
            date.setUTCHours(0, Number(e.target.value), 0, 0);
            onTime(date.getTime());
            onRate(0);
          }}
        />
      </label>
      <small>
        Times are displayed in UTC so the chosen city and device timezone cannot
        be confused.
      </small>
    </section>
  );
}
export function Icon({ name }) {
  const paths = {
    layers: "M4 8l8-5 8 5-8 5-8-5zm0 5l8 5 8-5M4 18l8 5 8-5",
    constellations: "M4 17l5-12 6 9 5-6M3 17h2M8 5h2M14 14h2M19 8h2",
    grid: "M4 4h16v16H4zM4 12h16M12 4v16",
    ground: "M3 17l5-8 4 5 4-8 5 11M3 19h18",
    sun: "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 2v2M12 20v2M2 12h2M20 12h2M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
    fullscreen: "M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5",
    location:
      "M12 3a7 7 0 0 0-7 7c0 5 7 11 7 11s7-6 7-11a7 7 0 0 0-7-7zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
    clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m0 4v5l4 2",
    catalog: "M5 4h14v16H5zM8 8h8M8 12h8M8 16h5",
    star: "M12 3l3 6 6 1-4 5 1 7-6-3-6 3 1-7-4-5 6-1z",
    compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m4 5-2 6-6 2 2-6 6-2",
    close: "M5 5l14 14M5 19L19 5",
    info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m0 7v7m0-10v1",
  };
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || paths.star} />
    </svg>
  );
}
