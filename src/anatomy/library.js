import { extraChapters, references } from "./expansion.js";
import { experiment, profiles, sampleDepth } from "./experiments.js";
import { planets } from "../atlas-data.js";

const nasa = "https://science.nasa.gov/";
export const reviewed = "2026-12-22";
export const sources = {
  ...references,
  cosmos: ["NASA · Big Bang Q&A", nasa + "mission/webb/big-bang-q-and-a/"],
  history: [
    "NASA · Cosmic history",
    nasa +
      "mission/hubble/science/science-behind-the-discoveries/hubble-big-bang/",
  ],
  budget: ["NASA · Universe glossary", nasa + "universe/glossary/"],
  galaxies: ["NASA · Galaxies", nasa + "universe/galaxies/"],
  wavelengths: [
    "NASA · The Milky Way in infrared",
    nasa + "asset/webb/infrared-universe-multiwavelength-milky-way-center/",
  ],
  types: ["NASA · Galaxy types", nasa + "universe/galaxies/types/"],
  system: ["NASA · Solar system", nasa + "solar-system/solar-system-facts/"],
  planets: ["NASA · Planets", nasa + "solar-system/planets/"],
  transport: [
    "NASA Marshall · The solar interior",
    "https://solarscience.msfc.nasa.gov/interior.shtml",
  ],
  solarLayers: [
    "ESA · Anatomy of our Sun",
    "https://www.esa.int/media/anatomy-of-our-sun",
  ],
  sun: ["NASA · Our Sun", nasa + "sun/facts/"],
  earth: [
    "USGS · Inside the Earth",
    "https://pubs.usgs.gov/gip/dynamic/inside.html",
  ],
  waves: [
    "USGS · Seismic evidence",
    "https://www.usgs.gov/faqs/are-tectonic-plates-floating-magma",
  ],
  magnetic: ["NASA · Earth facts", nasa + "earth/facts/"],
};
export const research = [
  {
    chapter: "sun",
    date: "2025",
    title: "A view over the solar south pole",
    text: "By flying out of the plane of the planets, Solar Orbiter saw patches of opposite magnetic polarity near the south pole during a period of high solar activity.",
    url: "https://www.esa.int/media/solar-orbiter-gets-world-first-views-of-the-sun-s-south-pole",
  },
  {
    chapter: "cosmic-web",
    date: "2026-11-12",
    title: "Mapping the web with Euclid",
    text: "ESA released observations of over 900 million galaxies. Their distribution helps trace structure. The apparent bending of their light also lets astronomers investigate mass they cannot see.",
    url: "https://www.esa.int/articles/about-us/directorates/science/euclid/euclid-lays-the-foundation-for-its-best-ever-3d-map-of-the-universe",
  },
  {
    chapter: "galaxies",
    date: "2026-01-28",
    title: "Webb identifies MoM-z14",
    text: "Spectroscopy confirmed a galaxy shining very early in cosmic history. Finding bright galaxies so early challenges models of how quickly stars formed.",
    url:
      nasa +
      "missions/webb/nasa-webb-pushes-boundaries-of-observable-universe-closer-to-big-bang/",
  },
  {
    chapter: "galaxies",
    date: "2026-12-18",
    title: "Possible first-generation stars in Hebe",
    text: "Webb found signs of extremely low heavy-element abundances. The stars could belong to the earliest generation. That interpretation remains tentative.",
    url:
      nasa +
      "missions/webb/evidence-stacks-up-nasas-webb-details-some-of-first-stars-to-form/",
  },
  {
    chapter: "solar-system",
    date: "2025",
    title: "Marsquakes reveal a patchy mantle",
    text: "Seismic waves recorded by InSight scattered inside Mars. Researchers interpret the pattern as evidence that ancient impacts left fragments buried in the mantle.",
    url: "https://www.nasa.gov/missions/insight/nasa-marsquake-data-reveals-lumpy-nature-of-red-planets-interior/",
  },
];
export const historyStops = [
  [
    "Early universe",
    "Space expanded everywhere from a hot, dense state. There was no central explosion.",
  ],
  [
    "380,000 years",
    "Atoms formed and light could travel freely. We still detect this light as the cosmic microwave background.",
  ],
  [
    "First few hundred million years",
    "Gravity drew gas into dense regions where the first stars lit up and young galaxies grew.",
  ],
  [
    "Today · about 13.8 billion years",
    "Galaxies trace a vast network. Looking farther away shows us progressively earlier times because light takes time to reach us.",
  ],
];
function feature(id, name, text, confidence = "Observed") {
  return { id, name, text, confidence };
}
function shell(
  id,
  name,
  text,
  radius,
  color,
  measurement,
  confidence = "Inferred",
) {
  return { ...feature(id, name, text, confidence), radius, color, measurement };
}
const interiors = {
  cutaway: "Cutaway",
  scan: "Depth scan",
  exterior: "Exterior",
  exploded: "Exploded",
  isolate: "Isolate",
};
export const chapters = [
  {
    id: "cosmic-web",
    title: "The cosmic web",
    question: "Why do galaxies gather in threads?",
    scale: "Millions of light-years",
    views: {
      structure: "Galaxies",
      matter: "Dark matter",
      timeline: "History",
    },
    note: "Illustrative volume · no central point",
    sources: ["cosmos", "history", "budget", "galaxies"],
    evidence:
      "Astronomers measure galaxy positions and estimate distances from redshifts. Gravitational lensing reveals additional mass through the way it bends light. The simulated pattern here illustrates those findings.",
    parts: [
      feature(
        "filament",
        "Filaments",
        "Gravity amplified tiny differences in the density of the early universe. Long threads of matter grew between clusters, drawing in gas and galaxies.",
      ),
      feature(
        "cluster",
        "Clusters",
        "Where filaments meet, gravity binds groups of galaxies, hot gas and dark matter into enormous structures.",
      ),
      feature(
        "void",
        "Voids",
        "These enormous regions contain relatively few galaxies. Matter flowed toward denser surroundings over billions of years.",
      ),
      feature(
        "wall",
        "Walls",
        "Broad sheets of galaxies form boundaries around some voids. Rotate the web to see how a sheet can look like a thin line from the side.",
      ),
      feature(
        "dark",
        "Dark matter",
        "Its gravity helps hold structures together. The violet haze is an illustration of inferred mass. The identity of dark matter remains unknown.",
        "Inferred",
      ),
    ],
  },
  {
    id: "galaxies",
    title: "Galaxies",
    question: "What shapes a galaxy?",
    scale: "Thousands of light-years",
    views: {
      spiral: "Spiral",
      elliptical: "Elliptical",
      irregular: "Irregular",
      collision: "Merger",
    },
    note: "Illustrative morphology · colours enhanced",
    sources: ["galaxies", "types"],
    map: "mode=sky&object=NGC0224&ra=10.6847&dec=41.269&fov=6",
    evidence:
      "Images reveal where stars shine. Spectra reveal motion. Stars orbiting faster than visible matter alone can explain provide evidence for an extended dark halo.",
    parts: [
      feature(
        "nucleus",
        "Nucleus",
        "The dense centre can host a supermassive black hole. Gas falling toward it can power an active nucleus bright enough to outshine the surrounding stars.",
      ),
      feature(
        "bulge",
        "Bulge",
        "A thick central population of stars rises above and below the disk. Many of these stars are old.",
      ),
      feature(
        "disk",
        "Disk",
        "Stars, gas and dust orbit in a flattened structure. Turn the model edge-on to see how thin the disk is.",
      ),
      feature(
        "arms",
        "Spiral arms",
        "Bright blue stars live briefly. Their presence marks places where cold gas has recently formed stars.",
      ),
      feature(
        "halo",
        "Halo",
        "A sparse stellar halo surrounds the disk. A much larger inferred dark matter halo contributes most of the gravity at large radii.",
        "Inferred",
      ),
      feature(
        "ellipse",
        "Elliptical",
        "Stars move on orbits in many directions, forming a rounded cloud. Large ellipticals usually have little cold gas left for new stars.",
      ),
      feature(
        "irregular",
        "Irregular",
        "Clumps of star formation and gravitational encounters can give a galaxy an uneven outline.",
      ),
      feature(
        "merger",
        "Encounter",
        "Mutual gravity stretches galaxies into tidal tails. Gas clouds can collide and trigger star formation even as individual stars usually pass one another by.",
        "Inferred",
      ),
    ],
  },
  {
    id: "milky-way",
    title: "The Milky Way",
    question: "Where do we live in our galaxy?",
    scale: "About 100,000 light-years across",
    views: {
      face: "Face-on",
      edge: "Edge-on",
      optical: "Optical",
      infrared: "Infrared",
    },
    note: "External view reconstructed · markers approximate",
    sources: ["galaxies", "types", "wavelengths"],
    map: "mode=sky&ra=266.42&dec=-29&fov=45",
    evidence:
      "We map our galaxy from within. Stellar distances, radio maps of gas and infrared observations through dust help reconstruct the spiral pattern. Stars orbiting the central compact object reveal its mass.",
    parts: [
      feature(
        "home",
        "Our Sun",
        "We orbit in the Orion Spur, a small stretch of the disk between major spiral arms, roughly 26,000 light-years from the centre.",
      ),
      feature(
        "bar",
        "Central bar",
        "Stars form a long bar crossing the centre. Its gravitational pull helps steer gas through the inner galaxy.",
        "Inferred",
      ),
      feature(
        "centre",
        "Sagittarius A*",
        "At the centre lies a black hole with about four million times the mass of the Sun. The marker exaggerates its size.",
      ),
      feature(
        "arms",
        "Spiral arms",
        "The arms trace regions rich in gas and young stars. Dust can hide their structure in visible light.",
        "Inferred",
      ),
      feature(
        "halo",
        "Stellar halo",
        "Old stars and globular clusters occupy a broad region around the luminous disk.",
      ),
    ],
  },
  {
    id: "solar-system",
    title: "The Solar System",
    question: "How far does the Sun’s reach extend?",
    scale: "1 AU ≈ 150 million km",
    views: {
      overview: "Overview",
      distance: "Linear distance",
      cloud: "Oort Cloud",
    },
    note: "Circular orbit guides · sizes enlarged",
    sources: ["system", "planets", "engine"],
    map: "mode=solar&object=earth",
    evidence:
      "Tracking a planet against background stars reveals its orbit. Visiting spacecraft refine distances using the travel time of radio signals. Long-period comet orbits suggest a distant reservoir of ice.",
    parts: [
      feature(
        "star",
        "The Sun",
        "Our star holds nearly all the mass in the Solar System. Its gravity governs the paths of eight planets and countless smaller bodies.",
      ),
      ...planets.map((p, i) => ({
        ...feature(
          p.id,
          p.name,
          [
            "A rocky world with a large iron-rich core.",
            "A thick atmosphere traps heat above a rocky surface.",
            "Liquid oceans cover much of our rocky home.",
            "A rocky world whose surface preserves traces of ancient rivers.",
            "Juno measurements suggest a diffuse core mixed into the surrounding material.",
            "Countless pieces of ice orbit this gas giant in rings.",
            "An ice giant whose axis is tipped almost sideways.",
            "The outermost planet is a distant, windy ice giant.",
          ][i],
        ),
        measurement: p.au + " AU · " + p.period + " Earth days per orbit",
      })),
      feature(
        "belt",
        "Asteroid belt",
        "Many small rocky bodies orbit between Mars and Jupiter. The gaps between them are enormous.",
      ),
      feature(
        "kuiper",
        "Kuiper Belt",
        "Beyond Neptune lies a broad region of icy bodies including Pluto, a dwarf planet.",
      ),
      feature(
        "oort",
        "Oort Cloud",
        "A proposed spherical reservoir of icy bodies far beyond the planets could supply long-period comets. No direct image exists.",
        "Hypothetical",
      ),
    ],
  },
  {
    id: "sun",
    title: "Inside the Sun",
    question: "How does sunlight escape?",
    scale: "Diameter ≈ 1.4 million km",
    views: { ...interiors, energy: "Energy path", activity: "Activity" },
    note: "Schematic radii · atmosphere enlarged",
    sources: ["sun", "solarLayers", "transport"],
    evidence:
      "Sound waves cause tiny motions at the surface. Helioseismology uses their patterns to probe the interior. Neutrinos escaping from fusion reactions provide independent evidence of the burning core.",
    parts: [
      shell(
        "core",
        "Core",
        "Hydrogen nuclei fuse into helium. Some of their mass becomes energy. Radiation carries that energy outward through the dense plasma.",
        0.25,
        "#fff8c1",
        "About 15 million °C",
      ),
      shell(
        "radiative",
        "Radiative zone",
        "Energy passes between particles and radiation through countless interactions. Progress toward the surface is slow.",
        0.7,
        "#ff9c32",
        "To about 70% of the solar radius",
      ),
      shell(
        "convection",
        "Convection zone",
        "Hot plasma rises and cooler material sinks. The tops of these cells form the grainy pattern on the visible surface.",
        0.94,
        "#e64c14",
        "Outer interior",
      ),
      shell(
        "photosphere",
        "Photosphere",
        "This thin layer of the solar atmosphere is what we see as the Sun’s surface. Here light escapes into space. Strong magnetic fields can suppress convection, producing cooler, darker sunspots.",
        1,
        "#ffa733",
        "About 5,500 °C",
        "Observed",
      ),
      shell(
        "chromosphere",
        "Chromosphere",
        "Above the visible surface, jets of plasma follow magnetic fields.",
        1.045,
        "#f54a29",
        "Lower atmosphere",
        "Observed",
      ),
      shell(
        "transition",
        "Transition region",
        "Temperature rises abruptly through this thin, uneven region.",
        1.075,
        "#ffcf93",
        "Between chromosphere and corona",
        "Observed",
      ),
      shell(
        "corona",
        "Corona",
        "The thin, very hot outer atmosphere extends far into space. Magnetic loops hold glowing plasma, flares release energy and escaping particles form the solar wind.",
        1.18,
        "#ffc369",
        "Millions of degrees",
        "Observed",
      ),
    ],
  },
  {
    id: "earth",
    title: "Inside Earth",
    question: "What lies beneath our feet?",
    scale: "Mean radius ≈ 6,371 km",
    views: { ...interiors, seismic: "Seismic waves", field: "Magnetic field" },
    note: "Schematic radii · crust and air enlarged",
    sources: ["earth", "waves", "magnetic"],
    map: "mode=solar&object=earth",
    evidence:
      "Earthquakes send pressure waves and shear waves through Earth. Shear waves cannot cross liquid. Their absence on distant seismometers, together with the bending of pressure waves, reveals the liquid outer core.",
    parts: [
      shell(
        "inner-core",
        "Inner core",
        "Immense pressure holds an iron-rich alloy solid despite the intense heat. Pressure waves change speed as they enter this region.",
        0.192,
        "#fff1aa",
        "Radius ≈ 1,220 km",
      ),
      shell(
        "outer-core",
        "Outer core",
        "Liquid iron-rich metal circulates around the inner core. Motion of this electrically conducting fluid sustains Earth’s magnetic field.",
        0.546,
        "#ff902b",
        "About 2,900–5,150 km deep",
      ),
      shell(
        "lower",
        "Lower mantle",
        "Rock remains largely solid under pressure. Over millions of years it deforms and transports heat by slow convection.",
        0.895,
        "#de4b21",
        "About 660–2,900 km deep",
      ),
      shell(
        "upper",
        "Upper mantle",
        "The rigid top of the mantle travels with the crust in tectonic plates. Warmer rock beneath slowly deforms as those plates move.",
        0.967,
        "#ffba60",
        "Down to about 660 km",
      ),
      shell(
        "crust",
        "Crust",
        "Thin oceanic crust and thicker continental crust form our rocky surface. Where plates converge, oceanic crust can descend into the mantle.",
        1,
        "#906245",
        "Roughly 5–70 km thick",
        "Observed",
      ),
      shell(
        "atmosphere",
        "Atmosphere",
        "Gravity holds a thin envelope of air around our planet. It thins gradually with altitude, without a hard outer boundary.",
        1.05,
        "#65ccff",
        "Mostly nitrogen and oxygen",
        "Observed",
      ),
    ],
  },
  ...extraChapters,
];

export function choices(c, view) {
  const ids = {
    elliptical: ["ellipse"],
    irregular: ["irregular"],
    collision: ["merger"],
    spiral: ["nucleus", "bulge", "disk", "arms", "halo"],
    cloud: ["oort"],
    field: ["outer-core"],
    seismic: ["outer-core"],
    activity: ["photosphere", "corona"],
    energy: ["core", "radiative", "convection", "photosphere"],
  };
  if (view === "scan") return c.parts.slice(0, c.id === "sun" ? 3 : 5);
  if (c.world && view === "exterior") return c.parts.slice(-1);
  if (view === "exterior") return c.parts.slice(c.id === "sun" ? 3 : 4);
  if (view === "overview" || view === "distance") return c.parts.slice(0, -1);
  if (view === "structure") return c.parts.slice(0, -1);
  return ids[view] ? c.parts.filter((p) => ids[view].includes(p.id)) : c.parts;
}
export function readState(hash) {
  const q = new URLSearchParams(hash.replace(/^#/, "")),
    index = chapters.findIndex((c) => c.id === q.get("chapter"));
  const c = chapters[Math.max(0, index)];
  const view = Object.hasOwn(c.views, q.get("view"))
    ? q.get("view")
    : Object.keys(c.views)[0];
  const options = choices(c, view);
  const part =
    options.find((p) => p.id === q.get("layer")) ||
    (view === "matter" ? options.at(-1) : options[0]);
  const lab = experiment(c, view, part);
  const state = { c, index, view, part, options, lab };
  if (!lab) return state;
  const value = Number(q.get("value"));
  const initial =
    view === "scan" && q.has("layer")
      ? profiles[c.id].boundaries[profiles[c.id].layers.indexOf(part.id)]
      : lab.start;
  state.value =
    q.has("value") && Number.isFinite(value)
      ? Math.round(Math.min(lab.max, Math.max(lab.min || 0, value)))
      : initial;
  if (view === "scan") state.part = sampleDepth(c, state.value).part;
  return state;
}
export function link(c, view, part, value) {
  const q = new URLSearchParams({ chapter: c.id });
  if (view) q.set("view", view);
  if (part) q.set("layer", part.id);
  if (value !== undefined) q.set("value", value);
  return "#" + q;
}
