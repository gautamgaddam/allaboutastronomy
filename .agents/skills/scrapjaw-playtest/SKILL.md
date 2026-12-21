---
name: scrapjaw-playtest
description: Verify Scrapjaw offline WebGL 2 gameplay, controls, terrain and performance in the astronomy repository. Use after edits to Scrapjaw.html or its Nova hangar link.
---

Run from the repository root. Use an isolated browser context. The game has one source in public/Scrapjaw.html and Vite copies that file unchanged into dist. Keep artwork, audio, shaders and workers inline. Test the local file with network disabled before checking the hangar. Require a working WebGL 2 context and capture shader compile errors.

Run `node --test src/game/scrapjaw.test.js` for deterministic simulation checks. Run `CHROME_CHANNEL=chrome node .agents/skills/scrapjaw-playtest/scripts/browser.mjs` for the browser pass. Set PLAYWRIGHT_MODULE to a local Playwright index.mjs if necessary. Do not add a runtime dependency. Inspect the screenshots printed by the script. Check the logo and subtitle, chase exhaust, cockpit contact and heat readouts, overhead orientation, and touch buttons in both orientations.

The browser pass advances the actual update function for at least eight simulated minutes. Report simulated time separately from real-time frame rate. Verify that a beam blocks a bolt and a gap passes it. Compare the shot, ship and camera paths through a trench and across the periodic boundary. Hold both mouse buttons and lift them in either order. Watch heat reach eight and confirm a locked gun cannot fire again before cooling. Check that a tap rolls once, a long boost does not roll, steering and firing work together, and leaving the page releases input. Check the reduced-motion setting.

For integration, open /game in a fresh context, choose Free roam, launch Scrapjaw arcade and use Help → Free roam to return to that tab. Verify the Nova profile is unchanged, run npm test and npm run build, then compare public/Scrapjaw.html with dist/Scrapjaw.html. Leave browser files in the OS temporary directory.

The automated browser pass covers both mouse release orders, a synthetic blur event, portrait multi-touch, landscape controls, camera changes, sound unlock, heat, scrap, random inputs, pause and the Auto Guns toggle. The hangar round trip and visual review are manual acceptance checks. The simulation tests check the periodic deck, crane gaps and cables, tower impacts, auto fire and aim occlusion.
