// The depth of each transition is independent of exaggerated model radii.
export const profiles = {
  earth: {
    distance: 6371,
    unit: "km",
    boundaries: [0, 35, 660, 2900, 5150, 6371],
    layers: ["crust", "upper", "lower", "outer-core", "inner-core"],
    note: "This slice assumes 35 km of continental crust. The crust beneath oceans is much thinner. Boundaries vary by location.",
  },
  sun: {
    distance: 100,
    unit: "%",
    boundaries: [0, 30, 75, 100],
    layers: ["convection", "radiative", "core"],
    note: "Depth is measured inward from the photosphere as a fraction of the Sun’s radius. The thin interface at the base of the convection zone is simplified.",
  },
};
export function sampleDepth(c, value) {
  const profile = profiles[c.id];
  const depth = Math.max(0, Math.min(profile.distance, value));
  const i = profile.layers.findLastIndex(
    (_, i) => depth >= profile.boundaries[i],
  );
  const part = c.parts.find((p) => p.id === profile.layers[i]);
  const inner = c.parts[c.parts.indexOf(part) - 1]?.radius || 0;
  const fraction =
    (depth - profile.boundaries[i]) /
    (profile.boundaries[i + 1] - profile.boundaries[i]);
  return {
    part,
    depth,
    radius: part.radius + (inner - part.radius) * fraction,
  };
}
export function experiment(c, view, part) {
  if (c.id === "motion")
    return {
      title: part.id === "expansion" ? "Relative scale" : "Journey progress",
      max: 100,
      start: 0,
      unit: "%",
      note: {
        expansion:
          "Double the scale and compare the separation of the blue pairs with the spacing inside each pair. The slider changes scale directly without assigning a date.",
        orbit: "One cycle represents one year at roughly 30 km/s.",
        galactic:
          "One cycle represents about 230 million years at roughly 230 km/s. The spiral is a reference sketch.",
        cmb: "One pass represents 100 years at 369.82 km/s, about 0.12 light-years. The sphere shows sky directions, with the motion greatly enlarged.",
      }[part.id],
    };
  if (view === "optical" || view === "infrared")
    return {
      title: "Infrared coverage",
      unit: "%",
      max: 100,
      start: view === "optical" ? 0 : 100,
      note: "Slide across the sky. Infrared appears on the left, visible light on the right. Colours and brightness are processed independently in each survey.",
    };
  if (view === "scan") {
    const p = profiles[c.id];
    return {
      title: c.id === "sun" ? "Depth below photosphere" : "Depth below land",
      unit: p.unit,
      max: p.distance,
      start: 0,
      note: p.note,
    };
  }
  if (view === "structure" || view === "matter")
    return {
      title: "Slice thickness",
      max: 100,
      min: 2,
      start: 100,
      unit: "%",
      note: "Thin the volume to separate structures that overlap along the line of sight. A gap in one slice may contain galaxies at a different depth.",
    };
  if (["spiral", "face", "edge"].includes(view))
    return {
      title: "Disk inclination",
      max: 90,
      unit: "°",
      start: view === "face" ? 0 : view === "edge" ? 90 : 53,
      note: "Tilt the disk from face-on to edge-on. The spiral pattern disappears into a narrow band while the central bulge remains visible. Reset the camera for the reference angle.",
    };
  if (["overview", "distance"].includes(view))
    return {
      title: "Elapsed time",
      max: 730,
      start: 0,
      unit: "days",
      note: "Move forward one Earth year. Mercury completes several orbits while Neptune barely moves. Day zero starts when this page opens. Positions use Astronomy Engine. Circular guides show mean orbits. Overview compresses distance while preserving direction.",
    };
  return null;
}
