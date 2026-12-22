import test from "node:test";
import assert from "node:assert/strict";
import {
  chapters,
  choices,
  link,
  readState,
  sources,
  research,
} from "./library.js";

test("every available chapter, view and feature can be shared and restored", () => {
  assert.equal(chapters.length, 24);
  for (const [index, c] of chapters.entries()) {
    assert.equal(readState(link(c)).index, index);
    assert.ok(c.sources.length);
    for (const id of c.sources)
      assert.equal(new URL(sources[id][1]).protocol, "https:");
    for (const view of Object.keys(c.views)) {
      const parts = choices(c, view);
      assert.ok(parts.length);
      for (const part of parts) {
        const state = readState(link(c, view, part));
        assert.equal(state.view, view);
        assert.equal(state.part, part);
        assert.ok(part.text && part.confidence);
      }
    }
  }
  for (const story of research)
    assert.ok(chapters.some((c) => c.id === story.chapter));
});
test("unknown and incompatible links resolve to safe defaults", () => {
  assert.equal(readState("#chapter=nope").index, -1);
  assert.equal(readState("#chapter=earth&view=constructor").view, "cutaway");
  assert.equal(
    readState("#chapter=earth&view=exterior&layer=inner-core").part.id,
    "crust",
  );
  assert.equal(
    readState("#chapter=solar-system&view=cloud").part.confidence,
    "Hypothetical",
  );
});
test("shells are concentric in increasing radius, and can be isolated", () => {
  for (const c of chapters.filter((c) => c.views.cutaway)) {
    let last = 0;
    for (const part of c.parts) {
      assert.ok(part.radius > last);
      last = part.radius;
      assert.equal(readState(link(c, "isolate", part)).part, part);
    }
  }
});

import { images } from "./images.js";
import { statSync } from "node:fs";
test("all six exhibits have a local full-resolution image with provenance", () => {
  for (const c of chapters.slice(0, 6)) {
    const image = images[c.id];
    assert.ok(image.kind && image.credit && image.caption);
    assert.equal(new URL(image.source).protocol, "https:");
    assert.ok(
      statSync(
        new URL("../../public/anatomy-images/" + image.file, import.meta.url),
      ).size > 0,
    );
  }
});

import { sampleDepth, profiles } from "./experiments.js";
test("depth scans follow physical transitions even when shells are exaggerated", () => {
  for (const c of chapters.filter((c) => c.views.scan)) {
    const profile = profiles[c.id];
    for (const [i, layer] of profile.layers.entries()) {
      const at = profile.boundaries[i];
      const hit = sampleDepth(c, at);
      assert.equal(hit.part.id, layer);
      assert.equal(hit.radius, hit.part.radius);
      if (i > 0)
        assert.equal(sampleDepth(c, at - 1).part.id, profile.layers[i - 1]);
    }
    assert.equal(sampleDepth(c, profile.distance).radius, 0);
  }
  assert.equal(
    readState("#chapter=earth&view=scan&value=3600").part.id,
    "outer-core",
  );
  assert.equal(readState("#chapter=sun&view=scan&value=80").part.id, "core");
});
test("shareable controls restore their values and reject invalid input", () => {
  for (const c of chapters)
    for (const view of Object.keys(c.views)) {
      const { lab } = readState(link(c, view));
      if (!lab) continue;
      assert.equal(readState(link(c, view, null, -100)).value, lab.min || 0);
      assert.equal(readState(link(c, view, null, Infinity)).value, lab.start);
      assert.equal(readState(link(c, view, null, lab.max + 1)).value, lab.max);
    }
});

import { planetXYZ, orbitTime } from "./positions.js";
import { buildModel } from "./models.js";
test("orbital clock keeps directions and distances in their stated frames", () => {
  assert.equal(orbitTime(1) - orbitTime(0), 86400000);
  const earth = planetXYZ("Earth", 0);
  const r = Math.hypot(...earth) * 36;
  assert.ok(r > 0.98 && r < 1.02);
  const far = planetXYZ("Earth", 182);
  assert.ok(earth[0] * far[0] + earth[2] * far[2] < 0);
  const compact = planetXYZ("Earth", 0, 0.33);
  assert.ok(Math.abs(Math.hypot(...compact) - 0.33) < 1e-9);
});
test("every expanded study builds with a finite anchor and motion cycles close", () => {
  for (const c of chapters.filter((c) => c.world || c.scene)) {
    for (const part of c.parts) {
      const state = readState(link(c, undefined, part));
      const model = buildModel(state);
      assert.ok(model.anchor.toArray().every(Number.isFinite), part.name);
      if (c.id === "motion") {
        const start = model.adjust(0).clone(),
          mid = model.adjust(50).clone(),
          end = model.adjust(100);
        if (part.id === "expansion") {
          const pair = model.root.children.filter((o) => o.isGroup)[1];
          const separation = pair.position.length();
          model.adjust(0);
          assert.ok(Math.abs(separation - 2 * pair.position.length()) < 1e-6);
          continue;
        }
        assert.ok(mid.distanceTo(start) > 0.4);
        assert.equal(end.distanceTo(start) < 1e-6, part.id !== "cmb");
      }
    }
  }
});
