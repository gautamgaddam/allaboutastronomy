# VOIDROIT development plan

## Goal and current stage

Build an original, choice driven space flight RPG from the existing playable campaign. Keep the eight chapter flight game working while adding decisions that change missions, relationships, and endings. The current game is a playable prototype: eight chapters, three sectors, eight playable ships from both fleets, FPP/TPP views, combat, scans, docking, and a separate cooperative patrol. Chapter 4 changes the siege and gateway epilogue. Chapter 5 changes the relay fight and can bring Kade into the siege. A full branching RPG, on-foot play, and open world are not present.

Milestone 2 is in progress. Lost Signals introduces an earlier persistent decision, a retry checkpoint and two flight paths. The current campaign supports difficulty levels and temporary overcharge pickups. See the Lost Signals rules below for mission acceptance.

Milestone 1 is implemented: Kade's route is saved and restored, co-op hits use ship size and armor, and Elysium island terrain has a shared visual and collision height sample. The combined gate passed with 32 tests and a production build. Co-op weapon resource parity and timer catch-up remain open for the next rules pass.

## Hangar

Show three launch choices. Story mode launches campaign chapters. Free roam groups solo exploration, cooperative patrol and Scrapjaw. Race mode groups Helion Championship and Gate Run. Preview laps are isolated from race saves. Keep setup and return navigation specific to the chosen activity. See the [design review](NOVA_DESIGN_REVIEW.md).

## Solo combat feedback

Story and Free roam share hit confirmation, cell timers, layered engine and weapon audio and a short kill slowdown. Keep the simulation at 60 Hz. Scale elapsed time once per step and use the slower of approach and kill focus. Debris inherits the destroyed ship’s velocity and has no collision or damage. Only effects advance during the final victory shot. Co-op keeps its server clock.

## Story flight and presentation

The eight chapters now share skippable illustrated dialogue, a three-stage briefing, directional attack warnings, line-of-sight checks, and a 92 BPM score. Follow the [flight guide](../src/game/NOVA.md) with headphones. A new pilot should be able to explain the goal, the most dangerous target and the nearest escape route after each encounter.

| Chapter | What to try |
| --- | --- |
| First Flight | Break a lock behind a sea stack. Restart the first three masts and make a flying pass at the fourth. |
| The Invasion | Compare Lin flying escort with the extra 65 shield points per transport. |
| Into the Shadows | Approach receivers below 100 or use a ridge to mask a faster approach. |
| Lost Signals | Scan the distress beacon. Reload after choosing rescue or pursuit and verify the correct ship and instructions. |
| Behind Enemy Lines | Compare Kade’s support with jamming the relay. Try the first upload with an intact code. |
| The Great Siege | Intercept the torpedoes, then transfer power to the carrier between volleys. |
| Eclipse Rising | Follow the two shield links. Destroy both generators and watch the flagship’s firing pattern. |
| A New Frontier | Choose the transmitter or quarantine switch. Line up and cross the ring before the deadline. |

The 60 Hz simulation owns the cover coordinates, collision shells and firing windows. Dash applies thrust for 21 ticks and recharges in 120. The 3D and compatibility renderers read the same site placements. The lower-detail renderer simplifies lighting, materials and particles.

### Captures from the local game

Compare the [illustrated introduction](story-review/chapter-8.jpg) with the [mission briefing](story-review/briefing.jpg), then check the flight controls over [Elysium](story-review/elysium.png) and at Helion on [desktop](story-review/helion.jpg) and [phone](story-review/phone.jpg).

## Next playtest

Use the [direction review](NOVA_DIRECTION.md) to recruit first-time pilots. Start with the controls in First Flight and the return journey in The Invasion. Record how often players notice the lock warning, use cover intentionally, and understand the consequence of Lin’s choice. Then test the approach and the timer at Helion with the largest ship. Automated completion with ideal aim checks reachability. Human pilots should set the final difficulty and timing.

Measure frame times on the target Mac Studio and a lower-end phone, aiming for 60 and 30 fps respectively. Check the mix on speakers and headphones while firing Fan with Splitter. Keep attack cues audible over the bass.

## Solo adventures

The galaxy map links the three fictional sectors in free roam. A jump or assisted landing temporarily controls the ship and suppresses weapons. Each sector has a marked landing pad and a top-down rover area with three one-time crystal rewards. Travel and exploration leave campaign checkpoints intact.

Gate Run under Race mode uses the fixed flight clock, a countdown, three computer pilots and nine gates. Test crossings across the entire simulation step, recover missed gates and award stars once at the finish. Junior Pilot assists steering and protects the ship while leaving mission objectives active. Keep race times, stars, cosmetics and upgrades local to the pilot. Exclude solo modifiers from co-op.

## Phase 2A · Helion Championship

See the [Phase 2B racing proposal](HELION_RACING_PLAN.md) for the measured difficulty gaps, tactical power-ups and longer league. Use the [race balance skill](../.agents/skills/nova-race-balance/SKILL.md) to reproduce the comparisons.

The Championship event loads the independent `src/game/racing/` module from the hangar. Its own 60 Hz simulator drives the player and seven rivals. Three laps require 42 ordered gate crossings. Main and shortcut lanes share checkpoint progress. Crossing the finish line resolves placing by fractional tick. Podiums unlock the next circuit and free performance parts. First place on Helion earns the cup. Best results determine unlocks, so retries cannot duplicate rewards or erase earlier achievements. Only finished races update records. Local racing settings and equipment use a separate save.

Thrust follows Newton’s second law in fictional distance units per second squared with unit mass. A damped spring targets 1.7 units of clearance above the banked surface. Magnetic ramps use a downward acceleration of 42 units per second squared while airborne. Track-relative heading assistance, lateral damping, speed limits, corner drift, bounded heat and a two-second recovery are arcade rules. Rail contact slows and deflects vehicles. Both graphics paths use the same spline samples and obstacle bounds. Crowd, rock and building details outside the rails are scenery.

Verify identical fixed-step results at 30, 60 and 120 Hz, every AI finish, stock Swift victories, branch recovery, heat bounds, unlocks and save isolation. Check both views and graphics modes with keyboard and touch. Use human trials for difficulty and the three-to-five-minute race target. Online racing and ghost replays remain future work.

## Flight and terrain

In solo flight the boost thrust ramps up over ten simulation steps at 60 Hz. Hull banking follows turns without rotating the firing axis. The chase camera follows part of that bank, the cockpit follows the aim direction and the overhead view stays north up. Reduced motion limits banking and camera effects.

Elysium uses the same height sampler for island meshes and collisions. Vesper and Helion share their terrain triangles with the simulation. Crystal spires and foundry towers use overlapping spheres to approximate their silhouettes. Trees, clouds and distant sky features are decorative. Keep the existing server rules for cooperative patrol.

## Story combat and consequences

Keep the simulator at 60 fixed steps per simulated second. A closing speed of at least 24 units per second within 230 units in the forward cone can trigger combat focus. Only hostile interceptors and bombers qualify. One simulation second of eased focus slows the clock to a minimum 45% of normal speed. The next trigger is allowed after 12 simulation seconds from onset. Physics, mission timers and enemy fire share this clock. Overhead stays north up. The camera and hull roll are presentation effects and cannot change the aim quaternion.

The three selectable patterns have distinct muzzle offsets, spread, per-bolt damage and cooldown. Test clusters and individual targets. A volley charges once and every bolt uses the normal speed and swept collision test. Pickups remain optional. Timers refresh by type and the combat state resets at every encounter. Flight assists and the pattern switch remain separate.

In First Flight, the choice of where to deliver a single battery is settled on the first completed transfer. Changing course clears partial transfer progress. A rescue adds Lin as a vulnerable allied fighter to both convoy chapters. Sending the battery to Storm mast instead gives each transport an additional 65 shield points. Either path must restore all masts, stop the bomber and transmit the order. Losing the bomber encounter or retrying starts the chapter again. The shield or wingmate outcome saves only on success.

Into the Shadows records whether any sensor raised an alarm. Completing all three undetected prevents reinforcements at the first upload in Behind Enemy Lines. The second upload still triggers a pursuit. A failed attempt or a reload during a replay leaves the previous successful result intact. Older saves without these outcomes keep the original escort defenses and patrols. No branch changes credits or first-clear stars.

## Current campaign pass

| Chapter | Primary goal | Pressure and decision |
| --- | --- | --- |
| 1. First Flight | Destroy the scouts, restore four warning masts and return to Aurora. | Intercept the dock raider within 90 seconds and transmit the evacuation order. |
| 2. The Invasion | Escort Tal to Haven, pick up the second transport and cover both crews to Aurora. | Stay within 420 units of Tal to keep moving. Losing either transport fails the chapter. |
| 3. Into the Shadows | Loop three receivers, neutralize the blockade lead and deliver codes to the beacon. | Each receiver can dispatch interceptors above 100 units per second within 500 units. |
| 4. Lost Signals | Scan the wreck, then rescue Nia or recover the courier’s flight recorder. | The successful route changes the siege and gateway epilogue. |
| 5. Behind Enemy Lines | Scan the Dominion relay and transmit three packets in 175 seconds. | Jamming limits resistance. Trusting Kade adds a fighter to each side and brings Kade to the siege. |
| 6. The Great Siege | Protect the carrier through three attack waves. | Intercept bombers and torpedoes. Hold near the coupling to power each of the carrier’s shots. |
| 7. Eclipse Rising | Destroy two defended generators before attacking Veyr’s flagship. | Local fighters threaten heavy ships. Strip shields, breach armor and hit the exposed reactor. |
| 8. A New Frontier | Escort Tal through the gateway, choose who gets access, then escape. | Activate the public transmitter or quarantine switch. Cross in 90 seconds to save the choice and complete the campaign. |

Easy, Medium, and Hard alter hostile pressure and damage through the fixed-step simulation. Temporary overcharge pickups increase player shot damage for a visible duration, then expire automatically. Pickup placement, collection, damage, and expiry are deterministic. The flight Details panel states each structure's role: Aurora Outpost docks and repairs, the distress beacon and Dominion relay can be scanned, and the gateway is a navigation destination. Visual markers agree with the sim's interaction radius.

Time first-time pilots through the full campaign. Record unsuccessful approaches, time spent finding the next objective, and when pilots understand the consequences of failure. The 70–107 minute campaign target needs human playtesting. Scripted pilots can aim instantly and fly ideal paths. Tune encounters after observing players. Future work includes persistent upgrades, pilot roles and more points of interest. Overcharge resets on retry. Encounter variety follows the objective taxonomy used in [Ubisoft's GDC 2023 battle design discussion](https://news.ubisoft.com/en-us/article/3NxX4lLLU7pkebcFDaoOen/gdc-2023-how-mario-rabbids-sparks-of-hope-improved-procedural-generation-with-layered-battles); difficulty selection follows the player control guidance in the [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/allow-gameplay-to-be-fine-tuned-by-exposing-as-many-variables-as-possible/).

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

For each feature: write the observable player rule, identify its state owner, define save and retry behavior, implement the smallest playable encounter, test its invariant, and inspect it in a browser. Revisit balance after playtesting. Keep other games as structural inspiration and all VOIDROIT characters, art, and faction names original.

### Lost Signals playtest rules

The beacon pauses flight for a decision. Choosing creates a fresh flight checkpoint at the beacon with full resources, preserving ship and difficulty on retries. Relaunching Chapter 4 offers that route or a fresh scan. The chapter pays 450 once per campaign run. Commit the route to the story only on success so an abandoned replay leaves the previous ending intact.

- Rescue means repairing a civilian shuttle in proximity, keeping it in formation through successive ambushes and bringing it back to the relay. Losing the shuttle fails the mission. Its pilot flies cover in the siege.
- Pursuit means shadowing a masked courier to collect transmissions, disabling it before it jumps, then recovering the data. Losing contact or missing the intercept fails the mission. The intel flags bombers and gives the fleet time to delay their first strike.
- Both outcomes coexist with Kade's choice and change the gateway epilogue. Measure Chapter 4 against an 8–12 minute first-time target. Speeds and link distances use the game's compressed units.

### Flight overhaul acceptance

Flight remains a 60 Hz compressed simulation. Newton's first and second laws motivate drift and finite acceleration in game units per second squared. Turn rates are radians per second. Assisted pilots get small idle damping and lateral correction under thrust. Simulation pilots can coast and rotate independently. Braking, bounded boost, automatic rotational stabilization and simplified atmosphere are intentional flight aids. Camera zoom must never change a trajectory.

Every chapter must require pilot input. Restore the current encounter on retry, retaining earned choices, difficulty and flight mode. Lose a required civilian or carrier and the mission fails. The gateway choice is made after the convoy clears, persists only on finishing the crossing and determines who controls passage. Earlier saves have no default gateway outcome. Keep rewards unique per chapter in a run. Scripted playtime measures regressions, and first-time pacing needs a separate human playtest.

### Scrapjaw arcade rules

Free roam links to a self-contained arcade simulation in public/Scrapjaw.html. Keep the catalogue, controls, save and simulation separate from Nova. Flight advances 120 fixed substeps per second with bounded acceleration in metres per second squared. Auto-leveling, assisted trench centering, speed caps, automatic recovery, forgiving aim and harmless hull contacts are deliberate concessions for younger pilots. Cannon segments use the same periodic grid and terrain heights as the ship. Only the beams and suspended loads block fire in open crane bays. Decorative background traffic and distant sky rocks are scenery. Local mines and breakable rocks give scrap, with one star for each three destroyed. Progress lasts for the session. Reduced motion limits cockpit roll, camera kick and speed effects.
