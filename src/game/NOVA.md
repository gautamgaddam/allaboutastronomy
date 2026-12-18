# Nova Frontier — The Helion War

An original space-opera game integrated at `/game`. The game uses Three.js for its interactive 3D scenes. The site remains usable independently of the game.

## Play

Choose an allied playable ship in the hangar. Fleet and hostile ships can be inspected. Launch a story chapter or enter free roam. Complete chapters to unlock the next one on this browser.

- W/S forward and reverse, A/D lateral thrust, R/V rise and descend.
- Arrow keys pitch and yaw, Q/E roll, Shift+W boost, Space brake.
- Drag the flight view to steer. Hold F or the left Fire button to fire. Steering does not fire weapons.
- T cycles targets, X scans a nearby landmark, C docks at the outpost at low speed.
- Z switches camera, P or Escape pauses. Additional actions and audio settings are in Pause. Details expands the compact HUD.
- Touch flight uses a right steering stick and left Fire button. Cruise toggles forward thrust. Holding Boost includes thrust, and Brake cancels cruise.
- Original procedural exploration music changes to a combat layer during nearby combat and returns after the encounter. Music has its own volume control and pauses with the game.

The eight-chapter campaign follows Captain Mira Vale and the conflict over the Helion Gateway. Free roam offers three sectors and optional patrols, surveys and docking. Progress is stored in local browser storage.

## Graphics and simulation

The main renderer uses WebGL 2, procedural original spacecraft and planetary scenes. The world uses compressed fictional units and approximate collision shells. Terrain geometry and simulation collision boundaries differ. Flight assistance, fictional shields and gateway travel support playable pacing. The game does not model real astronomical distances or full orbital mechanics.

## Development

Run `npm install`, `npm run dev`, and open `/game`. Run `npm test` and `npm run build` for automated checks. The test suite includes a scripted eight-chapter flight, combat and objective tests, legacy site regressions, and two-client server tests.

## Cooperative patrol

Run `npm run server:nova` to start the Node server on localhost port 8787. Choose **Join cooperative patrol** in two clients and enter the same server and room. See `server/README.md` for HTTPS and origin configuration. The published static site cannot host this persistent server process. Multiplayer needs a separately hosted server. Rooms and player sessions are in memory and cooperative patrols currently use one sector. Production identity, durable accounts and distributed matchmaking remain future work.

## Source layout

- `novaShips.js` defines original procedural models and ship catalog.
- `novaWorld.js` renders the WebGL world and interactive hangar.
- `novaSim.js` owns fixed-step flight, combat, mission and sector state.
- `NovaGame.jsx` and `nova.css` implement the game UI.
- `novaNetwork.js` connects the browser to the cooperative server.
- `server/nova-server.js` owns cooperative room simulation.
