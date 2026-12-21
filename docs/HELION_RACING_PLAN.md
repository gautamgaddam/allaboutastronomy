# Nova Frontier · Helion Racing League

**Phase 2B proposal** · Weapon-free hover racing · Single player · Keyboard and touch

The first three races teach the player to drive. The league gives them reasons to come back. Aim for a final lap where the player can see a rival ahead, read the hazard, choose a line and make a pass. Every vehicle and upgrade comes from a racing achievement. Keep Free Roam, Gate run, Junior Pilot, the story and co-op independent.

## 1. What needs fixing first

The current three courses share a fork from distance 340 to 800, a constant road width outside that split and 14 checkpoints per lap. The simulator assists heading. Steering counters lateral forces, so even a driver holding two keys can follow the circuit. Rivals have different braking and passing habits, but share one pace formula, a periodic boost schedule and stock vehicles. The player can combine three upgrades.

Run `node .agents/skills/nova-race-balance/scripts/benchmark.mjs` from the project root. This baseline covers seven input and vehicle combinations on each course at all three difficulty levels. The controller reads curvature and heat 60 times per second. It takes the main road without drifting or braking. Positive values below are seconds ahead of the fastest AI. After a player win the benchmark lets the remaining racers continue to measure the gap.

| Hard, all three laps | Swift, hold boost | Striker, hold boost | Equipped Striker, hold boost | Equipped Striker, pulse boost |
| --- | ---: | ---: | ---: | ---: |
| Elysium Coast | 4.65 | 19.44 | 34.19 | 53.44 |
| Vesper Canyon | 10.17 | 25.70 | 42.23 | 65.13 |
| Helion Circuit | 7.77 | 23.77 | 40.97 | 59.97 |

- **Handling** · On Easy, holding throttle and boost without steering placed second, first and second respectively. The Vesper win survived 72 contact episodes. Retain heading guidance but make line choice matter at every level.
- **Competition** · The stock Swift won on Medium by 41–51 seconds with continuous boost. On Hard it had zero position changes after the first ten seconds on all three circuits. Human results still need measurement.
- **Equipment** · On Hard, changing from stock Swift to stock Striker alone saved about 15–16 seconds. The racing engine, stabilizer fins and radiator together saved another 15–17 seconds on the Striker. Balance both the craft and the parts.
- **Heat** · The equipped Striker gained a further 19–23 seconds by enabling boost only below 96% heat. This tick-perfect tactic avoided all lockouts. Deliberate bursts should be easier and more effective for a human than rapid tapping.

### Reference update

The [official Speed Legends announcement](https://www.starwars.com/news/star-wars-galactic-racer-dlc) dated December 7, 2026 describes eight pilot scenarios and bonuses for podium finishes. The [developer's update notes](https://steamcommunity.com/app/4078430/announcements/) also list additional parts. Use those ideas for vehicle-specific challenges and rewards. The [official vehicle guide](https://www.starwars.com/news/star-wars-galactic-racer-vehicle-guide) highlights steering tradeoffs between classes. In Nova, different racing lines, power management and recognizable rivals should tell the story. Keep all characters, silhouettes, locations, audio and art original.

## 2. Difficulty that rewards driving

Change decisions first. Give each AI a preview of the next bends, available lanes, pickups and the safe braking point. Score the main route and bypass by expected time, heat and traffic. Set rival equipment before the countdown, display it in the grid preview and keep it fixed through the race. Use the player's collision, speed, cooldown, pickup and recovery rules for everyone. No mid-race speed bonuses based on position.

| Setting | Rival behavior | Player support |
| --- | --- | --- |
| Easy | Conservative passing, early braking, occasional missed pickup | Full racing line, early hazard calls, optional auto-use |
| Medium | Drafting, route choice and braking before tight turns | Corner hints and recommended pickup timing |
| Hard | Defend one lane, save cooling for the next straight, take clear shortcuts | Hazard warnings and normal HUD |
| Expert | Compare routes two corners ahead, exploit weak exits, use tuned equipment | Optional racing line, hazard warnings |
| Legend | Best validated lines, low reaction delay, timed boosts and vehicle-specific tactics | Same warnings and accessibility settings |

Keep the first three selectable. Unlock Expert with the Helion Cup and Legend with the third series trophy. Allow choosing any unlocked difficulty for career events. Record results separately by event, difficulty and rules version. An optional assistance toggle stays available at every level.

- **Corners and contact** · Use upcoming curvature to show a recommended entry speed. Exceeding it increases outward drift. A sustained scrape costs speed until the driver steers clear. Teach this on a wide first turn, then introduce alternating inside gates with generous recovery lanes. Leave auto-throttle accessible.
- **Boost** · Keep the current 100% cutoff and 40% restart. Try a 0.35-second cooling delay after release, with passive deceleration starting immediately. Test long bursts, short taps and exact threshold pulsing. Keep a clear ready sound and heat indicator.
- **Racecraft** · A throttle press within the first 0.2 seconds after GO grants a short acceleration bonus. Draft within 8–28 units and one vehicle width behind a rival for one second to earn a two-second passing burst when pulling out. A controlled drift through a marked bend with no contact vents 10 heat once at corner exit. These are driving techniques everyone can learn.
- **Rival identities** · Orin probes shortcuts, Mako protects the inside, Tess brakes late, Zev saves boost for the finish, Ari takes safe lines, Linn drafts and Rhea targets cooling zones. Show a call sign and gap near the minimap. Each gets a short introduction, a distinct livery and a rematch in the final series.
- **Balance targets** · On Hard, aim for a clean stock Swift win by 1–6 seconds. Keep the fastest equipped benchmark within 10 seconds of the best rival on each track. Target a rival within three seconds at the last lap split in at least half of matched Hard trials. Easy should allow mistakes while still requiring steering for a podium. Tune at least one viable stock setup for every event. Treat these as test targets pending player trials.

## 3. Tactical power-ups

Place three clearly marked pickup choices per lap, each with two lanes offering different items. Use identical per-racer availability so a driver ahead cannot take every item. Holding one item blocks further collection. Press F or tap Use to activate. Only one timed item can be active. Mark the chosen lane as spent until the next lap. Recovery clears carried effects and preserves spent choices. Pause freezes timers and retry resets the race. Prevent duplicates at the split, merge and lap seam.

| Pickup | Proposed effect | Best use |
| --- | --- | --- |
| Cryo Cell | Vent 35 heat immediately, respecting the 40% restart rule | Before a long sprint |
| Pulse Drive | Accelerate at boost thrust for 2 seconds without adding boost heat | After braking or a collision |
| Impact Veil | Halve speed lost on the next impact within 5 seconds, keep physical deflection | Crowded chicanes |
| Vector Fins | Raise steering response 20% for 4 seconds | Tight canyon sequence |
| Anchor Field | Cancel crosswind and stabilize landing for 5 seconds | Exposed bridge or jump |
| Flux Filter | Block environmental heat for 6 seconds, preserve normal engine heat | Reactor field |
| Slipstream Coil | Double the time window for a draft pass from 2 to 4 seconds on the next eligible exit within 8 seconds | Overtaking |
| Survey Beacon | Highlight the faster open route, hazards and recommended braking points for 8 seconds | Blind split in poor visibility |

Use the normal boosted speed cap for all bursts. A locked engine cannot activate Pulse Drive. Show why an item is unavailable and retain it. Give each pickup a silhouette, icon, name, short audio cue and countdown. No weapons, enemy debuffs, invulnerability, forced loss of steering or skipped checkpoints.

**First playable example.** On the second lap at Vesper, a crane lowers a cargo frame onto the inside lane. Amber floor arrows announce it two seconds ahead. Orin dives into the mine tunnel. The player can take Vector Fins into the bypass or pick up a Cryo Cell, brake around the frame and boost on the exit. The timing panel at the merge shows which choice gained time.

## 4. Places that change the race

Use a three-lap rhythm. Lap one teaches the layout, lap two changes one hazard, lap three opens a risky passing route. Script the sequence by event and lap. Signal the safe lane at least two seconds in advance at maximum attainable speed. Never close every lane. Keep world events outside the driving corridor unless they have matching collision geometry.

| Circuit | Setting and detail | Driving decision |
| --- | --- | --- |
| Elysium Coast | Sunlit spray, fishing skiffs, cliff arches and a rising tide | Long cooling shallows or short waterfall chute |
| Vesper Canyon | Dust fronts, working ore cranes, freight lifts and illuminated mine shafts | Brake for cargo or drift through the tunnel |
| Helion Circuit | A live reactor, glowing maintenance drones and a cheering night crowd | Heat through the core or take the cooler glass bridge |
| Kestrel Flats | Salt mirrors, twin suns and a drifting storm wall | Sheltered switchbacks or a crosswind sprint |
| Nacre Rift | Fractured ice, auroras and steaming vents | Low-grip lake crossing or a banked cavern |
| Meridian Foundry | Orbital shipyard, welding sparks and a carrier launching above the track | Time a magnetic jump or take a stable service ring |

Give each course its own fork locations, widths and merge angles. Use a shared route representation for AI, player contact, signage and the map. Preserve ordered gate progress on both paths. Add engine whine under load, muffled tunnel reverb, crowd swells on passes, a final-lap percussion layer and captioned pit warnings. Reduced motion suppresses camera kick, strobing and heavy particle trails. Compatibility graphics retain every racing cue.

## 5. A career with a real finish line

Proposed full season · **six circuits, 24 events, eight vehicles, 18 performance parts and 72 medals**. Preserve the first cup and all existing unlocks. New events vary by route, conditions and objective. They never require buying upgrades or replaying a completed race for currency.

| Series | Events | Unlock rule and fixtures |
| --- | ---: | --- |
| Helion Cup | 3 | Existing Coast and Canyon podiums, then first on Helion. Preserve the six current parts and four vehicles. |
| Frontier Tour | 6 | One race on each circuit. Start with Kestrel, Nacre and Meridian, then return to the original three under new conditions. A podium opens the next event. Win the last race. |
| Specialist Trials | 8 | One time trial per vehicle, each with a fixed loaner. Open all eight after Frontier. Earn bronze in each to complete the series. |
| Champions League | 7 | One feature race per named rival in the order Ari, Linn, Rhea, Orin, Mako, Tess, Zev. Visit the six circuits in table order and finish under the lights at Helion. Podium to advance and win the final. |

Each grid race awards bronze for a podium, silver for second or better and gold for winning. Award lower medals too. For time trials, lock a tested reference time per vehicle and track at release. Set bronze at 125%, silver at 112% and gold at 103% of that time. Show the thresholds upfront. Keep only the best medals per event across difficulties. Higher difficulty adds badges and liveries. First place on a lower difficulty remains a valid route to performance upgrades.

**Vehicle rewards.** A Frontier podium on Kestrel earns the Gale, a stable crosswind racer. Nacre earns the Lynx, a light drift craft. Meridian earns the Forge, a heavy racer that resists impact slowdown. Winning Frontier unlocks the Halo, a draft specialist. All four need a visible strength and weakness, a recognizable silhouette, a distinct cockpit and their own engine note. Keep the four existing craft competitive.

**Specialist Trials.** Pair the Swift with a clean Coast run, Vortex with Canyon drift gates, Striker with Helion sprint sectors, Zenith with Helion heat management, Gale with Kestrel crosswinds, Lynx with Nacre ice, Forge with Meridian landings and Halo with a paced draft run on the Coast. The trial clock decides the medal. Preview the relevant technique and reference line before launch. The Halo trial uses a non-colliding pace vehicle that provides a draft.

**Twelve further parts.** Award one at each medal total below. The player selects one engine, one handling and one thermal part. Require a side effect for every powerful new option. Start with these tradeoffs and tune from the benchmark.

| Medals | Part and slot | Benefit and cost |
| ---: | --- | --- |
| 10 | Launch rotor · Engine | 15% more thrust below half speed, 3% less top speed |
| 13 | Crosswind rudder · Handling | 35% less wind push, 5% less turn response |
| 16 | Vent jacket · Thermal | 25% faster cooling while braking, 5% shorter boost |
| 19 | Tow intake · Engine | Draft charges 25% faster, 5% weaker solo thrust |
| 22 | Landing coils · Handling | 20% quicker landing stabilization, 5% less drift authority |
| 25 | Heat sink · Thermal | 15% less environmental heat, 5% slower passive cooling |
| 28 | Corner motor · Engine | 10% more thrust on drift exit for one second, 3% less top speed |
| 31 | Gyro rails · Handling | 15% less side deflection, 5% less steering response |
| 34 | Sprint reservoir · Thermal | 12% longer boost, 10% slower cooldown |
| 37 | High gear · Engine | 5% higher top speed, 12% less launch thrust |
| 40 | Drift vanes · Handling | 12% quicker drift entry, 8% slower recovery |
| 43 | Regenerator · Thermal | Five extra heat vented per clean drift, 5% shorter boost |

At 48 medals award a team livery, at 60 a custom exhaust and at 72 a gold championship plate. Show complete ownership separately from the three equipped parts. Provide a route to 72 medals without grinding. Award one-time rewards from stored best results, never by adding the same medal again.

## 6. Build and verification order

1. **Baseline and balance.** Bring the local race source, tests and current game build into sync. Save a benchmark report. Fix rail riding and rapid boost cycling, then tune AI lane choices and equipment. Keep the 60 Hz clock, bounded inputs and shared geometry. Use the [race balance skill](../.agents/skills/nova-race-balance/SKILL.md).
2. **Playable Vesper update.** Add the cargo hazard, draft pass, clean drift, Cryo Cell, Vector Fins and Impact Veil. Test with seven opponents in both views and renderers. Verify players understand the split and can use an item without releasing steering.
3. **Complete the original three tracks.** Add the remaining five pickups, lap variants, rival behaviors, sound and feedback. Compare telemetry for every craft, with and without upgrades. Check that heat, acceleration, traction and effect durations stay bounded.
4. **Expand the league.** Add new worlds and vehicles, implement the four series and garage milestones, then tune Expert and Legend. Extend the benchmark to cover new difficulties and craft. Validate all 24 events from a fresh save and an existing cup-winning save.
5. **Release check.** Run focused tests, the full suite, the production build and a browser pass. Test at 30, 60 and 120 Hz, pause, tab hiding, retry, racing across checkpoint boundaries and maximum-speed pickups. Include physical phone tests before signing off touch handling. Have new and experienced players race twice each. Record finish gaps, last-lap passes, missed cues, heat lockouts and unintentional activations.

**Implementation boundaries.** Keep event, route and pickup definitions in the racing module. The simulator owns activation, spent pickups, timed effects, AI decisions, hazard state and race outcomes. Feed both renderers, audio and React from that state. Add a single rising-edge item action for keyboard and touch. Keep garage ownership derived from results. Store the expanded profile under a versioned racing key and leave the previous save intact. Import existing places as original cup medals and times as legacy records with unknown difficulty. Never infer a Hard victory. Reopening, abandoning or retrying a race cannot duplicate rewards. Campaign and pilot storage remain untouched.
