---
name: nova-game-brief
description: Turn informal Nova Frontier requests, screenshots, reviews or bug reports into a scoped game development brief with player outcomes, physics constraints and acceptance checks. Use before planning, coding or delegating work on this project.
---

# Interpret the request

Read the current game development skill and the relevant source. Keep the latest user correction, requested deliverable and previous decisions intact. Treat a reference as inspiration and distinguish a desired change from a request to explain existing behavior. Preserve the player's words for labels, symptoms and goals. Never silently add features or approval gates.

For a small change, keep the brief internal. For a large change, summarize the player outcome and main assumption in one short update. Ask a focused question only when the answer materially changes the design. If a player asks to see alternatives first, compare the same state, viewport and controls in each.

## Brief for implementation or handoff

1. Identify the mode, starting save, input device, camera, current symptom and expected player-visible result. Trace the path into and back out of the affected activity. Check whether a problem is in navigation, rendering, simulation or persistence.
2. Identify what stays stable. Keep a single campaign. Preserve authored encounters, saves and accessible settings. Check shared components before adding controls.
3. Specify the change in player terms. For a mission include a reason to act, objective, changing situation, failure, recovery and consequence. For UI include focus, touch, small screens, motion and fallback graphics. Match the active design and use original assets.
4. For physics identify units, forces, maximum speed, timestep, reference frame, contact geometry and boundary cases. Keep rules in the simulation. Reproduce with the same inputs at different render rates. Distinguish intended assists, limits and recovery from physical motion. Do not tune difficulty from one automated run.
5. Define observable pass conditions, one likely regression and how to verify both. Use nova-game-testing for checks. If delegating, include these constraints and file ownership in the handoff. Report what was tested and what remains uncertain.

Example — The final gateway should count only a forward crossing with room for the hull. Verify a rim miss, reverse pass, boost crossing and retry.

## VOIDROIT visual brief

For Scrapjaw-inspired work, treat composition as part of the request. The 3D scene can have realistic lighting and machinery while the flight UI uses crisp pixel art. The upper-left riveted instrument shows an original pilot helmet, gold SCRAP label, five-digit counter, segmented weapon heat and three-kill module progress. Put orders beside the instrument and keep the center clear for a cream sight, lime lock corners and momentary hit feedback. Respect the player's saved Boost, Missiles and Fire positions. Check the touch layout at 667 × 375 and in portrait before describing the visual result.

Shield belongs on the left edge and hull on the right. Fill from the bottom, drain from the top, show both on damage, fade after four simulation seconds and preserve critical warnings. Keep percentages available in Pause. Treat the drag prompt as temporary onboarding. Describe which of these controls and states changed, including any fallback limitations.
