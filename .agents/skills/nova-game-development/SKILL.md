---
name: nova-game-development
description: Plan, implement, or review Nova Frontier gameplay, campaign choices, flight physics, and multiplayer rules in this repository.
---

# Nova Frontier game development

Read `src/game/NOVA.md` for the current game and `docs/GAME_DEVELOPMENT_PLAN.md` for the agreed scope and milestones. Inspect the current code before changing a rule.

## Source of truth

- `src/game/novaSim.js` owns single player rules: fixed step state, ship control, collisions, combat, objectives, rewards, and story consequences.
- `server/nova-server.js` owns cooperative room state. Keep client inputs bounded and server decisions authoritative.
- `src/game/novaWorld.js` and `src/game/novaCompatibility.js` draw the same game state. Visual terrain may be richer than collision geometry; document that difference when it affects play.
- `src/game/NovaGame.jsx` presents choices and HUD feedback. A displayed choice must have a tested gameplay consequence.

## Rules and physics

- Keep gameplay simulation deterministic at `FIXED_STEP = 1/60`. Render frame time must not change mission outcomes. Clamp or reject nonfinite inputs and preserve normalized ship quaternions.
- Ship motion uses thrust acceleration and inertia in fictional compressed units. Assisted braking, speed caps, shield regeneration, simplified atmosphere, and sector boundaries are intentional game rules. Do not describe these as physical orbital mechanics.
- If a change uses a real physical law, name the law and its unit assumptions in the plan. If a law is bent for playability, name the exception and what the player will observe.
- Keep visual geometry and collision shells close enough for fair hits. Check fast movement against world surfaces and projectile segments against targets.
- Define mission success, failure, reward, save, and retry behavior before adding a story branch. Make choices persist for the span their consequences require.
- Use original worldbuilding; Star Wars and other games can guide structure, but do not copy protected characters or art.

## Verification

Test meaningful invariants: frame cadence independence, resource bounds, collision behavior, choice consequences, and campaign progression. Run `npm test` and `npm run build` at the milestone gate. Include a browser check for visual or control changes when possible.
