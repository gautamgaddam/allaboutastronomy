# Nova Frontier — The Helion War

An original space-opera game integrated at `/game`. The game uses Three.js for its interactive 3D scenes. The site remains usable independently of the game.

## Play

Choose any of the eight ships in the hangar. The Allied and Hostile filters group ships by their original fleet. You fly for Aurora in the campaign with either fleet’s ships. Select Easy, Medium, or Hard, then launch a story chapter or enter free roam. Complete chapters to unlock the next one on this browser.

- W/S forward and reverse, A/D lateral thrust, R/V rise and descend.
- Arrow keys pitch and yaw, Q/E roll, Shift+W boost, Space brake.
- Drag the flight view to steer. Hold F or the left Fire button to fire. Steering does not fire weapons.
- T cycles targets, X scans a nearby landmark, C docks at the outpost at low speed.
- Fly through a cyan overcharge cell to increase blaster damage for 30 seconds. The flight HUD shows the remaining duration. The pickup and timer reset on retry.
- Z or the view button switches between third person chase (TPP) and first person cockpit (FPP) with a visible pilot. P or Escape pauses. Additional actions and audio settings are in Pause. Details expands the compact HUD.
- Touch flight uses a right steering stick and left Fire button. Cruise toggles forward thrust. Holding Boost includes thrust, and Brake cancels cruise.
- Original procedural exploration music changes to a combat layer during nearby combat and returns after the encounter. Music has its own volume control and pauses with the game.

The eight-chapter campaign follows Captain Mira Vale, Iona Kest, Tal Renn, Dr. Sera Quill, and Dominion defector Kade Rusk against Commander Veyr. Missions now include protecting Tal's transport, disabling a blockade ship and crossing its corridor, scanning a beacon or relay under fire, holding a carrier through a timed siege, disabling a three-phase dreadnought, and reaching the final gateway. Patrols remain a threat in these missions but clearing every patrol is not required. In chapter five, jamming the relay keeps the original encounter; trusting Kade brings a wingmate and an extra enemy fighter, and Kade returns for the siege. Free roam offers three sectors and optional patrols, surveys and docking. Chapter progress and the route choice are stored in local browser storage and survive a reload.

The large structures are navigation landmarks: Aurora Outpost is a docking and repair station, the distress beacon and Dominion relay hold scan data, and the Helion Gateway is the final route destination. The Details panel explains each one in flight. The current game has no playable shuttle interior. Difficulty changes enemy durability, speed, firing cadence, and damage. It is selected for each launch and retained when retrying that flight.

## Graphics and simulation

The main renderer uses WebGL 2, procedural original spacecraft and planetary scenes. The cockpit is a camera space view model; the CPU compatibility renderer draws a simplified cockpit. Planet textures add craters, fractures, dunes and layered ridges. Elysium islands add scattered rock formations and vegetation. The hangar lighting is softened and flight HUD/navigation markers use a clearer visual hierarchy. These features draw on [NASA's Martian dune textures](https://science.nasa.gov/photojournal/textures-where-curiosity-rover-studied-a-martian-dune/) and [Europa's disrupted ice terrain](https://science.nasa.gov/missions/europa-clipper/europa-clipper-resources/landscapes-and-features-of-europa/), adapted to the fictional worlds. The island terrain mesh and player collision share height samples; small rock and plant props are decorative. Other worlds use compressed fictional units and approximate collision shells. Flight assistance, fictional shields and gateway travel support playable pacing. The game does not model real astronomical distances or full orbital mechanics.

## Design direction

The current playable game is a ship combat campaign. Of the suggested concepts, the choice driven Republic to Rebellion RPG fits the existing campaign best when adapted into original Aurora versus Dominion characters, crew relationships and mission consequences. The focused bounty hunter story is a useful reference for a future optional contract chain. A party based ground RPG would require a separate movement, interaction and combat system, so the current game stays focused on flight.

The implementation sequence, game rules, and physics exceptions are in [the development plan](../../docs/GAME_DEVELOPMENT_PLAN.md). Agents working on the game use [the Nova game development skill](../../.agents/skills/nova-game-development/SKILL.md).

## Development

Run `npm install`, `npm run dev`, and open `/game`. Run `npm test` and `npm run build` for automated checks. The test suite includes a scripted eight-chapter flight, combat and objective tests, legacy site regressions, and two-client server tests.

## Cooperative patrol

Run `npm run server:nova` to start the Node server on localhost port 8787. Choose **Join cooperative patrol** in two clients and enter the same server and room. See `server/README.md` for HTTPS and origin configuration. The published static site cannot host this persistent server process. Multiplayer needs a separately hosted server. Rooms and player sessions are in memory and cooperative patrols currently use one sector. Production identity, durable accounts and distributed matchmaking remain future work.

## Source layout

- `novaShips.js` defines original procedural models and ship catalog.
- `novaCockpit.js` builds the first person pilot and instrument view.
- `novaTerrain.js` shares Elysium island geometry samples with the flight collision rule.
- `novaProgress.js` validates and saves campaign choices and chapter progress.
- `novaWorld.js` renders the WebGL world and interactive hangar.
- `novaSim.js` owns fixed-step flight, combat, mission and sector state.
- `NovaGame.jsx` and `nova.css` implement the game UI.
- `novaNetwork.js` connects the browser to the cooperative server.
- `server/nova-server.js` owns cooperative room simulation.
