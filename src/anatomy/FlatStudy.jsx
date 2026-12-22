import bright from "./bright.json";
import { planetXYZ } from "./positions";
import { planets } from "../atlas-data";
// Orthographic alternatives for displays without WebGL.
export default function FlatStudy({ c, part, value, view }) {
  const t = ((value || 0) * Math.PI) / 50;
  if (c.id === "motion") {
    if (part.id === "expansion")
      return Array.from({ length: 35 }, (_, i) => {
        const r = 11 * Math.sqrt(i) * (1 + value / 100);
        return (
          <g
            key={i}
            transform={`translate(${r * Math.cos(i * 2.4)} ${r * Math.sin(i * 2.4)})`}
            fill={i ? "#8acbff" : "#ffbb64"}
          >
            <circle r="3" />
            <circle cx="6" cy="2" r="1.5" />
          </g>
        );
      });
    if (part.id === "cmb")
      return (
        <>
          <circle r="119" fill="#28396c" />
          <path d="M-119 0a119 119 0 0 1 238 0Z" fill="#ad4737" />
          <path d="M0 0V-115" stroke="white" />
          <circle cy={-value * 1.12} r="6" fill="#ffd781" />
        </>
      );
    return (
      <>
        <ellipse rx="109" ry="77" fill="none" stroke="#abcdf4" />
        <circle r="21" fill="#ffbe60" />
        <circle
          cx={109 * Math.cos(t)}
          cy={-77 * Math.sin(t)}
          r="7"
          fill="#9cf"
        />
      </>
    );
  }
  if (c.id === "solar-system" && view !== "cloud")
    return (
      <>
        <circle r="4" fill="#fa3" />
        {planets.map((p, i) => {
          const r = view === "distance" ? p.au * 3.5 : 17 + i * 15;
          const [x, , z] = planetXYZ(
            p.name,
            value,
            view === "distance" ? undefined : r / 126,
          );
          return (
            <g key={p.id}>
              <circle r={r} stroke="#546575" fill="none" />
              <circle
                cx={x * 126}
                cy={z * 126}
                fill={p.color}
                r={part.id === p.id ? 5 : 2}
              />
            </g>
          );
        })}
      </>
    );
  if (["north", "south"].includes(c.id)) {
    const point = (a, b) => ({
      cx: 120 * Math.cos((a * Math.PI) / 180) * Math.cos((b * Math.PI) / 180),
      cy: -120 * Math.sin((a * Math.PI) / 180) * Math.cos((b * Math.PI) / 180),
    });
    return (
      <>
        <circle r={120} fill="none" stroke="#648ca4" />
        {bright.map(
          ([a, b, m], i) =>
            (c.id === "north" ? b > 0 : b < 0) && (
              <circle key={i} {...point(a, b)} r={2 - m * 0.32} fill="#cef" />
            ),
        )}
        <circle {...point(part.ra, part.dec)} r={5} fill="#fc7" />
      </>
    );
  }
  if (c.id === "stars")
    return (
      <>
        <path
          d="M-105 -110V110H105M-90 -90L90 90"
          stroke="#8acaf5"
          fill="none"
        />
        {c.parts.map((p, i) => (
          <circle
            key={p.id}
            cx={[0, 66, -66][i]}
            cy={[0, -66, 66][i]}
            r={part === p ? 12 : 6}
            fill={["#fc7", "#f64", "#cdf"][i]}
          />
        ))}
      </>
    );
  if (c.id === "compact")
    return part.id === "hole" ? (
      <>
        <ellipse rx="115" ry="44" stroke="#fa5" strokeWidth="28" />
        <circle r="43" />
      </>
    ) : (
      <>
        <path d="M-12 -110L12 -110L-12 110H12Z" fill="#7be3fc" />
        <circle r="31" fill="#fff" />
      </>
    );
  if (c.id === "minor-bodies")
    return (
      <>
        {part.id !== "rock" && (
          <path d="M-18 23L110 -80L90 -22Z" fill="#8aceff" />
        )}
        <ellipse cx="-24" cy="23" rx="43" ry="33" fill="#ad8c72" />
      </>
    );
  if (["main", "giant", "dwarf", "onion"].includes(part.id))
    return (
      <>
        {["#c54", "#f97", "#ffb", "#fff"].map((color, i) => (
          <circle
            key={color}
            r={
              (part.id === "dwarf" ? 19 : part.id === "giant" ? 110 : 73) *
              (1 - i * 0.23)
            }
            fill={color}
          />
        ))}
      </>
    );
  return Array.from({ length: 520 }, (_, i) => {
    const r =
      part.id === "cluster" ? 110 * (i / 520) ** 2 : 60 + 42 * Math.sin(i * 32);
    return (
      <circle
        key={i}
        cx={r * Math.sin(i * 2.4)}
        cy={r * Math.cos(i * 2.4)}
        r="2"
        fill={i % 2 ? "#9ef" : "#ffc894"}
      />
    );
  });
}
