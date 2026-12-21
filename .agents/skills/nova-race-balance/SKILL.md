---
name: nova-race-balance
description: Develop and playtest Nova Frontier's Helion hover championship. Use for racing AI, speed, boost, track geometry, hazards, tactical pickups, garage balance and race progression. The spacecraft Gate run and Scrapjaw have separate rules.
---

# Nova Frontier hover racing

Use the [Nova development rules](../nova-game-development/SKILL.md) and the [current game guide](../../../src/game/NOVA.md). The [racing update plan](../../../docs/HELION_RACING_PLAN.md) describes proposals. Check the actual implementation before treating a proposal as a player rule.

## Measure before tuning

From the project root run `node .agents/skills/nova-race-balance/scripts/benchmark.mjs` before and after changes. Use `--json` to compare results. The script runs in memory without touching saves. Positive lead means the player won. When the player wins, the benchmark advances the remaining racers after the normal finish to measure the first rival's time.

- Compare stock Swift with stock Striker to isolate vehicle choice. Compare stock and equipped Strikers with the same steering policy to isolate the three parts together. Change one part at a time to attribute a difference to a specific part.
- Check the no-steering baseline, the no-boost baseline, constant boost and heat-pulsing. The controller knows the road curvature and current heat every tick. Its results measure balance and potential exploits, never human skill or playtime.
- Inspect late position changes and time gaps on each course. A faster total time can still produce a worse race if the pack separates on lap one. Compare passes on keyboard and touch with real pilots before setting final targets.

## Trace a rule

Start in `src/game/racing/`. Keep gameplay in the 60 Hz simulator and drive HUD, sound and both renderers from it. Keep new race rewards separate from ship upgrades and campaign saves.

- For handling, compare the same inputs at 30, 60 and 120 Hz. Check high-speed rails, racer contact, ramp takeoff, landing, heat cutoff, braking, checkpoint recovery and the finish seam. Beware unwrapped race distance versus distance within a lap.
- For routes and pickups, test both sides of the split and merge. Check swept crossings at maximum legal speed, lane and height, one award per crossing, recovery, pause, retry and simultaneous racers. Make danger readable before the last safe steering point in both camera views. Keep tactical effects weapon-free.
- For progression, run a fresh profile through every gate to the final reward. Check legacy and malformed records, repeat wins, slower wins, quit before finish, reload, equipped parts and a stock vehicle. Reject duplicate payouts and circular unlocks.
- For presentation, use the isolated browser practice in the [testing skill](../nova-game-testing/SKILL.md). Choose **Race mode**, **Championship**, then **Open championship**. Check desktop, portrait and short landscape, WebGL and compatibility graphics, camera changes, pause, touch steering with boost, garage return and a fresh restart. Document any fixtures.

Run `node --test src/game/racing/racing.test.js` first, then the project milestone checks. Report measured changes, failures and untested environments separately.
