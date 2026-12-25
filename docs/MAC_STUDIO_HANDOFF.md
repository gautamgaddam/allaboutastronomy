# VOIDROIT handoff · 20 December 2026

VOIDROIT is the original space flight game at `/game` inside the All About Astronomy site. The single campaign work is on `feature/helion-racing`.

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

Open the local URL printed by Vite with `/game` appended (normally [VOIDROIT](http://127.0.0.1:5173/game)). The default server is on port 8787. To push changes, use the GitHub account with write access to `gautamgaddam/allaboutastronomy`.

## What the new chat should know

- All eight original ships launch in the campaign. The campaign follows Aurora regardless of the ship's original fleet. Pilots can switch between a chase view and a cockpit with visible hands.
- The eight chapters cover scout combat, civilian escort, a blockade breakthrough, a distress beacon survey, a relay infiltration, a timed carrier defense, a three-phase dreadnought battle, and gateway arrival.
- Chapter 4 now branches after scanning the **Distress Beacon**. Approach within 125 units, press X or tap Scan, and stay nearby for 1.6 seconds. Chapter 5 uses the **Dominion Relay**. Trusting Kade brings a wingmate and another enemy to the relay encounter, then Kade returns for the siege.
- Solo difficulty has Easy, Medium, and Hard settings. Cyan overcharge cells give 60% extra weapon damage for 30 seconds.
- The latest graphics passes softened hangar and booster glare, shortened boost trails, and replaced streaked Elysium clouds. Elysium has branching ridges, slope-dependent rock and snow, and ground clearance for the chase camera.
- The code, procedural artwork, repository skill, and plan travel with the clone. **Player progress is separate.** Chapter unlocks, the saved ship, campaign completion, the Chapter 4 checkpoint, and campaign choices live in the original browser profile's local storage under `nova-frontier-progress-v1`. A fresh profile starts at chapter one. Fleet upgrades and assistance preferences live in `nova-frontier-pilot-v1`. Stage snapshots use `voidroit-stage-v1-<index>`.

## Lost Signals follow-up

The beacon scan now leads to a shuttle rescue or a courier pursuit. Both have a post-choice checkpoint, a siege consequence and a gateway epilogue. See the [game guide](../src/game/NOVA.md) for controls and ranges. The next playtest should measure first-time pilot pacing against the 8–12 minute Chapter 4 target and check whether the mid-flight turnaround and objective markers are clear.

## Working agreements and entry points

Read [AGENTS.md](../AGENTS.md), the [Nova game development skill](../.agents/skills/nova-game-development/SKILL.md), the [game guide](../src/game/NOVA.md), and the [development plan](GAME_DEVELOPMENT_PLAN.md). Solo rules live in `src/game/novaSim.js`, objectives in `novaCampaign.js` and `novaSignals.js`, movement in `novaMotion.js`, camera and targeting in `novaCamera.js` and `novaRadar.js`, saves in `novaProgress.js`, and flight UI in `NovaGame.jsx` in the same folder. Preserve deterministic 1/120-second simulation, original characters and assets, and the authored campaign replay test. Run the full tests and production build for gameplay milestones. Check visual or control changes in the browser.
