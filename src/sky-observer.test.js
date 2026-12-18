import assert from "node:assert/strict";
import { Vector, RotateVector, HorizonFromVector } from "astronomy-engine";
import {
  horizontalCoordinates,
  horizonMatrix,
  solarSky,
  projectHorizontal,
  inverseHorizontal,
} from "./sky-observer.js";
const location = { lat: 17.385, lon: 78.4867 },
  time = Date.UTC(2026, 11, 12, 15),
  matrix = horizonMatrix(time, location);
for (let ra = 0; ra < 360; ra += 17)
  for (let dec = -80; dec <= 80; dec += 20) {
    const r = (ra * Math.PI) / 180,
      d = (dec * Math.PI) / 180;
    const v = new Vector(
      Math.cos(d) * Math.cos(r),
      Math.cos(d) * Math.sin(r),
      Math.sin(d),
      new Date(time),
    );
    const ref = HorizonFromVector(RotateVector({ rot: matrix }, v), "");
    const actual = horizontalCoordinates(ra, dec, matrix);
    assert(Math.abs(actual.alt - ref.lat) < 1e-8);
    assert(Math.abs(actual.az - ref.lon) < 1e-8);
  }
for (const az of [40, 90, 180, 220])
  for (const alt of [-10, 30, 70]) {
    const view = { az: 180, alt: 25, fov: 125 },
      p = projectHorizontal(az, alt, view, 1200, 800);
    if (!p) continue;
    const inverse = inverseHorizontal(p.x, p.y, view, 1200, 800);
    assert(Math.abs(inverse.alt - alt) < 1e-8);
    assert(Math.abs(inverse.az - az) < 1e-8);
  }
const bodies = solarSky(time, location);
assert.equal(bodies.length, 9);
assert(
  bodies.every(
    (b) =>
      Number.isFinite(b.ra) &&
      Number.isFinite(b.dec) &&
      b.distanceKm > 0 &&
      Number.isFinite(b.magnitude),
  ),
);
assert(bodies.find((b) => b.name === "Moon").distanceKm < 500000);
console.log(
  "PASS: 198 horizon transforms, projection round trips, and 9 ephemerides",
);
