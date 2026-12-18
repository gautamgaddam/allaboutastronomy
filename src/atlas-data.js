import images from "./galaxy-images.json" with { type: "json" };
import { galaxyFacts } from "./galaxy-facts.js";

export const CATALOG_SOURCE = "https://github.com/mattiaverga/OpenNGC";
export const COLORS = {
  galaxy: "#65dbf1",
  nebula: "#e69bc9",
  cluster: "#ffd391",
  planet: "#b9b0ff",
};
const featuredIds = [
  "NGC0224",
  "NGC0598",
  "LMC",
  "NGC5128",
  "NGC5194",
  "NGC4594",
  "NGC4486",
  "NGC1300",
];
export function enrichCatalog(objects) {
  const lmc = {
    id: "LMC",
    name: "Large Magellanic Cloud",
    ra: 80.89375,
    dec: -69.7561,
    category: "galaxy",
    type: "Dwarf galaxy",
    constellation: "Dor",
    magnitude: 0.29,
    band: "V",
    size: 646,
  };
  return [...objects, lmc].map((object) => {
    const featuredIndex = featuredIds.indexOf(object.id);
    if (featuredIndex < 0) return object;
    const oldIndex = featuredIndex + 1;
    return {
      ...object,
      ...images[oldIndex],
      ...galaxyFacts[oldIndex],
      featured: true,
    };
  });
}
export function cutoutUrl(object, survey = "CDS/P/DSS2/color") {
  const query = new URLSearchParams({
    hips: survey,
    width: 640,
    height: 440,
    projection: "TAN",
    fov: String(Math.min(12, Math.max(0.12, ((object.size || 8) / 60) * 1.8))),
    ra: String(object.ra),
    dec: String(object.dec),
    coordsys: "icrs",
    format: "jpg",
  });
  return `https://alasky.cds.unistra.fr/hips-image-services/hips2fits?${query}`;
}
export function objectTitle(object) {
  return object.messier ? `${object.messier} · ${object.name}` : object.name;
}
export function raHours(ra) {
  const hours = ra / 15;
  return `${Math.floor(hours)}h ${Math.floor((hours % 1) * 60)}m`;
}
export function wrapRa(ra) {
  return ((ra % 360) + 360) % 360;
}
export function skyProjection(object, view, width, height) {
  const delta = ((object.ra - view.ra + 540) % 360) - 180;
  if (view.fov < 45) {
    const rad = Math.PI / 180,
      ra = delta * rad,
      dec = object.dec * rad,
      centre = view.dec * rad;
    const cosine =
      Math.sin(centre) * Math.sin(dec) +
      Math.cos(centre) * Math.cos(dec) * Math.cos(ra);
    if (cosine <= 0) return { x: -10000, y: -10000 };
    const scale = width / (2 * Math.tan((view.fov * rad) / 2));
    return {
      x: width / 2 - (scale * Math.cos(dec) * Math.sin(ra)) / cosine,
      y:
        height / 2 -
        (scale *
          (Math.cos(centre) * Math.sin(dec) -
            Math.sin(centre) * Math.cos(dec) * Math.cos(ra))) /
          cosine,
    };
  }
  const pixels = width / view.fov;
  return {
    x: width / 2 - delta * pixels,
    y: height / 2 - (object.dec - view.dec) * pixels,
  };
}
export const planets = [
  {
    id: "mercury",
    name: "Mercury",
    au: 0.387,
    period: 88,
    diameter: 4879,
    gravity: 3.7,
    color: "#b4a292",
  },
  {
    id: "venus",
    name: "Venus",
    au: 0.723,
    period: 224.7,
    diameter: 12104,
    gravity: 8.9,
    color: "#e5be7c",
  },
  {
    id: "earth",
    name: "Earth",
    au: 1,
    period: 365.2,
    diameter: 12756,
    gravity: 9.8,
    color: "#54b9ec",
  },
  {
    id: "mars",
    name: "Mars",
    au: 1.524,
    period: 687,
    diameter: 6792,
    gravity: 3.7,
    color: "#e07e5e",
  },
  {
    id: "jupiter",
    name: "Jupiter",
    au: 5.204,
    period: 4331,
    diameter: 142984,
    gravity: 23.1,
    color: "#dbb18e",
  },
  {
    id: "saturn",
    name: "Saturn",
    au: 9.572,
    period: 10747,
    diameter: 120536,
    gravity: 9,
    color: "#e6d49e",
  },
  {
    id: "uranus",
    name: "Uranus",
    au: 19.16,
    period: 30589,
    diameter: 51118,
    gravity: 8.7,
    color: "#87e1de",
  },
  {
    id: "neptune",
    name: "Neptune",
    au: 30.18,
    period: 59800,
    diameter: 49528,
    gravity: 11,
    color: "#597ce6",
  },
].map((p) => ({
  ...p,
  category: "planet",
  type: "Planet",
  factsSource: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/",
}));

export function angularSeparation(a, b) {
  const rad = Math.PI / 180;
  const cosine =
    Math.sin(a.dec * rad) * Math.sin(b.dec * rad) +
    Math.cos(a.dec * rad) *
      Math.cos(b.dec * rad) *
      Math.cos((a.ra - b.ra) * rad);
  return Math.acos(Math.max(-1, Math.min(1, cosine))) / rad;
}
