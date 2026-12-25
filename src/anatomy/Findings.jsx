import { link } from "./library.js";
import { planets } from "../atlas-data.js";
import { profiles } from "./experiments.js";

const questions = {
  "cosmic-web": [
    [
      "Can the web tell us where the Big Bang happened?",
      "No location marks a starting point. The Big Bang describes an early state of space everywhere. We see the distant past in every direction because light takes time to reach us.",
      "Explore cosmic history",
      "timeline",
    ],
    [
      "Where is the invisible mass?",
      "Compare the pattern of galaxies with the added violet haze. In a real survey, astronomers measure tiny, coherent changes in background galaxy shapes. Gravity causes this distortion, so it can reveal a concentration of matter even where little light reaches us.",
      "Reveal the inferred mass",
      "matter",
    ],
  ],
  galaxies: [
    [
      "Could a thin streak be a spiral?",
      "Yes. When a disk turns edge-on, its arms overlap along our line of sight. Look at the thickness of the central bulge. Motion measured from spectra helps distinguish a spinning disk from a rounded galaxy.",
      "View the disk edge-on",
      "spiral",
      90,
    ],
    [
      "What changes in an encounter?",
      "Look at the edges as the galaxies pass. The pull of gravity differs across each disk and can draw long streams of stars away from the centre. The sequence illustrates tidal stretching without predicting any one merger.",
      "Step through an encounter",
      "collision",
    ],
  ],
  "milky-way": [
    [
      "How can we see through the dust?",
      "Dust between us and the galactic centre blocks much of the visible light. Longer infrared wavelengths pass through more easily. Compare the same sky in each band and look for stars that appear in the dark lanes.",
      "Compare the wavelengths",
      "optical",
      50,
    ],
    [
      "Why does the Milky Way look like a band?",
      "Our Sun sits within a thin stellar disk. Looking along the disk puts many more stars in our line of sight than looking out of its plane. Try the edge-on view and find the Sun.",
      "See the disk from the side",
      "edge",
    ],
  ],
  "solar-system": [
    [
      "Why do outer planets take longer?",
      "Their orbits cover more distance and they move more slowly. Set the clock to one Earth year. Mercury has completed more than four revolutions while Neptune has covered only a small arc.",
      "Advance 365 days",
      "overview",
      365,
    ],
    [
      "What does the overview distort?",
      "It spreads the inner planets apart so we can select them. In linear distance, compare the Mercury–Earth gap with the Uranus–Neptune gap. The planets themselves are still enlarged.",
      "Use linear spacing",
      "distance",
    ],
  ],
  sun: [
    [
      "Why does energy move differently near the surface?",
      "In the radiative zone, repeated interactions pass energy through dense plasma. Farther out, radiation alone cannot carry the heat efficiently. Rising hot plasma and sinking cooler plasma carry much of the energy instead.",
      "Probe the transition",
      "scan",
      30,
    ],
    [
      "Can we see fusion directly?",
      "Ordinary light cannot travel straight out of the dense core. Neutrinos produced by fusion escape much more easily. Comparing their measured flux with predictions tests our model of the solar interior.",
      "Locate the source",
      "scan",
      92,
    ],
  ],
  earth: [
    [
      "What reveals a liquid outer core?",
      "A shear wave needs a material that resists sideways distortion. Liquid cannot sustain that motion. Earthquake stations across the planet detect a gap in direct shear waves, while pressure waves can pass through the core and change direction.",
      "Trace both waves",
      "seismic",
    ],
    [
      "How can solid rock move?",
      "The mantle transmits shear waves over seconds, yet slowly changes shape under sustained stress over geological time. Most of the mantle is solid rock. The red colouring indicates heat.",
      "Inspect the mantle",
      "scan",
      1500,
    ],
  ],
};
export default function Findings({ state }) {
  const { c, view, value } = state;
  if (!questions[c.id]) return null;
  return (
    <section className="an-findings">
      <small>Investigate further</small>
      {questions[c.id].map(([title, answer, target, mode, setting]) => (
        <details key={title}>
          <summary>{title}</summary>
          <p>{answer}</p>
          <a
            href={link(c, mode, null, setting)}
            onClick={() =>
              document
                .querySelector(".an-frame")
                ?.scrollIntoView({ block: "nearest" })
            }
          >
            {target} ↗
          </a>
        </details>
      ))}
    </section>
  );
}

export function Readout({ state }) {
  const { c, view, part, value } = state;
  if (view === "scan") {
    const profile = profiles[c.id];
    const i = profile.layers.indexOf(part.id);
    const upper = profile.boundaries[i],
      lower = profile.boundaries[i + 1];
    return (
      <div className="an-profile">
        <div>
          <small>Within this layer</small>
          <b>{Math.round(((value - upper) * 100) / (lower - upper))}%</b>
        </div>
        <meter
          min={upper}
          max={lower}
          value={value}
          aria-label="Depth within selected layer"
        />
        <div>
          <span>
            {upper.toLocaleString("en-US")} {profile.unit}
          </span>
          <span>
            {lower.toLocaleString("en-US")} {profile.unit}
          </span>
        </div>
      </div>
    );
  }
  if (view === "overview" || view === "distance") {
    const bodies = planets.filter((p) =>
      [
        part.id,
        "earth",
        part.id === "mercury" ? "neptune" : "mercury",
      ].includes(p.id),
    );
    return (
      <div className="an-profile">
        <small>Revolutions in {value} days</small>
        {bodies.map((p) => (
          <div key={p.id}>
            <span>{p.name}</span>
            <b>{(value / p.period).toFixed(3)}</b>
          </div>
        ))}
      </div>
    );
  }
  return null;
}
