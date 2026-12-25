import { orbitTime } from "./positions";
import { useState } from "react";
import { HelioVector, GeoVector, KM_PER_AU } from "astronomy-engine";
import { sitePath } from "../sitePath";
import { chapters, link } from "./library";
import { planets } from "../atlas-data";

const worlds = [...planets.map((p) => p.id), "moon", "sun", "pluto"];
const addresses = {
  "cosmic-web":
    "Observable universe → cosmic web → Local Group. We see this structure from inside it. The model shows a representative region.",
  galaxies:
    "Local Group · Andromeda (M31) is one nearby example, around 2.5 million light-years away. This model shows galaxy types.",
  "milky-way":
    "Local Group → Milky Way → Orion Spur. Our Sun lies about 26,000 light-years from the galactic centre.",
  "solar-system":
    "Milky Way → Orion Spur → Solar System. One astronomical unit (AU) is about 150 million km.",
};
function Position({ id, days }) {
  const [now, set] = useState(() => new Date());
  const time = days == null ? now : orbitTime(days);
  const name = id[0].toUpperCase() + id.slice(1),
    sun = id === "sun",
    earth = id === "earth";
  const v = earth ? null : GeoVector(name, time, true);
  return (
    <div className="position-box">
      <small>Position estimate · {name}</small>
      <p>
        Milky Way / Orion Spur / Solar System{id === "moon" ? " / Earth" : ""}
      </p>
      <dl>
        {!sun && (
          <div>
            <dt>From Sun</dt>
            <dd>{HelioVector(name, time).Length().toFixed(5)} AU</dd>
          </div>
        )}
        {v && (
          <>
            <div>
              <dt>From Earth</dt>
              <dd>
                {Math.round(v.Length() * KM_PER_AU).toLocaleString("en-US")} km
              </dd>
            </div>
            <div>
              <dt>RA · Dec</dt>
              <dd>
                {(((Math.atan2(v.y, v.x) * 180) / Math.PI + 360) % 360).toFixed(
                  3,
                )}
                ° · {((Math.asin(v.z / v.Length()) * 180) / Math.PI).toFixed(3)}
                °
              </dd>
            </div>
          </>
        )}
      </dl>
      <p>
        {v
          ? "Direction from Earth’s centre, J2000 axes. Right ascension runs east, declination north. "
          : "Earth is the origin for sky directions. "}
        Astronomy Engine · {time.toISOString().slice(0, 16).replace("T", " ")}{" "}
        UTC
      </p>
      {days == null ? (
        <button onClick={() => set(new Date())}>Update position ↻</button>
      ) : (
        <small>Simulation date · day {days}</small>
      )}
    </div>
  );
}
export default function Location({ c, part, days }) {
  const id =
    c.id === "solar-system" ? (part.id === "star" ? "sun" : part.id) : c.id;
  const target = chapters.find((ch) => ch.id === id);
  return (
    <>
      {worlds.includes(id) ? (
        <Position key={id} id={id} days={days} />
      ) : (
        <div className="position-box">
          <small>{part.ra != null ? "Sky position" : "Where to look"}</small>
          <p>{part.where || addresses[c.id]}</p>
          {part.object && (
            <>
              <p>
                J2000 · RA {part.ra.toFixed(4)}° · Dec {part.dec.toFixed(4)}°
              </p>
              <a
                href={
                  sitePath("/universe/") +
                  "#" +
                  new URLSearchParams({
                    mode: part.object.startsWith("HIP") ? "planetarium" : "sky",
                    object: part.object,
                    ra: part.ra,
                    dec: part.dec,
                    fov: part.object.startsWith("HIP") ? 50 : 3,
                  })
                }
              >
                Locate on map ↗
              </a>
            </>
          )}
          {["north", "south"].includes(c.id) && (
            <a href={sitePath("/data/DATA-CREDITS.txt")}>
              Star catalogue credits ↗
            </a>
          )}
        </div>
      )}
      {c.id === "solar-system" && target && target !== c && (
        <a className="an-map" href={link(target)}>
          Inside {target.title.replace("Inside ", "")} ↗
        </a>
      )}
      {["solar-system", "milky-way", "earth", "sun"].includes(c.id) && (
        <a className="an-map" href="#chapter=motion">
          Follow our motion through space →
        </a>
      )}
    </>
  );
}
