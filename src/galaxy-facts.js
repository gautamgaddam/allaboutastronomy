const messier = number => `https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-${number}/`;

export const galaxyFacts = [
  { distanceLy: 26000, distanceLabel: 'Earth to galactic centre', type: 'Barred spiral', constellation: 'Centre in Sagittarius', fact: 'Earth and the Sun are inside the Milky Way.', factsSource: 'https://science.nasa.gov/asset/hubble/milky-way-bulge/' },
  { distanceLy: 2500000, type: 'Spiral', constellation: 'Andromeda', magnitude: '3.1', fact: 'The nearest major galaxy to our Milky Way.', factsSource: messier(31) },
  { distanceLy: 3000000, type: 'Spiral', constellation: 'Triangulum', magnitude: '5.7', fact: 'The third-largest galaxy in the Local Group.', factsSource: messier(33) },
  { distanceLy: 160000, type: 'Dwarf galaxy', constellation: 'Dorado', fact: 'A Milky Way satellite containing the Tarantula Nebula.', factsSource: 'https://science.nasa.gov/image-article/apod-2023-september-7-the-large-cloud-of-magellan/' },
  { distanceLy: 11000000, type: 'Peculiar elliptical / active', constellation: 'Centaurus', fact: 'Its central active nucleus is powered by a supermassive black hole.', factsSource: 'https://science.nasa.gov/asset/hubble/active-galaxy-centaurus-a/' },
  { distanceLy: 31000000, type: 'Spiral', constellation: 'Canes Venatici', fact: 'Its spiral arms host ongoing star formation.', factsSource: messier(51) },
  { distanceLy: 28000000, type: 'Galaxy with prominent dust lane', constellation: 'Virgo', fact: 'Its dark dust lane gives the galaxy its distinctive silhouette.', factsSource: messier(104) },
  { distanceLy: 54000000, type: 'Elliptical', constellation: 'Virgo', fact: 'A giant galaxy with a central supermassive black hole and thousands of globular clusters.', factsSource: messier(87) },
  { distanceLy: 69000000, type: 'Barred spiral', constellation: 'Eridanus', fact: 'Its spiral arms extend from a prominent central bar.', factsSource: 'https://science.nasa.gov/asset/hubble/spiral-galaxy-ngc-1300/' },
];

export function formatDistance(lightYears, unit) {
  const value = unit === 'pc' ? lightYears / 3.26156 : unit === 'km' ? lightYears * 9.4607304725808e12 : lightYears;
  const suffix = { ly: 'light-years', pc: 'parsecs', km: 'km' }[unit];
  const number = unit === 'km' ? value.toExponential(2) : new Intl.NumberFormat('en', { maximumSignificantDigits: 3 }).format(value);
  return `≈ ${number} ${suffix}`;
}
