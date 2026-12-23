# VOIDROIT — The Helion War

An original space-opera game integrated at `/game`. The game uses Three.js for its interactive 3D scenes. The site remains usable independently of the game.

## Launch screen

The hangar offers **Story mode**, **Free roam** and **Race mode**. Select **Mission briefing** to watch the chapter introduction. Each scene has three illustrated dialogue beats with a score. Pause, advance or skip at any time. Once seen, it opens straight to the briefing. Use **Replay scene** to watch again. Scene history is local to this browser under `nova-frontier-scenes-v1`. A saved Lost Signals route takes priority over later unlocks on reload. Use the chapter number to switch chapters. Free roam offers solo flight, cooperative patrol and the standalone Scrapjaw arcade. Only flight activities use the fleet and ship garage. See the [design review](../../docs/NOVA_DESIGN_REVIEW.md).

## Combat routes and patrols

**Story** advances through eight chapters. Chapters 1 and 6 are combat only. Chapters 3, 4 and 5 default to **Combat** with an optional **Original route** for survey and infiltration. Pause for detailed instructions.

- In chapter 1, destroy two scouts, a V of three interceptors and a bomber with two escorts. Choose Lin or convoy shields before launch. The last kill completes the chapter.
- In chapter 3, fighting through the blockade alerts the enemy. Use the original route to try for the stealth code.
- In chapter 4, destroy the jammers, then choose a distress signal. The selected rescue or pursuit still needs to be completed.
- In chapter 5, clear the guards and bomber wing. The stealth code lets you skip the diamond formation.

- In chapter 6, defend the carrier against bombers and torpedoes. It recharges automatically between waves.

**Free roam** is open exploration. In Universe 1, choose **Combat patrol** for three waves in the current sector. A chevron approaches first, followed by a diamond and two pairs that split wide. Turn toward the red markers and hold Fire. Release to cool the guns between waves. Each personal kill earns one star on clearing the patrol, up to three stars. Repeat the patrol, land to collect crystals or jump to another sector. Jumping during combat abandons the patrol.

## Solo combat

The sight shows boost on the left and heat on the right. A white cross marks a hit and gold marks a ship kill. Fly within 28 flight units of a cell to collect it. Splitter adds two bolts for 25 seconds, Rapid increases fire rate for 20 seconds and Overcharge multiplies damage by 1.6 for 30 seconds. These timers use simulation time.

A player kill briefly slows action to 35% speed. Pause to toggle combat slow motion. Reduced motion starts with it off.

## Solo adventures

- Turn on Junior Pilot in the hangar for automatic targeting and fire, damage protection, steering help in Gate run and short robot hints. Story objectives still matter. Spoken tips depend on local English voice support.
- Select **Race mode → Gate Run**, choose a course and press **Start Gate Run**. Fly through nine green gates in order against three rivals. Miss a gate and you get another approach. Hold Boost on straight sections. Junior Pilot can steer the course for you.
- In Free roam, open Galaxy map (G), choose one of three sectors and jump. Within 650 units of the marked pad, use Land (L). Tap a crystal or drive the rover with the arrow keys or WASD. Take off to resume flight.
- Each new crystal earns two stars. First chapter clears earn three. Gate runs award one to four per finish. In Garage choose a fleet paint scheme and buy up to three engine, shield or blaster levels for 3, 5 and 7 stars. Progress and course records stay in this browser, separate from the campaign save. Co-op uses standard ship stats.

## Race mode · Helion Championship

Open the garage directly at `/game/?mode=race` or select **Race mode → Championship → Open championship**. Use **Preview all tracks** to watch an AI driver run one lap of each layout, including locked circuits. Use the arrows to skip between circuits, Z to change camera, or Exit preview to return. Preview settings are temporary. Demos never record finishes or award unlocks.

For a scored race, select an open layout. Choose your difficulty and press **Race Elysium Coast**. Steer through three laps against seven rivals. A top-three finish on the Coast opens Vesper Canyon and the Vortex. A podium in the Canyon opens Helion Circuit and the Striker. Finish in the top three there to earn the boost core. Win the final to claim the Helion Cup, the Zenith and the championship chassis.

- Hold W or ↑ to accelerate. Steer with A/D or ←/→. Hold Space while turning to drift. Brake with S or ↓. On touchscreens, drag the steering pad. Auto throttle starts on. Disable it in Pause to hold Gas manually.
- Shift boosts speed by up to 35%. At full heat the boost cuts out until heat falls to 40%. The Coast’s blue sections double cooling. Dodge striped mine barriers in the Canyon. On Helion, prepare for heat fields and launch ramps.
- Try the narrow left passage before the first gate. It rejoins the main road. Scraping a rail bleeds speed. R returns you to the last checkpoint with a two-second delay.
- **Extra Hard** gives all eight racers your craft and parts. Rivals plan braking and boost around the next bends and traffic. Release boost before full heat. Cooling starts after 0.35 seconds and a locked engine drops to 74% base speed until heat reaches 40. Use the distance boards and avoid holding the rail.
- **Pickups** appear three times per lap. Cross the cyan chevrons for two seconds of Pulse Drive or the snowflake for a Cryo Cell that vents 35 heat. Press F or tap Use. Braking ends Pulse. Each racer can collect once per zone per lap. Recovery clears the held charge without refilling spent zones. Watch for the lowered cargo frame on lap two.
- **Grand Prix** offers three optional layouts alongside the corresponding cup circuits. Follow within one craft width and 8–28 units behind a rival for one second, then pull out for a two-second draft burst. The gold center lane offers a Slipstream Coil (double the next burst within eight seconds), Vector Fins (20% more steering for four seconds) or Impact Veil (halve one impact loss within five seconds). Times are separate by layout and difficulty. Only the original circuits advance the cup.
- The two orange dots mark sector boundaries. The clock shows your last completed sector against the previous lap. Rival gaps use the last shared checkpoint. Results compare the three laps combined by sector.
- Z switches cockpit and chase views. Pause with P or Escape for recovery, retry, sound, reduced motion and touch controls.
- Drag the garage preview to rotate it. Select an unlocked vehicle to equip it. Performance parts are free. Choose one per slot and select it again to remove it. Locked vehicles can be previewed.
- Results, personal bests and equipment stay in this browser under `nova-frontier-racing-v1`. Gate run stars, Junior Pilot, ship upgrades, Free roam and campaign saves are independent. Leaving mid-race loses that attempt. Races restart on the grid.

## Story combat

- **Vector Dash** uses 25 boost. Double-tap A or D within 280 ms, or tap a dash arrow. The ship accelerates sideways for 0.35 seconds and carries momentum. Space or Brake cancels the thrust. The thrusters recharge after two seconds.
- **Incoming lock** shows the attacker’s side. Boost behind a sea stack, ice spire or refinery to interrupt tracking. Both sides’ shots stop at solid cover. A sharp change in the predicted intercept can also break a lock. Once you break it, turn out from cover and fire while the attacker reacquires you. A dash alone gives no damage protection.
- **Ally targeted** means you need to intercept the attacker. Shoot down approaching torpedoes before they reach the carrier. On Easy, Medium and Hard, up to one, two or three enemies can line up an attack at once.

- Press **B** or tap the weapon above or beside Fire to cycle patterns. Hold **F** or Fire to shoot. Pulse fires one accurate bolt. Twin fires two parallel bolts for larger ships. Fan spreads three bolts across a formation. Cycle even during recharge. Switching never resets the cooldown.
- Fly within 28 units of a cell to collect it. Cells also drop from destroyed interceptors and bombers. **Amber Splitter** adds two outer bolts for 25 seconds. **Violet Rapid fire** reduces cooldown, heat and energy cost per volley for 20 seconds. **Cyan Overcharge** multiplies damage by 1.6 for 30 seconds. Different effects combine. Picking up the same type refreshes its timer. Retry and a new chapter reset all three.
- **Combat focus** briefly slows the whole encounter and banks toward a fast closing fighter or bomber. The arrow shows the side and the percentage shows the current simulation speed. Open Pause to switch slow motion on or off for this flight. It starts off with the system reduced-motion preference. Overhead stays north up.
- Try **First Flight**. Switch to Fan and fly straight with W or Cruise through the first amber pickup. Watch the icon change from three to five bolts. The violet cell is to the right. Release Fire to recover energy.

## Play

Use the arrows by the selected ship or open **Change ship** to compare speed and armor across all eight ships. The Allied and Hostile filters group ships by their original fleet. You fly for Aurora in the campaign with either fleet’s ships. Select Easy, Medium, or Hard, then launch a story chapter or enter free roam. Complete chapters to unlock the next one on this browser.

- W/S forward and reverse, A/D lateral thrust, R/V rise and descend.
- Arrow keys pitch and yaw, Q/E roll, Shift+W boost, Space brake. When boost cuts out, holding Shift resumes thrust after boost reaches 35%, energy reaches 20% and heat drops to 75% or less.
- Pause to change solo flight assistance. Assisted flight eases drift, corrects lateral velocity under forward thrust and helps lead shots. Simulation keeps your momentum in deep space while you turn and requires manual aim. Brake early before a transfer. Both modes have speed limits.
- Scroll, pinch or use + and − to zoom. Press 0 to reset. Pause offers Close, Standard and Far. Chase zoom changes camera distance and cockpit zoom changes field of view.
- Red brackets mark enemy craft. The larger lock has a target readout. Aim for the white lead dot when an enemy crosses your view. Blue rings mark allies, amber diamonds mark navigation objectives, and arrows indicate off-screen contacts.
- Drag the flight view to steer. Hold F or the left Fire button to fire. Steering does not fire weapons.
- T cycles targets. Outside combat patrols in Free roam, X scans a nearby landmark and C docks at the outpost at low speed.
- Fly through a cyan overcharge cell to increase blaster damage for 30 seconds. The flight HUD shows the remaining duration. The pickup and timer reset on retry.
- Press 1 for north-up overhead, 2 for chase or 3 for the cockpit. Top or O toggles overhead. Z switches between chase and cockpit. P or Escape pauses. Additional actions and audio settings are in Pause. Details expands the compact HUD.
- Touch flight uses a right steering stick and left Fire button. Cruise toggles forward thrust. Holding Boost includes thrust, and Brake cancels cruise.
- The original 92 BPM synth score adds drums and bass in combat and a heavier rhythm for the flagship. Pause has separate Music, Weapons and Engines sliders in Story. Headphones help distinguish left and right attack cues.

The eight-chapter campaign follows Captain Mira Vale, Iona Kest, Tal Renn, Dr. Sera Quill, and Dominion defector Kade Rusk against Commander Veyr. Follow the three stages in each briefing and the changing task in the upper left during flight. A combat lock can point to a nearby fighter while your navigation marker remains on the mission destination.

- **First Flight and The Invasion.** Destroy the scouts, interceptors and bomber group. The battery decision affects the convoy here and in the final chapter. Guard Tal and Haven on their return to Aurora.
- **Into the Shadows and Lost Signals.** Fight through the blockade or use the original stealth route to keep an access code. Destroy both jammers or scan the wreck on the original route to choose a rescue or pursuit.
- **Behind Enemy Lines and The Great Siege.** Jam the relay or trust Kade to get a wingmate and an extra enemy fighter. Clear the airspace or send three packets on the original route. In the siege, stop bombers and torpedoes. Kade returns if you trusted him.
- **Eclipse Rising and A New Frontier.** Fight the escorts, cut both generator links and attack the flagship. Escort Tal across the gate. Your last choice sends you to a public transmitter or a quarantine switch. Follow Gate approach, then cross the center of the ring toward the far side within 90 seconds. Approaching the rim or crossing backward won’t finish the chapter.

Free roam offers three sectors and optional patrols, surveys and docking. Chapter progress, completed story choices, the receiver alarm outcome and the Lost Signals checkpoint survive a reload in the same browser.

The large structures are navigation landmarks: Aurora Outpost is a docking and repair station, the distress beacon and Dominion relay hold scan data, and the Helion Gateway is the final route destination. The Details panel explains each one in flight. The current game has no playable shuttle interior. Difficulty changes enemy durability, speed, firing cadence, and damage. It is selected for each launch and retained when retrying that flight.

## Chapter 4 · Lost Signals

Clear the jammers for an immediate choice. On the original route, approach the distress beacon within 125 units and press X or tap Scan. After 1.6 seconds, flight pauses for a choice.

- **Rescue the shuttle.** Stay within 125 units for 12 seconds to power Nia’s drive. Keep within 350 units to escort her and shoot the bombers. Transfer power again at the turnaround. Nia flies with Aurora in Chapter 6 if she survives.
- **Pursue the courier.** Track three transmissions. Spend at least 18 seconds within 400 units during each pair of legs. Losing the target beyond 950 units fails the pursuit. Once the mask drops, disable the courier before it jumps and fly within 85 units of its recorder. Intel reveals both siege bombers and delays their opening fire by eight seconds.

Retry starts at the chosen route with a restored ship. After reloading, select Chapter 4 and choose Resume in the briefing. Restarting the beacon scan lets you choose again. The last successful choice determines the siege and the gateway epilogue until another route succeeds.

## Graphics and simulation

The main renderer uses WebGL 2, procedural original spacecraft and planetary scenes. Both graphics modes share a canvas cockpit. HDG measures heading clockwise from sector north (−Z). RNG shows distance to the current target in game units. On wider displays, the scope plots nearby contacts within 1,000 units and the horizon follows pitch and bank. Planet textures add craters, fractures, dunes and layered ridges. Elysium islands add scattered rock formations and vegetation. The hangar places the interactive vehicle over original orbital, island and circuit artwork. These paintings illustrate the modes and are separate from playable terrain. These features draw on [NASA's Martian dune textures](https://science.nasa.gov/photojournal/textures-where-curiosity-rover-studied-a-martian-dune/) and [Europa's disrupted ice terrain](https://science.nasa.gov/missions/europa-clipper/europa-clipper-resources/landscapes-and-features-of-europa/), adapted to the fictional worlds. The island terrain mesh and player collision share height samples; small rock and plant props are decorative. Other worlds use compressed fictional units and approximate collision shells. Flight assistance, fictional shields and gateway travel support playable pacing. The game does not model real astronomical distances or full orbital mechanics.

## Design direction

The current playable game is a ship combat campaign. Of the suggested concepts, the choice driven Republic to Rebellion RPG fits the existing campaign best when adapted into original Aurora versus Dominion characters, crew relationships and mission consequences. The focused bounty hunter story is a useful reference for a future optional contract chain. A party based ground RPG would require a separate movement, interaction and combat system, so the current game stays focused on flight.

The implementation sequence, game rules, and physics exceptions are in [the development plan](../../docs/GAME_DEVELOPMENT_PLAN.md). Agents working on the game use [the Nova game development skill](../../.agents/skills/nova-game-development/SKILL.md).

## Development

Run `npm install`, `npm run dev`, and open `/game`. Run `npm test` and `npm run build` for automated checks. The test suite includes a scripted eight-chapter flight, combat and objective tests, legacy site regressions, and two-client server tests.

For independent QA, use the [nova_tester agent](../../.codex/agents/nova-tester.toml) and the [Nova testing skill](../../.agents/skills/nova-game-testing/SKILL.md). The skill includes a repeatable Playwright browser check that uses isolated saves.

## Cooperative patrol

Run `npm run server:nova` to start the Node server on localhost port 8787. Choose **Free roam → Join cooperative patrol** in two clients and enter the same server and room. See `server/README.md` for HTTPS and origin configuration. The published static site cannot host this persistent server process. Multiplayer needs a separately hosted server. Rooms and player sessions are in memory and cooperative patrols currently use one sector. Production identity, durable accounts and distributed matchmaking remain future work.

## Source layout

- `novaShips.js` defines original procedural models and ship catalog.
- `NovaHangar.jsx` and `hangar.css` present the launch choices. If the mode artwork fails to load, `novaPort.js` paints a fallback orbit.
- `novaCockpit.js` builds the first person pilot and instrument view.
- `novaTerrain.js` shares Elysium island geometry samples with the flight collision rule.
- `novaProgress.js` validates and saves campaign choices and chapter progress.
- `novaWorld.js` renders the WebGL world and interactive hangar.
- `novaMotion.js` integrates player motion and guides convoy and courier flight.
- `novaCombat.js` controls firing patterns, power-ups and the Story combat clock.
- `novaCampaign.js` runs staged objectives and mission encounters.
- `novaRadar.js` projects navigation, off-screen and combat markers.
- `novaSignals.js` handles Chapter 4 formation, pursuit and recovery within the simulation.
- `novaCamera.js` keeps the camera relative to the ship in both renderers.
- `novaSim.js` owns fixed-step flight, combat, mission and sector state.
- `NovaGame.jsx` and `nova.css` implement the game UI.
- `novaNetwork.js` connects the browser to the cooperative server.
- `server/nova-server.js` owns cooperative room simulation.

## Scrapjaw arcade

Choose **Free roam → Scrapjaw arcade** to enter the separate arcade game. Open Help and select Free roam to return. To play offline, copy just [Scrapjaw.html](../../public/Scrapjaw.html) and open it in a WebGL 2 browser. The game generates its own scenery, 3D models, pixel artwork and sound. The station repeats every 6,144 metres. Scrap and stars belong to the current flight and leave the Nova profile unchanged.

The ship flies itself until you start. Move the mouse, drag, or use the arrow keys to steer. Hold F or right click to fire and Shift or left click for boost. A short click, R or double tap rolls. Space cycles through cameras. Keys 1, 2 and 3 select overhead, chase and cockpit. Press M to enable sound and P for Help. On a phone, hold Boost and Guns while dragging with another finger.

Pop three mines or rocks to earn a star. The guns cool automatically. Easy flight starts enabled. In Help, turn on Auto guns to play by steering alone. Bumps are safe and never erase a star. See the [Scrapjaw playtest skill](../../.agents/skills/scrapjaw-playtest/SKILL.md) for the offline and integration checks.

### Free Roam jumps

Open **Galaxy map** with G. Choose Universe 01 for normal patrols or Universe 02 for a quiet twin-moon survey, then select a sector. Sector travel takes five seconds and crossing universes takes twelve. Skip with Space or **Skip jump**. P or Escape pauses. **Radio volume** adjusts Flight, Computer and Science separately from engines and music. Captions remain visible when muted. Reduced motion removes moving stars and the expanding rim.

Both universes share the three landing sites and nine saved crystals. Each universe has separate in-flight landmark surveys. New flights start in Universe 01. Transit is a fictional guided cutscene using the fixed simulation clock, with movement and combat suspended. No physical light-speed travel is modeled. The jump camera pulls back from the cockpit, tracks the selected hull and paint through acceleration, then restores your flight view. Reduced motion keeps the stationary cockpit. Original synthetic English lines use Kokoro voices bm_george, bf_emma and af_heart, mixed locally with FFmpeg. Audio and artwork ship with the game.

## Mode navigation and field guide

The hangar has bookmarkable routes for Story (`?mode=story`), Free roam (`?mode=free`), cooperative setup (`?mode=free&screen=coop`), race selection (`?mode=race&screen=hangar`), Gate Run (`?mode=race&event=gate`) and the racing garage (`?mode=race`). Scrapjaw retains its standalone page and Free roam return link. Browser Back leaves the current activity. Forward within the same session starts a fresh attempt with the launch selection. Reloading an active flight opens its mode selection and keeps earned progress. Room credentials stay out of history.

During flight use Pause → How to play for the current objective, inputs and rewards. Pause → Settings contains camera, control and audio options. On touch screens, tap Cruise to sustain thrust, drag the right stick to turn and hold Fire with the left thumb. Brake cancels Cruise. In Championship, steer with the left pad. Touch acceleration starts automatically. Turn Auto off in Pause for manual Gas. Use appears after collecting a pickup.
