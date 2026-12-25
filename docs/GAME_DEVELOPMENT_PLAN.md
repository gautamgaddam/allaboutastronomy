# VOIDROIT campaign development

One campaign follows an Aurora salvage pilot through the Helion War. Keep the hangar focused on the next briefing, ship upgrades and flight settings. Play at /game/. The [flight guide](../src/game/NOVA.md) lists controls.

## Flight and recovery

Advance physics at 120 fixed steps per simulated second. Cruise accelerates toward 69% of ship speed, looks ahead 0.6 seconds for terrain and gives way to manual thrust and braking. An evasive roll uses 42 ticks of sideways thrust and a separate visual spin. Dock plates use swept, hull-expanded boxes. Gantry modules use approximate spheres. Normal impacts above 14 units per second can damage shields. Finer panels and rotor blades are decorative.

Save active stage transitions locally. Rebuild scene geometry and equipment on load. Resume only a compatible checkpoint. Preserve the pilot’s current funds and previously earned choices. Restart remains available if the saved stage is hard to recover from.

## Story flight and presentation

The eight chapters now share skippable illustrated dialogue, a three-stage briefing, directional attack warnings, line-of-sight checks, and a 92 BPM score. Follow the [flight guide](../src/game/NOVA.md) with headphones. A new pilot should be able to explain the goal, the most dangerous target and the nearest escape route after each encounter.

| Chapter | What to try |
| --- | --- |
| The Breaker Yard | Break a lock behind a sea stack. Restart the first three masts and make a flying pass at the fourth. |
| Burning Skies | Compare Lin flying escort with the extra 65 shield points per transport. |
| Frostline | Approach receivers below 100 or use a ridge to mask a faster approach. |
| Lost Signals | Scan the distress beacon. Reload after choosing rescue or pursuit and verify the correct ship and instructions. |
| Eclipse Forge | Compare Kade’s support with jamming the relay. Try the first upload with an intact code. |
| The Great Siege | Intercept the torpedoes, then transfer power to the carrier between volleys. |
| Eclipse Rising | Follow the two shield links. Destroy both generators and watch the flagship’s firing pattern. |
| A New Frontier | Choose the transmitter or quarantine switch. Line up and cross the ring before the deadline. |

The 120 Hz simulation owns the cover coordinates, collision shells and firing windows. The evasive roll applies thrust for 42 ticks and recharges in 240. The 3D and compatibility renderers read the same site placements. The lower-detail renderer simplifies lighting, materials and particles.

## Next playtest

Use the [direction review](NOVA_DIRECTION.md) to recruit first-time pilots. Start with the controls in The Breaker Yard and the return journey in Burning Skies. Record how often players notice the lock warning, use cover intentionally, and understand the consequence of Lin’s choice. Then test the approach and the timer at Helion with the largest ship. Automated completion with ideal aim checks reachability. Human pilots should set the final difficulty and timing.

Measure frame times on the target Mac Studio and a lower-end phone, aiming for 60 and 30 fps respectively. Check the mix on speakers and headphones while firing Fan with Splitter. Keep attack cues audible over the bass.

## Flight and terrain

In solo flight the boost thrust ramps up over twenty simulation steps at 120 Hz. Hull banking follows turns without rotating the firing axis. The chase camera follows part of that bank, the cockpit follows the aim direction and the overhead view stays north up. Reduced motion limits banking and camera effects.

Elysium uses the same height sampler for island meshes and collisions. Vesper and Helion share their terrain triangles with the simulation. Crystal spires and foundry towers use overlapping spheres to approximate their silhouettes. Trees, clouds and distant sky features are decorative.

## Story combat and consequences

Keep the simulator at 120 fixed steps per simulated second. A closing speed of at least 24 units per second within 230 units in the forward cone can trigger combat focus. Only hostile interceptors and bombers qualify. One simulation second of eased focus slows the clock to a minimum 45% of normal speed. The next trigger is allowed after 12 simulation seconds from onset. Physics, mission timers and enemy fire share this clock. Overhead stays north up. The camera and hull roll are presentation effects and cannot change the aim quaternion.

The three selectable patterns have distinct muzzle offsets, spread, per-bolt damage and cooldown. Test clusters and individual targets. A volley charges once and every bolt uses the normal speed and swept collision test. Pickups remain optional. Timers refresh by type and the combat state resets at every encounter. Flight assists and the pattern switch remain separate.

In The Breaker Yard, the choice of where to deliver a single battery is settled on the first completed transfer. Changing course clears partial transfer progress. A rescue adds Lin as a vulnerable allied fighter to both convoy chapters. Sending the battery to Storm mast instead gives each transport an additional 65 shield points. Either path must restore all masts, stop the bomber and transmit the order. Retry preserves a compatible stage. Restart begins the chapter again. The shield or wingmate outcome saves only on success.

Frostline records whether any sensor raised an alarm. Completing all three undetected prevents reinforcements at the first upload in Eclipse Forge. The second upload still triggers a pursuit. A failed attempt or a reload during a replay leaves the previous successful result intact. Older saves without these outcomes keep the original escort defenses and patrols. No branch changes credits or first-clear stars.

## Current campaign pass

| Chapter | Primary goal | Pressure and decision |
| --- | --- | --- |
| 1. The Breaker Yard | Destroy the scouts, restore four warning masts and return to Aurora. | Intercept the dock raider within 90 seconds and transmit the evacuation order and escape through the outer gantry. |
| 2. Burning Skies | Escort Tal to Haven, pick up the second transport and cover both crews to Aurora. | Stay within 420 units of Tal to keep moving. Losing either transport fails the chapter. |
| 3. Frostline | Loop three receivers, neutralize the blockade lead and deliver codes to the beacon. | Each receiver can dispatch interceptors above 100 units per second within 500 units. |
| 4. Lost Signals | Scan the wreck, then rescue Nia or recover the courier’s flight recorder. | The successful route changes the siege and gateway epilogue. |
| 5. Eclipse Forge | Scan the Dominion relay and transmit three packets in 175 seconds. | Jamming limits resistance. Trusting Kade adds a fighter to each side and brings Kade to the siege. |
| 6. The Great Siege | Protect the carrier through three attack waves. | Intercept bombers and torpedoes. Hold near the coupling to power each of the carrier’s shots. |
| 7. Eclipse Rising | Destroy two defended generators before attacking Veyr’s flagship. | Local fighters threaten heavy ships. Strip shields, breach armor and hit the exposed reactor. |
| 8. A New Frontier | Escort Tal through the gateway, choose who gets access, then escape. | Activate the public transmitter or quarantine switch. Cross in 90 seconds to save the choice and complete the campaign. |

Easy, Medium, and Hard alter hostile pressure and damage through the fixed-step simulation. Temporary overcharge pickups increase player shot damage for a visible duration, then expire automatically. Pickup placement, collection, damage, and expiry are deterministic. The flight Details panel states each structure's role: Aurora Outpost docks and repairs, the distress beacon and Dominion relay can be scanned, and the gateway is a navigation destination. Visual markers agree with the sim's interaction radius.

Time first-time pilots through the full campaign. Record unsuccessful approaches, time spent finding the next objective, and when pilots understand the consequences of failure. The 70–107 minute campaign target needs human playtesting. Scripted pilots can aim instantly and fly ideal paths. Tune encounters after observing players.  Overcharge resets on retry. Encounter variety follows the objective taxonomy used in [Ubisoft's GDC 2023 battle design discussion](https://news.ubisoft.com/en-us/article/3NxX4lLLU7pkebcFDaoOen/gdc-2023-how-mario-rabbids-sparks-of-hope-improved-procedural-generation-with-layered-battles); difficulty selection follows the player control guidance in the [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/allow-gameplay-to-be-fine-tuned-by-exposing-as-many-variables-as-possible/).
## Game rules that future features must preserve

| System | Current rule | Development rule |
| --- | --- | --- |
| Flight | Local forward is `-Z`. W/S thrust, A/D strafe, R/V lift, Q/E roll, arrows steer. | A new ship or control mode must use the same axes and be learnable in both FPP and TPP. |
| Time | Simulation advances in 1/120 second fixed steps. | Results must not depend on render frame rate. Clamp long frame gaps and nonfinite input. |
| Motion | Thrust changes velocity; no input preserves drift when assist is off. Assist slows an idle ship. Ships have speed caps. | Treat thrust as acceleration in fictional units. Document any assistance or cap as a player-facing rule. |
| Space environment | Elysium has light atmosphere effects near its surface; planet and asteroid collisions use approximate spheres. | Keep the collision boundary close to visible surfaces. Prevent tunneling at high speed. Add gravity or orbital motion only with an explicit, tested model. |
| Combat | Projectiles travel along segments; shields absorb damage before hull. Heat, energy, cooldown, and boost constrain actions. | Make hit detection, damage order, and resource bounds deterministic. The same scenario should resolve identically on retry. |
| Campaign | Chapters unlock in order. Mission objectives decide success or failure. Rewards pay once. | Every new choice must alter a concrete mission, relationship, or ending; retry must not duplicate rewards. Persist consequences for the chapters that use them. |

These are gameplay laws for a fictional, compressed universe. They are not a claim of accurate orbital simulation. Newton's first and second laws motivate inertia and thrust acceleration, while assisted braking, maximum speeds, simplified gravity, shield behavior, and gateway travel are deliberate rules for pacing. The units are game units, game units per second, radians per second, and seconds; no conversion to SI distances is asserted. See [NASA on Newton's laws](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/) and [fixed timestep design](https://new.gafferongames.com/post/fix_your_timestep/).

## Milestone workflow

For each feature: write the observable player rule, identify its state owner, define save and retry behavior, implement the smallest playable encounter, test its invariant, and inspect it in a browser. Revisit balance after playtesting. Keep other games as structural inspiration and all VOIDROIT characters, art, and faction names original.

### Lost Signals playtest rules

The beacon pauses flight for a decision. Choosing creates a fresh flight checkpoint at the beacon with full resources, preserving ship and difficulty on retries. Relaunching Chapter 4 offers that route or a fresh scan. The chapter pays 450 once per campaign run. Commit the route to the story only on success so an abandoned replay leaves the previous ending intact.

- Rescue means repairing a civilian shuttle in proximity, keeping it in formation through successive ambushes and bringing it back to the relay. Losing the shuttle fails the mission. Its pilot flies cover in the siege.
- Pursuit means shadowing a masked courier to collect transmissions, disabling it before it jumps, then recovering the data. Losing contact or missing the intercept fails the mission. The intel flags bombers and gives the fleet time to delay their first strike.
- Both outcomes coexist with Kade's choice and change the gateway epilogue. Measure Chapter 4 against an 8–12 minute first-time target. Speeds and link distances use the game's compressed units.

### Flight overhaul acceptance

Flight remains a 120 Hz compressed simulation. Newton's first and second laws motivate drift and finite acceleration in game units per second squared. Turn rates are radians per second. Assisted pilots get small idle damping and lateral correction under thrust. Simulation pilots can coast and rotate independently. Braking, bounded boost, automatic rotational stabilization and simplified atmosphere are intentional flight aids. Camera zoom must never change a trajectory.

Every chapter must require pilot input. Restore the current encounter on retry, retaining earned choices, difficulty and flight mode. Lose a required civilian or carrier and the mission fails. The gateway choice is made after the convoy clears, persists only on finishing the crossing and determines who controls passage. Earlier saves have no default gateway outcome. Keep rewards unique per chapter in a run. Scripted playtime measures regressions, and first-time pacing needs a separate human playtest.
