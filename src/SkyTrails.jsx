import { useState } from "react";
import { sitePath } from "./sitePath";

const trails = [
  [
    "Northern sky",
    "M3 8l7 2 4 6 7-3-1-7-10 4",
    [
      [
        "HIP54061",
        "Dubhe",
        "Find the bowl of the Big Dipper. Dubhe sits on its outer rim. Follow the two outer stars toward Polaris.",
      ],
      [
        "HIP11767",
        "Polaris",
        "Change the time by a few hours. Watch the other stars turn around the north celestial pole, close to Polaris.",
      ],
      [
        "HIP91262",
        "Vega",
        "Find the small pattern of Lyra beside Vega. Compare its blue-white glow with the warmer colour of Dubhe.",
      ],
    ],
  ],
  [
    "Southern sky",
    "M3 10l17 3M13 3l-3 18",
    [
      [
        "HIP60718",
        "Acrux",
        "Trace the long axis of the Southern Cross. Acrux marks its southern end.",
      ],
      [
        "NGC5139",
        "Omega Centauri",
        "This single marker represents a whole cluster of stars. Open the survey to see how tightly they gather at the centre.",
      ],
      [
        "LMC",
        "Large Magellanic Cloud",
        "This patch of the southern sky is a satellite galaxy of the Milky Way. Look for the bright knots in the survey.",
      ],
    ],
  ],
  [
    "Nebulae",
    "M4 14Q0 7 8 7Q13 -2 16 8Q25 10 19 16Q16 22 10 18Q3 22 4 14Z",
    [
      [
        "NGC1976",
        "Orion Nebula",
        "Look below Orion’s belt for the sword. Inside it, hot young stars light up the gas they formed from.",
        42,
      ],
      [
        "NGC6514",
        "Trifid Nebula",
        "Switch to the optical survey. Can you trace the dark lanes where dust blocks light from the glowing gas?",
        20,
      ],
      [
        "NGC1952",
        "Crab Nebula",
        "Here the gas came from an exploding star. A rapidly spinning neutron star powers the glow inside the remnant.",
        1,
      ],
    ],
  ],
  [
    "Galaxies",
    "M12 12c-6 3-4-6 4-6s6 10-2 13S0 18 3 11Q6 4 15 3",
    [
      [
        "NGC0224",
        "Andromeda",
        "Notice how far the faint disk extends beyond the bright centre. Compare its outline with the Whirlpool.",
      ],
      [
        "NGC5194",
        "Whirlpool",
        "Follow the two spiral arms in the survey. A nearly face-on view makes their curves easy to trace.",
      ],
      [
        "NGC4486",
        "M87",
        "Look for a smooth oval glow instead of spiral arms. The central black hole is far too small to resolve here.",
      ],
    ],
  ],
  [
    "Moon & planets",
    "M4 14a8 8 0 1 1 16 0A8 8 0 0 1 4 14M1 19L23 8",
    [
      [
        "sky-moon",
        "Moon",
        "Note the Moon’s position against the stars. Advance the date by one day at the same time and compare.",
      ],
      [
        "sky-venus",
        "Venus",
        "Zoom out to compare Venus with the Sun on this map. From Earth, Venus always appears relatively close to the Sun.",
      ],
      [
        "sky-jupiter",
        "Jupiter",
        "Compare Jupiter’s position with the constellation lines. Step ahead a month to see how it moves against the stars.",
      ],
      [
        "sky-saturn",
        "Saturn",
        "The marker shows Saturn’s direction. Switch to Solar system to compare its orbit with Jupiter’s.",
      ],
    ],
  ],
];

export default function SkyTrails({
  step,
  hidden,
  mode,
  selected,
  horizontal,
  find,
  onVisit,
  onExit,
  onSurvey,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const route = step?.route;
  const index = step?.index;
  const stop = route?.[2][index];
  function visit(route, index) {
    const target = find(route[2][index][0]);
    if (!target) return;
    onVisit(target, route, index);
  }
  if (hidden) return null;
  if (mode !== "planetarium") {
    if (mode === "sky" && stop && selected?.id === stop[0])
      return (
        <button className="trail-return" onClick={() => visit(route, index)}>
          ← Resume trail
        </button>
      );
    return null;
  }
  if (collapsed)
    return (
      <button className="trail-toggle" onClick={() => setCollapsed(false)}>
        Sky trails ＋
      </button>
    );
  if (stop && selected?.id === stop[0] && horizontal) {
    const [, name, description, m] = stop;
    const source = m
      ? "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-" +
        m +
        "/"
      : selected.ephemeris
        ? "https://science.nasa.gov/" + selected.name.toLowerCase() + "/"
        : selected.factsSource;
    return (
      <section className="trail-story" aria-label="Sky trail">
        <button onClick={onExit}>← All trails</button>
        <span>
          {route[0]} · {index + 1} / {route[2].length}
        </span>
        <div aria-live="polite">
          <strong>{name}</strong>{" "}
          <small>
            {Math.abs(horizontal.alt).toFixed(0)}°{" "}
            {horizontal.alt < 0 ? "below" : "above"} horizon
          </small>
          <p>{description}</p>
        </div>
        <div className="trail-actions">
          {index > 0 && (
            <button onClick={() => visit(route, index - 1)}>Previous</button>
          )}
          {["galaxy", "nebula", "cluster"].includes(selected.category) && (
            <button onClick={() => onSurvey(selected)}>Sky survey ↗</button>
          )}
          {source && (
            <a href={source} target="_blank" rel="noreferrer">
              NASA ↗
            </a>
          )}
          {index + 1 < route[2].length ? (
            <button onClick={() => visit(route, index + 1)}>Next →</button>
          ) : (
            <button onClick={onExit}>Finish ✓</button>
          )}
        </div>
      </section>
    );
  }
  return (
    <section className="sky-trails" aria-label="Sky trails">
      <div>
        <button
          onClick={() => setCollapsed(true)}
          aria-label="Collapse sky trails"
        >
          Sky trails ﹣
        </button>
        <a href={sitePath("/anatomy/")}>3D Anatomy ↗</a>
      </div>
      <div>
        {trails.map((route) => (
          <button
            key={route[0]}
            disabled={!route[2].every(([id]) => find(id))}
            onClick={() => visit(route, 0)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              aria-hidden="true"
            >
              <path d={route[1]} />
              <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            </svg>
            {route[0]}
          </button>
        ))}
      </div>
    </section>
  );
}
