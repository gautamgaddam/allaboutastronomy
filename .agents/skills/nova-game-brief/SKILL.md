---
name: nova-game-brief
description: Turn informal Nova Frontier and Scrapjaw requests, screenshots, reviews or bug reports into a scoped game development brief with player outcomes, physics constraints and acceptance checks. Use before planning, coding or delegating work on this project.
---

# Interpret the request

Read the current game development skill and the relevant source. Keep the latest user correction, requested deliverable and previous decisions intact. Treat a reference as inspiration and distinguish a desired change from a request to explain existing behavior. Preserve the player's words for labels, symptoms and goals. Never silently add features or approval gates.

For a small change, keep the brief internal. For a large change, summarize the player outcome and main assumption in one short update. Ask a focused question only when the answer materially changes the design. If a player asks to see alternatives first, compare the same state, viewport and controls in each.

## Brief for implementation or handoff

1. Identify the mode, starting save, input device, camera, current symptom and expected player-visible result. Trace the path into and back out of the affected activity. Check whether a problem is in navigation, rendering, simulation or persistence.
2. Identify what stays stable. Story, Free Roam and Race are the three launch choices. Scrapjaw is a separate arcade activity reached from Free Roam. Gate Run is a ship event in Race. Keep their currencies, inputs and saves distinct. Check shared components before adding another control.
3. Specify the change in player terms. For a mission include a reason to act, objective, changing situation, failure, recovery and consequence. For UI include focus, touch, small screens, motion and fallback graphics. Match the active design and use original assets.
4. For physics identify units, forces, maximum speed, timestep, reference frame, contact geometry and boundary cases. Keep rules in the simulation. Reproduce with the same inputs at different render rates. Distinguish intended assists, limits and recovery from physical motion. Do not tune difficulty from one automated run.
5. Define observable pass conditions, one likely regression and how to verify both. Use nova-game-testing for checks, nova-race-balance for hover racing and scrapjaw-playtest for arcade changes. If delegating, include these constraints and file ownership in the handoff. Report what was tested and what remains uncertain.

Example for “they go through those rings” — first identify a portal, checkpoint or obstacle. A checkpoint should score exactly once on a forward crossing within its opening, even at boost speed. Test a rim miss, a reverse pass and retry. A portal or solid rim has different rules.
