# Free Roam • The first signal

**Proposal for VOIDROIT** | [34-second radio study](../output/speech/first-contact.mp3)

Free Roam gives you your own ship and a question to investigate. You choose where to go, what to measure and when to come home. The lasting reward is a chart of discoveries you can revisit, with the evidence you gathered and new leads to follow.

## From the hangar

Today the large Elysium panel describes one landing. G opens the Galaxy map for Elysium, Vesper Reach and Helion Gateway. Approach a pad within 650 game units and use L. Drive or tap to collect nine samples across Sunbreak Atoll, Frostfall Moon and Ember Moon. Each new sample earns two Garage stars. Surveys, docking and patrols offer other activities. Flight uses compressed game units.

Keep the three launch tabs, ship selection and existing saves. Give Free Roam a short invitation above Enter Free Roam.

> Choose a destination on the Galaxy map. Survey a signal from orbit or land and explore by rover.

Show the current local lead below it. Keep the nine samples as a local collection. Let a new pilot start a science trip immediately with the selected ship. No crystal or story unlock required. Keep co-op and arcade separate.

## First expedition • Who left the transmitter on?

Design target of ten to fifteen minutes with no combat or countdown. Use a fictional Earth orbit in 2186 for the wreck described in the supplied brief. Keep the historical ISS visit separate. The player can leave at any time.

1. **Choose.** Open the map and select Earth orbit → Unidentified pulse. Preview the route, time setting and return point. Enter a quiet approach with Earth below the canopy. Offer cockpit or chase view. A large damaged station rotates slowly around a central docking spine.
2. **Observe.** Hold fifty metres from the port. A receiver converts three radio peaks into tones two seconds apart. The onboard astronomer asks you to sweep off target. Aim past the station with the existing steering controls and scan again. Compare the two traces. The pulses vanish off target and return on the antenna. Accept either observation order. If the background still contains the signal, widen the sweep. A bearing alone cannot identify the emitter.
3. **Approach.** Match the central port's motion and request docking. Show range, closing speed, alignment and relative spin. Allow a retreat or an assisted hold. A fast pass triggers a wave-off with a specific correction. Never teleport through the hull.
4. **Board.** Enter first person through the airlock. Use handrails to stop, push off to coast and use suit jets to correct. A flashlight reveals a handwritten heart dated 2186-03-14 near the sleeping bay. Following the tether across a breach leads to a sealed crate. Both discoveries are optional. Keep the critical path short and illuminated.
5. **Verify.** Pull the blue memory core from Avionics A4. Fit it into the maintenance robot. Compare its time-stamped transmitter log with the observed pulses. Match a distinctive missing pulse in a longer recording to establish that an automatic beacon restarted after evacuation. The note hints at a crew member's identity. It cannot prove their fate.
6. **Return.** Log the two traces, source and remaining question. The recovered log reveals a relay near the Moon. Let the pilot head there, stay aboard or return to the original sector. Save the lead once. Replaying the site keeps the log intact.

Checkpoint at approach, hard dock and core recovery. If stranded, recall to the last safe handrail or airlock. Restore the core to exactly one location after reload. Make the astronomer's suggestions optional, replayable and silent when the player has already completed the step.

## What the headset sounds like

[Listen to the mix](../output/speech/first-contact.mp3). Original synthetic scratch dialogue using local macOS voices Daniel at 164, Alex at 170 and Samantha at 155 words per minute. Flight and pilot use a narrow radio band. Science is on the ship intercom. The preview compresses player actions into pauses. Trigger each line from actual measurements in play.

| Time | Speaker and trigger | Line |
|---|---|---|
| 00:01 | Flight, entering hold zone | Tug Four Seven, Flight. Hold at fifty metres. Confirm zero closure. |
| 00:06 | Pilot, range stable | Flight, Four Seven. Holding fifty. Range steady. |
| 00:15 | Astronomer, first three peaks | I count three pulses. Two seconds apart. Point the receiver just past the station. |
| 00:22 | Astronomer, off target | There. We lost it. Sweep back across the antenna. |
| 00:30 | Astronomer, signal reacquired | Same interval. Let's check the transmitter log in bay A four. |

Use call signs, one instruction and a short readback for critical numbers. Use observation, uncertainty and a test for science. References for cadence include [Apollo 11 flight audio](https://www.nasa.gov/history/apollo-11-audio-highlights/) and [Army radio procedure](https://rdl.train.army.mil/catalog-ws/view/100.ATSC/0C45D378-25E0-438E-8881-749EF51DE080/atp6_02x53.pdf). These are fictional lines.

Use cabin fans, suit breathing and contact vibration through grips. Cut the cabin bed on depressurization. No airborne bangs across vacuum. Reserve static for transmissions. Map receiver strength to loudness and preserve pulse spacing, following the idea of [Chandra data sonification](https://chandra.si.edu/sound/code/index.html). Mirror every pulse on a timed graph. Provide speaker captions, independent speech volume and replay. In novaAudio.js share the existing audio context, duck music under speech, interrupt chatter for safety, cancel stale lines on pause or exit and prevent repeated triggers.

## Where to explore next

| Stage | Playable outcome | Release check |
|---|---|---|
| 1 • Receiver | Test the pulse at an existing sector beacon using the selected ship, G and X. Add the journal before building interiors. | A first-time pilot can find the source with sound muted, reload and revisit both traces. |
| 2 • Earth orbit | Fly a dated reconstruction of [STS-135](https://www.nasa.gov/mission/sts-135/) and inspect Atlantis at the ISS. Offer the Nova ship as a clearly labeled simulation observer. | Identify the connecting port, match motion, abort and retry. The date and vehicle status remain visible. |
| 3 • Salvage | Reuse the approach model for the fictional 2186 station. Build one airlock, one corridor and A4 first. Add the sleeping bay, breached hull and crate after the core loop works. | Finish the investigation and return without firing or losing progress. |
| 4 • Solar System | Add historical shuttle encounters for Discovery, Endeavour, Columbia and Challenger in appropriate eras. Include Hubble servicing, Apollo landing sites, Mars rovers, Webb observations and Voyager flyby replays. | Each stop has a sourced date, one meaningful task and a way home. Preserve real mission outcomes. |
| 5 • Deep sky | Use the telescope to time a pulsar, compare stellar spectra and examine galaxies. Offer fictional jumps to authored systems, then optional alternate universes with declared changes to the rules. | The map always distinguishes observation, reconstruction and fictional travel. Each new universe changes an experiment the player can repeat at home. |

Build a searchable catalogue separately from detailed encounters. Ingest reviewed snapshots with stable identifiers, source, epoch, uncertainty, status and rights. Use [Space-Track documentation](https://www.space-track.org/documentation) for Earth satellite coverage and [JPL Horizons](https://ssd.jpl.nasa.gov/horizons/) for supported trajectories. Audit missing records, duplicates, reentries and retired vehicles. Never invent a present position for an object with no reliable trajectory. Publish coverage counts by category and date. Stream nearby models only. Neither every launched object nor every possible universe can be guaranteed.

## Physics and engineering gates

- Preserve legacy flight. Use a separate SI simulation for orbital encounters with metres, seconds, kilograms and radians. Use Earth-centred inertial states for propagation and port-relative states for approach. Transform position and velocity together, including the rotating port's angular velocity crossed with its offset. Rebase rendering near the camera.
- Model Newtonian gravity and thrust with acceleration equal to −μr/|r|³ + F/m. Integrate at the existing fixed 1/60 second step locally. Test free drift, equal and opposite impulses, propellant limits, angular momentum, orbital energy drift and convergence against a smaller step. Add drag and perturbations where relevant to the encounter duration. Document omissions and trajectory error per scenario.
- Prototype soft capture below 0.1 m/s relative speed, within 0.2 m lateral offset and 3 degrees of alignment with low relative spin. Tune against playtests. These are game assists. Use swept contact tests for hulls and handrails. Check fast, sideways and reverse passes. Microgravity comes from shared free fall. A rotating ring has different apparent motion from the hub.
- Use dated ephemeris playback or validated time acceleration for long transfers. Stop fast-forward before approach. Display one-way radio delay as distance divided by c for stationary endpoints, solve for moving endpoints on long paths. Keep the astronomer onboard. A ship with mass cannot reach [light speed](https://imagine.gsfc.nasa.gov/ask_astro/relativity.html). Reserve instant crossings for explicitly fictional gates. Defer relativistic flight until time dilation, Doppler shift and aberration are modeled and tested.
- Put observation rules in a deterministic module called by novaSim.js. Expose evidence through getSnapshot to NovaGame.jsx and both renderers. Store versioned discoveries apart from campaign and race data. Check old and corrupt saves, repeat visits, pause, muted play, touch controls, controller focus where available and compatibility graphics. Compare identical inputs at 30, 60 and 120 render frames per second. Run focused tests, npm test, npm run build and isolated desktop and phone playtests for each implementation milestone.
