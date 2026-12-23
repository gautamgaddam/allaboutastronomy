import React from 'react';

const paths = {
  camera: 'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  pause: 'M8 5v14M16 5v14',
  fire: 'M12 1v6m0 10v6M1 12h6m10 0h6M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M11 12h2',
  boost: 'M4 19l8-6 8 6M4 11l8-6 8 6',
  brake: 'M4 4q-6 8 0 16M20 4q6 8 0 16M12 8v5m0 3v.2M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
  cruise: 'M3 19a10 10 0 1 1 18 0M12 15l5-7M10 16h4M4 11l2 1M12 5v2M18 12l2-1',
  left: 'M12 5l-7 7 7 7m7-14-7 7 7 7',
  right: 'M5 5l7 7-7 7m7-14 7 7-7 7',
  drift: 'M3 21C20 14 0 10 12 3M11 21C28 14 9 10 21 3m-6 0h6v6',
  resume: 'M6 4l13 8-13 8z',
  home: 'M2 20V9l10-6 10 6v11H2M7 20v-8h10v8',
  rules: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  settings: 'M3 7h5m4 0h9M3 17h10m4 0h4M8 4h4v6H8zM13 14h4v6h-4z',
};
export function Glyph({name}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'pause' ? 4 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
