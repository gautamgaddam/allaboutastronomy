import { HelioVector, Ecliptic } from "astronomy-engine";

// One epoch per visit so crossing midnight cannot move a paused planet.
const epoch = Date.now();
export function orbitTime(days = 0) {
  return new Date(epoch + days * 86400000);
}
export function planetXYZ(name, days, compressedRadius) {
  const v = Ecliptic(HelioVector(name, orbitTime(days))).vec;
  const scale =
    compressedRadius === undefined ? 1 / 36 : compressedRadius / v.Length();
  return [v.x * scale, v.z * scale, -v.y * scale];
}
