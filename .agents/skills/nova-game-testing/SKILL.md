---
name: nova-game-testing
description: Independently review and playtest Nova Frontier changes. Use for mission acceptance, browser controls, rendering regressions, physics, save compatibility or release checks in this repository.
---

Read the repository game development skill and the guide and plan it references. Compare the working diff to the player rules. Review source files directly and check that tracked dist assets match a new build. Leave the developer's edits and personal saves intact.

## Simulation and code review

- Run focused tests first, then npm test and npm run build. For a read-only comparison, build to a fresh temporary directory with npm run build -- --outDir "$tmp/dist" and compare the two trees.
- Trace state from novaSim.js to getSnapshot, NovaGame.jsx and novaProgress.js. Check single ownership, obsolete assumptions, unbounded work in the frame loop, stale React closures, listener disposal and mismatched WebGL and compatibility behavior.
- For campaign changes exercise success, failure, retry, backtracking and legacy or malformed saves. Try the scripted campaign pilot with idealized aim in novaSim.test.js. Check a second ship and difficulty. Confirm that a saved checkpoint and a completed choice have separate lifetimes, rewards pay once, and the next encounter uses the completed choice.
- For flight changes compare identical input at multiple render rates. Hold boost beyond depletion, turn and brake in both views. Count state transitions and inspect successive frames for camera jumps, broken trails and clipping. Include resource bounds and normalized rotation.

## Browser pass

Use an isolated browser context at the local Vite /game route. Prefer actual input. To reach a later chapter seed only the test context's nova-frontier-progress-v1 JSON with unlocked set to the zero-based chapter index and a playable ship. Never overwrite a real player's progress. Record fixture use.

- Inspect desktop and phone views, including short landscape where relevant. Check hangar launch, briefing, HUD, markers, accessible focus, keyboard and touch, canvas visibility, pause and return to hangar. Record console exceptions. Identify the renderer via Pause. Check the fallback separately when feasible.
- For Lost Signals, fly toward the beacon, scan, then try Escape and visibility changes during the decision. Choose each route. Check objective readability, marker direction and checkpoint restoration after reload. Verify the siege and epilogue against the completed route.
- Report failures by impact with file locations, inputs and actual versus expected behavior. Separate scripted simulation time from human playtime. State any omitted environments and which findings need a retest.

For a repeatable Chrome smoke test, start Vite and run `CHROME_CHANNEL=chrome node .agents/skills/nova-game-testing/scripts/flight.mjs http://localhost:5173/game`. Use the active local URL. The script uses an optional Playwright installation. Set PLAYWRIGHT_MODULE to its absolute index.mjs path if it is outside the project. Omit CHROME_CHANNEL for Playwright's bundled Chromium. Inspect the temporary screenshots, especially the beacon and the landscape pursuit HUD. The script uses a fresh context for each route and stops after checking checkpoint reload, boost and the view switch. It uses pointer input for drags and holds, and taps for phone buttons. Run the full route and retry checks separately.

For the compatibility pass set NOVA_COMPAT=1. The script disables WebGL 2 in its own browser context and verifies the fallback status. Both passes check briefing stages, zoom presets and switching assistance. Verify keyboard zoom and real pinch gestures separately. Inspect the camera, lead dot and rear contact direction in both views.

Campaign regression checks should include each sensor alarm, a blockade ship destroyed before the final receiver, both transports, torpedo impact and interception, both generator links, Tal clearing the gate, the final timer and the difference between an attempted and saved ending. Check Chapter 7 with a heavy ship that engages fighters before targeting the generators.

For changes to hangar navigation, run `CHROME_CHANNEL=chrome node .agents/skills/nova-game-testing/scripts/hangar.mjs http://localhost:5173/game` with the same Playwright setup. It checks the campaign launch, settings, upgrades and return path. Run recovery.mjs to verify a reload after the scouts on desktop and touch.

For Story combat changes, run `CHROME_CHANNEL=chrome node .agents/skills/nova-game-testing/scripts/combat.mjs http://localhost:5173/game` with the same Playwright setup. Check the weapon switch beside Fire, first Splitter pickup, focus direction, reduced motion, both views, pause and landscape. Check Lin’s two battery uses, the silent approach, retries, stacked cells and frame cadence in novaSim.test.js. Keep fixed-step time distinct from wall time when measuring slow motion.

## Combat and phone regression

Run the production preview through `scripts/nova-mobile.mjs`, `scripts/nova-layout.mjs` and `scripts/helion-arsenal.mjs` with its local game URL. Check the first drag immediately after opening the editor, then rotate, save, reload, cancel and reset. Verify the chapter 7 command formation in isolated browser storage. Report physical device coverage separately from simulated sensors. Check the optional challenge and three-kill reward through retry and checkpoint recovery.

## Visual acceptance

Check a quiet launch, missile impact, damage, critical hull, timeout and pause. Both edge meters must react to hits, drain downward and leave the steering area clear. Verify the pilot counter and gun heat remain readable beside orders. Test the city, ice and eclipse regions with isolated saves, checking WebGL shader errors as well as page exceptions. Confirm the reduced-motion path and the basic renderer still communicate a hit without the full particle pass.
