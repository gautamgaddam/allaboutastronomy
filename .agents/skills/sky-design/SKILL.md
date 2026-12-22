---
name: sky-design
description: Implement and verify shared themes, sky positions and motion in the astronomy site's Home, Galaxy Map and Anatomy pages.
---
# Astronomy interface and motion

Keep page surfaces, ink, actions and borders in src/theme.css. The telescope, lunar and WebGL displays use dark surrounds for contrast in both themes. Check the title, active control, keyboard focus, captions and collapsed phone navigation against their own surface. Night vision is a separate map control.

State the origin, epoch and units of each position. Astronomy Engine supplies vectors in AU. GeoVector uses Earth-centred equatorial J2000 axes, while Ecliptic converts to ecliptic coordinates of date. For the atlas use positive Y for ecliptic north and negative Z for increasing longitude from X. Use the same timestamp for labels and geometry. Keep observer-dependent azimuth and altitude in the observing map.

Distinguish a diagram clock from the observation clock. Give each motion a reference frame, time scale and citation. Never sum the magnitudes of heliocentric, Galactic and microwave background velocities. Label exaggerated sizes and model assumptions.

Use the browser scripts in scripts/anatomy-browser.mjs and scripts/sky-trails-browser.mjs for the affected routes. Check a shared hash, theme persistence, reduced motion and WebGL fallback. Verify build:pages links under the project base.
