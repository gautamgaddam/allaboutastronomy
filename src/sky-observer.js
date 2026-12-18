import {
  Observer,
  Rotation_EQJ_HOR,
  Equator,
  MoonPhase,
  Illumination,
  KM_PER_AU,
} from "astronomy-engine";

export const observerAt = (location) =>
  new Observer(location.lat, location.lon, location.height || 0);
export function horizontalCoordinates(ra, dec, matrix) {
  const rad = Math.PI / 180,
    r = ra * rad,
    d = dec * rad;
  const x = Math.cos(d) * Math.cos(r),
    y = Math.cos(d) * Math.sin(r),
    z = Math.sin(d);
  const north = matrix[0][0] * x + matrix[1][0] * y + matrix[2][0] * z;
  const west = matrix[0][1] * x + matrix[1][1] * y + matrix[2][1] * z;
  const up = matrix[0][2] * x + matrix[1][2] * y + matrix[2][2] * z;
  return {
    az: (((Math.atan2(-west, north) / rad) % 360) + 360) % 360,
    alt: Math.asin(Math.max(-1, Math.min(1, up))) / rad,
  };
}
export function horizonMatrix(time, location) {
  return Rotation_EQJ_HOR(new Date(time), observerAt(location)).rot;
}
export function solarSky(time, location) {
  const date = new Date(time),
    observer = observerAt(location);
  const colors = {
    Sun: "#ffe7a5",
    Moon: "#e4e9ef",
    Mercury: "#b7aaa0",
    Venus: "#fff1d0",
    Mars: "#f5ac85",
    Jupiter: "#f2d1a5",
    Saturn: "#dfcc9e",
    Uranus: "#a3dce1",
    Neptune: "#80a6ed",
  };
  return Object.entries(colors).map(([name, color]) => {
    const equator = Equator(name, date, observer, false, true);
    const light = Illumination(name, date);
    return {
      id: "sky-" + name.toLowerCase(),
      name,
      category: "planet",
      type:
        name === "Sun"
          ? "Star"
          : name === "Moon"
            ? "Natural satellite"
            : "Planet",
      ra: equator.ra * 15,
      dec: equator.dec,
      distanceAu: equator.dist,
      distanceKm: equator.dist * KM_PER_AU,
      magnitude: light.mag,
      band: "V",
      color,
      phase: name === "Moon" ? MoonPhase(date) : null,
      factsSource: "https://github.com/cosinekitty/astronomy",
      ephemeris: true,
    };
  });
}
export function projectHorizontal(az, alt, view, width, height) {
  const rad = Math.PI / 180,
    lon = (((az - view.az + 540) % 360) - 180) * rad,
    lat = alt * rad,
    centre = view.alt * rad;
  const cosc =
    Math.sin(centre) * Math.sin(lat) +
    Math.cos(centre) * Math.cos(lat) * Math.cos(lon);
  if (cosc < -0.75) return null;
  const scale = width / (4 * Math.tan((view.fov * rad) / 4));
  const factor = 2 / (1 + cosc);
  return {
    x: width / 2 + scale * factor * Math.cos(lat) * Math.sin(lon),
    y:
      height / 2 -
      scale *
        factor *
        (Math.cos(centre) * Math.sin(lat) -
          Math.sin(centre) * Math.cos(lat) * Math.cos(lon)),
  };
}
export function inverseHorizontal(x, y, view, width, height) {
  const rad = Math.PI / 180,
    scale = width / (4 * Math.tan((view.fov * rad) / 4));
  const px = (x - width / 2) / scale,
    py = (height / 2 - y) / scale,
    rho = Math.hypot(px, py),
    c = 2 * Math.atan(rho / 2),
    lat0 = view.alt * rad;
  if (rho < 1e-8) return { az: view.az, alt: view.alt };
  const alt = Math.asin(
    Math.cos(c) * Math.sin(lat0) + (py * Math.sin(c) * Math.cos(lat0)) / rho,
  );
  const az =
    view.az * rad +
    Math.atan2(
      px * Math.sin(c),
      rho * Math.cos(lat0) * Math.cos(c) - py * Math.sin(lat0) * Math.sin(c),
    );
  return { az: (((az / rad) % 360) + 360) % 360, alt: alt / rad };
}
