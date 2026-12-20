# Nova Frontier handoff · 20 December 2026

Nova Frontier is the original space flight game at `/game` inside the All About Astronomy site. The last gameplay commit at handoff is [583971c](https://github.com/gautamgaddam/allaboutastronomy/commit/583971ccaf2543fb00ee0eae0c23f154b24882e6). Continue from the latest `main`.

## Start on the Mac Studio

Use Git and Node 22.22.2. The commands below assume nvm is installed. If Node 22.22.2 is already active, skip the two nvm commands.

```sh
git clone https://github.com/gautamgaddam/allaboutastronomy.git
cd allaboutastronomy
nvm install
nvm use
npm ci
npm test
npm run build
npm run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite with `/game` appended (normally [Nova Frontier](http://127.0.0.1:5173/game)). For cooperative patrol, run `npm run server:nova` in a second terminal in the checkout and use the same room name in both clients. The default server is on port 8787. To push changes, use the GitHub account with write access to `gautamgaddam/allaboutastronomy`.

## What the new chat should know

- All eight original ships launch in story, free roam, and cooperative patrol. The campaign follows Aurora regardless of the ship's original fleet. Pilots can switch between a chase view and a cockpit with visible hands.
- The eight chapters cover scout combat, civilian escort, a blockade breakthrough, a distress beacon survey, a relay infiltration, a timed carrier defense, a three-phase dreadnought battle, and gateway arrival.
- Chapter 4 currently ends after scanning the **Distress Beacon**. Approach within 125 units, press X or tap Scan, and stay nearby for 1.6 seconds. Chapter 5 uses the **Dominion Relay**. Trusting Kade brings a wingmate and another enemy to the relay encounter, then Kade returns for the siege.
- Solo difficulty has Easy, Medium, and Hard settings. Cyan overcharge cells give 60% extra weapon damage for 30 seconds. Free roam supports three sectors, surveys, and docking.
- The latest graphics passes softened hangar and booster glare, shortened boost trails, and replaced streaked Elysium clouds. Elysium has branching ridges, slope-dependent rock and snow, and ground clearance for the chase camera.
- The code, procedural artwork, repository skill, and plan travel with the clone. **Player progress is separate.** Chapter unlocks, the saved ship, campaign completion, and the Kade choice live in the original browser profile's local storage under `nova-frontier-progress-v1`. A fresh profile starts at chapter one. To transfer progress, copy just that key's JSON value from the old game's browser developer tools into the same key on the new game's origin, then reload. Use the same hostname and port for future sessions on that Mac.

## Next design decision

The player's latest feedback is that missions end too soon. The next proposed milestone is **Lost Signals**. Keep the short beacon scan as the discovery. It reveals a disabled civilian shuttle and a departing courier. Rescuing and escorting the shuttle would bring its pilot back as an ally in the siege. Pursuing the courier and recovering its route data would reveal the siege bombers' approach. A checkpoint after the choice and a 5–8 minute first-playthrough target were proposed. These are ideas for review and playtesting. The implemented persistent branch is still Kade's chapter-five decision.

## Working agreements and entry points

Read [AGENTS.md](../AGENTS.md), the [Nova game development skill](../.agents/skills/nova-game-development/SKILL.md), the [game guide](../src/game/NOVA.md), and the [development plan](GAME_DEVELOPMENT_PLAN.md). Solo rules and missions live in `src/game/novaSim.js`, saves in `novaProgress.js`, and flight UI in `NovaGame.jsx` in the same folder. Preserve deterministic 1/60-second simulation, original characters and assets, and the authored campaign replay test. Run the full tests and production build for gameplay milestones. Check visual or control changes in the browser.
