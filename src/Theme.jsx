import { useState, useEffect } from "react";
import "./theme.css";
export default function Theme() {
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem("aaa-theme") === "light";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    const theme = light ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("aaa-theme", theme);
    } catch {}
  }, [light]);
  const label = "Switch to " + (light ? "dark" : "light") + " mode";
  return (
    <button
      type="button"
      className="theme-switch"
      title={label}
      aria-label={label}
      onClick={() => setLight(!light)}
    >
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {light ? (
          <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1" />
          </>
        )}
      </svg>
    </button>
  );
}
