# Nova Frontier — The Helion War

An original space-opera game integrated at `/game`. The game uses Three.js for its interactive 3D scenes. The site remains usable independently of the game.

## Solo adventures

- Turn on Junior Pilot in the hangar for automatic targeting and fire, damage protection, steering help in Gate run and short robot hints. Story objectives still matter. Spoken tips depend on local English voice support.
- Select **Gate run** and a course. Fly through nine green gates in order against three rivals. Miss a gate and you get another approach. Hold Boost on straight sections. Junior Pilot can steer the course for you.
- In Free roam, open Galaxy map (G), choose one of three sectors and jump. Within 650 units of the marked pad, use Land (L). Tap a crystal or drive the rover with the arrow keys or WASD. Take off to resume flight.
- Each new crystal earns two stars. First chapter clears earn three. Gate runs award one to four per finish. In Garage choose a fleet paint scheme and buy up to three engine, shield or blaster levels for 3, 5 and 7 stars. Progress and course records stay in this browser, separate from the campaign save. Co-op uses standard ship stats.

## Race mode · Helion Championship

Select **Race mode** in the hangar. Choose your difficulty and press **Race Elysium Coast**. Steer through three laps against seven rivals. A top-three finish on the Coast opens Vesper Canyon and the Vortex. A podium in the Canyon opens Helion Circuit and the Striker. Finish in the top three there to earn the boost core. Win the final to claim the Helion Cup, the Zenith and the championship chassis.

- Hold W or ↑ to accelerate. Steer with A/D or ←/→. Hold Space while turning to drift. Brake with S or ↓. On touchscreens, drag the steering pad, hold Gas or enable Auto for continuous throttle.
- Shift boosts speed by up to 35%. At full heat the boost cuts out until heat falls to 40%. The Coast’s blue sections double cooling. Dodge striped mine barriers in the Canyon. On Helion, prepare for heat fields and launch ramps.
- Try the narrow left passage before the first gate. It rejoins the main road. Scraping a rail bleeds speed. R returns you to the last checkpoint with a two-second delay.
- Z switches cockpit and chase views. Pause with P or Escape for recovery, retry, sound, reduced motion and touch controls.
- Drag the garage preview to rotate it. Select an unlocked vehicle to equip it. Performance parts are free. Choose one per slot and select it again to remove it. Locked vehicles can be previewed.
- Results, personal bests and equipment stay in this browser under `nova-frontier-racing-v1`. Gate run stars, Junior Pilot, ship upgrades, Free roam and campaign saves are independent. Leaving mid-race loses that attempt. Races restart on the grid.

## Play

Choose any of the eight ships in the hangar. The Allied and Hostile filters group ships by their original fleet. You fly for Aurora in the campaign with either fleet’s ships. Select Easy, Medium, or Hard, then launch a story chapter or enter free roam. Complete chapters to unlock the next one on this browser.

- W/S forward and reverse, A/D lateral thrust, R/V rise and descend.
- Arrow keys pitch and yaw, Q/E roll, Shift+W boost, Space brake. When boost cuts out, holding Shift resumes thrust after boost reaches 35%, energy reaches 20% and heat drops to 75% or less.
- Pause to change solo flight assistance. Assisted flight eases drift, corrects lateral velocity under forward thrust and helps lead shots. Simulation keeps your momentum in deep space while you turn and requires manual aim. Brake early before a transfer. Both modes have speed limits.
- Scroll, pinch or use + and − to zoom. Press 0 to reset. Pause offers Close, Standard and Far. Chase zoom changes camera distance and cockpit zoom changes field of view.
- Red brackets mark enemy craft. The larger lock has a target readout. Aim for the white lead dot when an enemy crosses your view. Blue rings mark allies, amber diamonds mark navigation objectives, and arrows indicate off-screen contacts.
- Drag the flight view to steer. Hold F or the left Fire button to fire. Steering does not fire weapons.
- T cycles targets, X scans a nearby landmark, C docks at the outpost at low speed.
- Fly through a cyan overcharge cell to increase blaster damage for 30 seconds. The flight HUD shows the remaining duration. The pickup and timer reset on retry.
- Press 1 for north-up overhead, 2 for chase or 3 for the cockpit. Top or O toggles overhead. Z switches between chase and cockpit. P or Escape pauses. Additional actions and audio settings are in Pause. Details expands the compact HUD.
- Touch flight uses a right steering stick and left Fire button. Cruise toggles forward thrust. Holding Boost includes thrust, and Brake cancels cruise.
- Original procedural exploration music changes to a combat layer during nearby combat and returns after the encounter. Music has its own volume control and pauses with the game.

The eight-chapter campaign follows Captain Mira Vale, Iona Kest, Tal Renn, Dr. Sera Quill, and Dominion defector Kade Rusk against Commander Veyr. Follow the three stages in each briefing and the changing task in the upper left during flight. A combat lock can point to a nearby fighter while your navigation marker remains on the mission destination.

- **First Flight and The Invasion.** Silence the scouts, restart four warning masts and transmit the evacuation order. Guard Tal and the Haven transport on their return to Aurora.
- **Into the Shadows and Lost Signals.** Approach each receiver below 100 to avoid an ambush. Clear the Ravager and reach the beacon. Scan the wreck to choose a rescue or pursuit.
- **Behind Enemy Lines and The Great Siege.** Jam the relay for a quieter approach or trust Kade to get a wingmate and an extra enemy fighter. Send three packets before the trace finishes. In the siege, stop bombers and torpedoes, then recharge the carrier after each wave. Kade returns if you trusted him.
- **Eclipse Rising and A New Frontier.** Fight the escorts, cut both generator links and attack the flagship. Escort Tal across the gate. Your last choice sends you to a public transmitter or a quarantine switch. Return through the gate within 90 seconds to save your ending.

Free roam offers three sectors and optional patrols, surveys and docking. Chapter progress, the three choices and the Lost Signals checkpoint survive a reload in the same browser.

The large structures are navigation landmarks: Aurora Outpost is a docking and repair station, the distress beacon and Dominion relay hold scan data, and the Helion Gateway is the final route destination. The Details panel explains each one in flight. The current game has no playable shuttle interior. Difficulty changes enemy durability, speed, firing cadence, and damage. It is selected for each launch and retained when retrying that flight.

## Chapter 4 · Lost Signals

Approach the distress beacon within 125 units and press X or tap Scan. After 1.6 seconds, flight pauses for a choice.

- **Rescue the shuttle.** Stay within 125 units for 12 seconds to power Nia’s drive. Keep within 350 units to escort her and shoot the bombers. Transfer power again at the turnaround. Nia flies with Aurora in Chapter 6 if she survives.
- **Pursue the courier.** Track three transmissions. Spend at least 18 seconds within 400 units during each pair of legs. Losing the target beyond 950 units fails the pursuit. Once the mask drops, disable the courier before it jumps and fly within 85 units of its recorder. Intel reveals both siege bombers and delays their opening fire by eight seconds.

Retry starts at the chosen route with a restored ship. After reloading, select Chapter 4 and choose Resume in the briefing. Restarting the beacon scan lets you choose again. The last successful choice determines the siege and the gateway epilogue until another route succeeds.

## Graphics and simulation

The main renderer uses WebGL 2, procedural original spacecraft and planetary scenes. Both graphics modes share a pixel cockpit. HDG measures heading clockwise from sector north (−Z). RNG shows distance to the current target in game units. On wider displays, the scope plots nearby contacts within 1,000 units and the horizon follows pitch and bank. Planet textures add craters, fractures, dunes and layered ridges. Elysium islands add scattered rock formations and vegetation. The hangar combines a painted orbital shipyard with a rotatable spacecraft and mooring platform. These features draw on [NASA's Martian dune textures](https://science.nasa.gov/photojournal/textures-where-curiosity-rover-studied-a-martian-dune/) and [Europa's disrupted ice terrain](https://science.nasa.gov/missions/europa-clipper/europa-clipper-resources/landscapes-and-features-of-europa/), adapted to the fictional worlds. The island terrain mesh and player collision share height samples; small rock and plant props are decorative. Other worlds use compressed fictional units and approximate collision shells. Flight assistance, fictional shields and gateway travel support playable pacing. The game does not model real astronomical distances or full orbital mechanics.

## Design direction

The current playable game is a ship combat campaign. Of the suggested concepts, the choice driven Republic to Rebellion RPG fits the existing campaign best when adapted into original Aurora versus Dominion characters, crew relationships and mission consequences. The focused bounty hunter story is a useful reference for a future optional contract chain. A party based ground RPG would require a separate movement, interaction and combat system, so the current game stays focused on flight.

The implementation sequence, game rules, and physics exceptions are in [the development plan](../../docs/GAME_DEVELOPMENT_PLAN.md). Agents working on the game use [the Nova game development skill](../../.agents/skills/nova-game-development/SKILL.md).

## Development

Run `npm install`, `npm run dev`, and open `/game`. Run `npm test` and `npm run build` for automated checks. The test suite includes a scripted eight-chapter flight, combat and objective tests, legacy site regressions, and two-client server tests.

For independent QA, use the [nova_tester agent](../../.codex/agents/nova-tester.toml) and the [Nova testing skill](../../.agents/skills/nova-game-testing/SKILL.md). The skill includes a repeatable Playwright browser check that uses isolated saves.

## Cooperative patrol

Run `npm run server:nova` to start the Node server on localhost port 8787. Choose **Join cooperative patrol** in two clients and enter the same server and room. See `server/README.md` for HTTPS and origin configuration. The published static site cannot host this persistent server process. Multiplayer needs a separately hosted server. Rooms and player sessions are in memory and cooperative patrols currently use one sector. Production identity, durable accounts and distributed matchmaking remain future work.

## Source layout

- `novaShips.js` defines original procedural models and ship catalog.
- `novaPort.js` paints the hangar backdrop when the viewport changes.
- `novaCockpit.js` builds the first person pilot and instrument view.
- `novaTerrain.js` shares Elysium island geometry samples with the flight collision rule.
- `novaProgress.js` validates and saves campaign choices and chapter progress.
- `novaWorld.js` renders the WebGL world and interactive hangar.
- `novaMotion.js` integrates player motion and guides convoy and courier flight.
- `novaCampaign.js` runs staged objectives and mission encounters.
- `novaRadar.js` projects navigation, off-screen and combat markers.
- `novaSignals.js` handles Chapter 4 formation, pursuit and recovery within the simulation.
- `novaCamera.js` keeps the camera relative to the ship in both renderers.
- `novaSim.js` owns fixed-step flight, combat, mission and sector state.
- `NovaGame.jsx` and `nova.css` implement the game UI.
- `novaNetwork.js` connects the browser to the cooperative server.
- `server/nova-server.js` owns cooperative room simulation.

## Scrapjaw arcade

Choose **Scrapjaw** in the hangar to enter the separate arcade game. Open Help and select Hangar to return. To play offline, copy just [Scrapjaw.html](../../public/Scrapjaw.html) and open it in a WebGL 2 browser. The game generates its own scenery, 3D models, pixel artwork and sound. The station repeats every 6,144 metres. Scrap and stars belong to the current flight and leave the Nova profile unchanged.

The ship flies itself until you start. Move the mouse, drag, or use the arrow keys to steer. Hold F or right click to fire and Shift or left click for boost. A short click, R or double tap rolls. Space cycles through cameras. Keys 1, 2 and 3 select overhead, chase and cockpit. Press M to enable sound and P for Help. On a phone, hold Boost and Guns while dragging with another finger.

Pop three mines or rocks to earn a star. The guns cool automatically. Easy flight starts enabled. In Help, turn on Auto guns to play by steering alone. Bumps are safe and never erase a star. See the [Scrapjaw playtest skill](../../.agents/skills/scrapjaw-playtest/SKILL.md) for the offline and integration checks.
