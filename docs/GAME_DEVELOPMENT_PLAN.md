# Nova Frontier development plan

## Goal and current stage

Build an original, choice driven space flight RPG from the existing playable campaign. Keep the eight chapter flight game working while adding decisions that change missions, relationships, and endings. The current game is a playable prototype: eight chapters, three sectors, three playable allied ships, FPP/TPP views, combat, scans, docking, and a separate cooperative patrol. One chapter-five decision changes the relay fight and brings Kade into the siege. A full branching RPG, on-foot play, and open world are not present.

The immediate milestone is to make the existing choice durable and establish explicit simulation and story rules before adding more branches.

Milestone 1 is implemented: Kade's route is saved and restored, co-op hits use ship size and armor, and Elysium island terrain has a shared visual and collision height sample. The combined gate passed with 32 tests and a production build. Co-op weapon resource parity and timer catch-up remain open for the next rules pass.

## Known rule gaps found in the first audit

| Gap | Player effect | Status |
| --- | --- | --- |
| Elysium island meshes rose above an ocean-only collision sphere. | A ship could fly through visible cliffs. | Island terrain now has a heightfield collider using the renderer's samples. Decorative rocks and spires remain scenery. |
| Cooperative projectile hits used one radius and damage value for every ship. | Large hulls could appear hit without registering, and armor felt inconsistent. | Server hits now use each ship's radius and armor. |
| Cooperative firing does not enforce the local energy and heat gates. | Weapons behave differently between solo and co-op. | Open: share or deliberately specify mode rules, then test firing limits. |
| The cooperative server advances one tick per timer callback even after a delay. | An overloaded server can run in slow motion. | Open: add bounded elapsed-time catch-up and measure its behavior. |

## Game rules that future features must preserve

| System | Current rule | Development rule |
| --- | --- | --- |
| Flight | Local forward is `-Z`. W/S thrust, A/D strafe, R/V lift, Q/E roll, arrows steer. | A new ship or control mode must use the same axes and be learnable in both FPP and TPP. |
| Time | Simulation advances in 1/60 second fixed steps. | Results must not depend on render frame rate. Clamp long frame gaps and nonfinite input. |
| Motion | Thrust changes velocity; no input preserves drift when assist is off. Assist slows an idle ship. Ships have speed caps. | Treat thrust as acceleration in fictional units. Document any assistance or cap as a player-facing rule. |
| Space environment | Elysium has light atmosphere effects near its surface; planet and asteroid collisions use approximate spheres. | Keep the collision boundary close to visible surfaces. Prevent tunneling at high speed. Add gravity or orbital motion only with an explicit, tested model. |
| Combat | Projectiles travel along segments; shields absorb damage before hull. Heat, energy, cooldown, and boost constrain actions. | Make hit detection, damage order, and resource bounds deterministic. The same scenario should resolve identically on retry. |
| Campaign | Chapters unlock in order. Mission objectives decide success or failure. Rewards pay once. | Every new choice must alter a concrete mission, relationship, or ending; retry must not duplicate rewards. Persist consequences for the chapters that use them. |
| Cooperative patrol | The server owns shared enemies, hits, room state, and snapshots. | Do not trust a client to award damage, progress, or rewards. Keep this mode separate until the story model is designed for multiplayer. |

These are gameplay laws for a fictional, compressed universe. They are not a claim of accurate orbital simulation. Newton's first and second laws motivate inertia and thrust acceleration, while assisted braking, maximum speeds, simplified gravity, shield behavior, and gateway travel are deliberate rules for pacing. The units are game units, game units per second, radians per second, and seconds; no conversion to SI distances is asserted. See [NASA on Newton's laws](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/) and [fixed timestep design](https://new.gafferongames.com/post/fix_your_timestep/).

## Milestones

| Order | Outcome | Acceptance gate |
| --- | --- | --- |
| 1. Rule foundation and durable choice | Document rules, verify flight invariants, persist Kade's choice across refresh and retries, and align co-op hit rules with ship sizes. | Reload at chapter five or six retains the choice and its gameplay effect; large ships receive hits across their hull; fixed step and campaign tests pass. |
| 2. Meaningful campaign branches | Add a few decisions across existing chapters: rescue versus intel, trust versus secrecy, and gateway access. Define flags and consequences before writing dialogue. | Each choice changes at least one encounter or ally and contributes to an ending; branches remain completable. |
| 3. Roles and progression | Add a small set of original pilot backgrounds or roles with distinct abilities and mission options. Balance ship choice separately. | Each role has a useful difference, no role blocks the main story, and upgrades cannot break resource bounds. |
| 4. World and encounter depth | Add explorable points of interest, environmental hazards, varied enemy tactics, and better sector navigation. | Navigation and hazards are readable in both camera modes; performance and collision remain fair. |
| 5. Narrative release | Resolve crew relationships, faction standing, and multiple original endings. Improve presentation, accessibility, audio, and onboarding. | Every ending follows recorded choices; a new player can finish without developer instructions. |
| 6. Optional expansion | Prototype on-foot exploration only after the flight campaign is cohesive. Production multiplayer needs authentication, durable storage, and operations work. | Separate design and feasibility review before either expansion is promised. |

## Milestone workflow

For each feature: write the observable player rule, identify its state owner, define save and retry behavior, implement the smallest playable encounter, test its invariant, and inspect it in a browser. Revisit balance after playtesting. Keep other games as structural inspiration and all Nova Frontier characters, art, and faction names original.
