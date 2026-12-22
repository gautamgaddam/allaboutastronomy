# VOIDROIT · Helion Racing League

**Phase 2B proposal** · Weapon-free hover racing · Single player · Keyboard and touch

The first three races teach the player to drive. The league gives them reasons to come back. Aim for a final lap where the player can see a rival ahead, read the hazard, choose a line and make a pass. Every vehicle and upgrade comes from a racing achievement. Keep Free Roam, Gate run, Junior Pilot, the story and co-op independent.

## Implemented update · Extra Hard and Grand Prix

The current [player guide](../src/game/NOVA.md) covers the six layouts and five items. The design proposal below documents the starting targets. The remaining long-league content is future work.

Extra Hard mirrors the selected setup and limits an overheated engine to 74% base speed until the restart threshold. Each 60 Hz step applies the same track-relative controls to every racer. The turn advisory uses a target lateral acceleration of 55 fictional units/s² and a braking deceleration of 85 units/s². Additional outward drift above 70 units/s² and the cooling delay are arcade rules. Rivals score lanes every 0.2 seconds with feedback steering between decisions.

The benchmark now includes rotated starting positions, all six layouts, every rival finish and the nearest gap at lap three. Run `node .agents/skills/nova-race-balance/scripts/benchmark.mjs --json` and `node scripts/helion-browser.mjs http://localhost:5173/game/` with the testing skill's Playwright setup. The browser test uses isolated storage and injects a scripted driver only in the test page to accelerate full laps. Real keyboard and touch playtesting is still needed for human difficulty.

## Original proposal · Extra Hard

**Proposal, December 2026.** Prioritize this update over the broader league roadmap below. Keep the current cup, seven rivals and three laps. Add **Extra Hard** alongside Easy, Medium and Hard immediately on any unlocked circuit. Defer Expert, Legend and the expanded item catalogue. Keep Race mode → Championship → Open championship → garage → race → results → retry or garage. Leave Gate Run and other modes alone.

### What winning should feel like

On Vesper's second lap, you see a striped cargo frame blocking the inside and a cyan pickup outside. Mako brakes early to defend the shorter open line. You swing wide, collect the charge, brake before the marker and straighten earlier. Fire the charge as the road opens. The next sector split shows whether the pass was worth the detour. If the outside is busy, keep the inside approach, move clear of the frame and save normal boost for the tunnel exit. Both strategies must be able to win. Never check for a prescribed input sequence.

### 1. Give every racer the same tools

- In Extra Hard, copy the selected legal craft and parts to all eight starting slots for this race only. Preview **Equal setup · 8 × Swift** or the actual selection. Preserve distinct liveries and names. A fresh player can race on stock Swift. Keep existing garage ownership unchanged.
- Replace the periodic boost window and pilot-index speed bias in this mode with one controller for all seven rivals. Every decision compares predicted time through the next two turns, including braking distance, traffic, pickup detour, remaining heat and the exit straight. Reconsider at a common human-scale interval (start at 0.2 s). Commit to a lane through a pass unless blocked. Use rival preferences only to break close choices. Read public road cues and visible movement, never future player inputs.
- Feed bounded controls through the same 60 Hz simulation. Same acceleration, grip, rail losses, contact, heat, recovery delay and checkpoint rules for every slot. No catch-up multiplier. Swap pilot IDs and grid slots in tests to expose hidden advantages.
- Retain assisted heading. Tune outward drift above safe corner entry speed and sustained rail loss so braking for a chicane beats riding the wall. Trial a 0.35 s cooling delay after releasing boost to remove the rapid-tap advantage. Keep 100 heat cutoff and 40 restart. Benchmark these changes separately before applying them to easier modes.

### 2. Put boost decisions on the road

Borrow the emphasis on timing from [Asphalt Legends' nitro guide](https://gameloft.helpshift.com/hc/en/15-asphalt-legends/faq/639-how-do-i-perform-a-perfect-nitro/). Start with three marked pickup zones per lap. Put one on a wide exit, another off the shortest line before a braking zone and a third near a passing straight. Keep normal Shift or touch Boost available without pickups.

| Road cue | Collect and use | Tradeoff |
| --- | --- | --- |
| Cyan double chevrons · Pulse Drive | Drive through to store one charge. Press F or tap Use for two seconds of boost thrust without adding engine heat. | Braking ends the burst. No stacking with Shift or exceeding 1.35× setup speed. A locked engine keeps the charge until ready. |
| Snowflake · Cryo Cell | In a paired zone choose this lane instead. Use to vent 35 heat, clamped at zero. | Useful near cutoff. Normal restart threshold still applies. |

One slot, one award per zone per racer per lap, including paired lanes. Full slots skip collection. Rivals cannot remove your pickup. Track forward crossings through the actual lane and height over the whole tick, including split, merge and lap wrap. Recovery clears effects and inventory but preserves spent zones. Pause freezes timers. Retry resets all eight racers. Use a single press per activation. Keep environmental heat active.

### 3. Build original circuits with race-day atmosphere

Offer alternate layouts in the existing circuit selector after the Vesper prototype proves the racing works. Show the map, three sectors, passing zones and best time. Keep alternate times separate from cup records and make variants optional.

| Proposed layout | Driving challenge | Spectators and landmarks |
| --- | --- | --- |
| Elysium Sprint | A long coastal straight ends in a tight left-right chicane. Brake at distance boards or lose the exit. Place offset foam barriers on the approach with a wide escape lane. | Start lights, pit wall and waterfront grandstands |
| Vesper Esses | Link three direction changes. Sacrifice the first apex to line up the last. A lowered cargo frame changes the approach on lap two. | Canyon terraces, flags and a tunnel crowd swell |
| Helion Night GP | A wide hairpin leads to a reactor straight. Choose the late apex or the cooler outside lane around a marked heat strip. | Floodlit grandstands, timing tower and finish-line cheers |

Use [Monza's braking zones](https://www.formula1.com/en/latest/article/circuit-guide-everything-you-need-to-know-about-the-autodromo-nazionale-monza.51PKqBRlxNs0fzLWQzsnd0) and [Suzuka's linked bends](https://www.formula1.com/nl-NL/latest/article/japan-preview-quotes.6V2t78ZXmzgCdiGES0Yj70) as design references. Draw original routes. Mark turns with numbered boards, striped kerbs and runoff. Place low-cost crowd sections beyond the rails, with static silhouettes on fallback graphics. Crowd audio responds to close passes and the final lap and respects mute.

Script obstacles by lap and sector. Teach the clear line on lap one, change one marked lane on lap two and leave two passing lines on the final approach. Keep obstacles fixed during approach, clear of blind landings and unavoidable merges. Guarantee a reachable escape path. Signal at least two seconds before the last safe maneuver at maximum speed. The fastest current setup reaches about 152 fictional units/s, so budget at least 304 travel units plus maneuver distance, accounting for route scale and curvature. Replace fixed 120/160-unit AI/HUD lookahead for these warnings. Both views, graphics paths and rivals use the same bounds and cues.

### 4. Make the race readable

- **Hangar and garage.** Keep the sunset and rotating craft. Reduce the empty space above Helion Cup, bring the next circuit outline and objective beside the launch button, and keep the rotation hint inside the viewport. Show the difficulty and equal setup before launch. Retain visible keyboard focus.
- **On track.** Inset position and lap at upper left. Replace the generic Straight prompt with the next meaningful action, such as **Left chicane · Brake in 120**. Put a sector delta under the clock and time to the nearest rival beside the minimap using common timing points. Enlarge speed, separate heat from stored charge and show the F or Use prompt, lock reason and burst countdown. Keep the road center clear.
- **Touch and feedback.** Put Use within thumb reach while steering and holding Gas. Pair icons with short sounds and text. Use brighter exhaust and edge streaks during boost, suppress streaks and camera motion in reduced motion. Keep critical warnings visible without sound or color.
- **Results.** Show sector comparisons with the winner, missed pickups, contacts and heat lockouts. Give one measured tip, such as “Two rail hits in sector 2. Brake before the canyon boards.” Offer immediate retry. Store finished times by layout, difficulty and rules version. Preserve legacy records and existing unlocks. Quitting pays nothing.

### 5. Delivery and acceptance

1. **Measure and equalize.** Extend the benchmark with mirrored equipment, rotated grids, sector splits and a braking and exit-boost controller. Reproduce the Hard table below first. Test heat delay, rail loss and AI decisions independently in sim.js and garage.js.
2. **Race Vesper first.** Build one complete three-lap race with the cargo frame, Pulse Drive, Cryo Cell, braking boards, one grandstand and the new HUD. Share track definitions in tracks.js across simulation, renderer.js, scenery.js, audio.js and Championship.jsx. Check both lines under traffic before expanding.
3. **Prove Extra Hard is beatable.** In matched trials on each course, no-steering, wall-riding, continuous boost and threshold tapping alone should lose. Require replayable clean wins with stock Swift and a mirrored tuned Striker. Target a rival within two seconds at the final lap split in at least half of rotated-grid runs. Confirm all AI finish. Have experienced keyboard and touch players demonstrate wins and explain a lost sector before settling difficulty. These are design targets, not observed results.
4. **Expand and verify.** Roll the proven rules across the cup, then add alternate layouts. Test identical inputs at 30/60/120 Hz, simultaneous pickups, misses above the pickup, heat bounds, contact, pause, tab hiding, recovery, retry and all 42 gates. Verify legacy and fresh profiles through the cup with no duplicate rewards. Check cockpit and chase, WebGL and fallback, desktop, portrait and short landscape. Run node --test src/game/racing/racing.test.js, repeat the benchmark, then npm test and npm run build.

---

**Longer-term proposal and baseline**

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
