# Nova Frontier direction review

**Build the game around the people you bring home.** In the first two chapters, one spare battery can put Lin Orra back in the air or reinforce Tal’s convoy. A player who sees the consequences from the cockpit has a reason to care about the next flight. Make that experience excellent before expanding the campaign.

## What the original entry screens got wrong

I checked the supplied screens against the [hangar and briefing](../src/game/NovaGame.jsx) and navigated all four launch states in isolated Chromium sessions at 1440 × 760 and 390 × 844. The phone simulation used reduced motion with WebGL disabled. These are observations from before the redesign. The playtest targets below are proposals.

- **Story hid the mission.** “The Helion War” stayed fixed while the chapter changed. With a test save containing chapter 8 unlocked and a chapter 4 rescue checkpoint, the menu opened on chapter 8. Even after selecting chapter 4, I had to press “Launch mission” to discover “Resume · Rescue the shuttle” in the briefing. [Progress](../src/game/novaProgress.js) tracks unlocks and the checkpoint separately.
- **The ship was easy to admire and hard to choose.** Eight thumbnails showed names. The preview identified a role, but gave little help comparing how ships turn or survive. Tight headline spacing and a distant rotation hint competed with the silhouette.
- **The same orbital view promised the same flight.** Gate Run uses the fleet and awards stars. Championship uses hovercraft, separate parts and circuit records. Free roam can switch to an overhead rover or leave flight for Scrapjaw. Players need to know which vehicle and progress carry over.

## What changed after the review

The new [Story screen](entry-review/story.jpg) leads with the chapter and the next action. On reload, a saved [Lost Signals route](entry-review/checkpoint.jpg) opens ahead of later unlocks. The screenshot uses a pursuit checkpoint in an isolated browser profile. The pilot can still choose any unlocked chapter. **Mission briefing** offers resume and restart separately when a route is saved.

[Free roam](entry-review/free.jpg) points to the first landing site with a crystal left to find. [Championship](entry-review/race.jpg) shows the next unlock, while [Gate Run](entry-review/gate.jpg) shows the selected course and its best time after a finish. **Change ship** compares the eight ships. Speed includes engine upgrades. Armor is relative to the Spectre.

## Priorities and playtests

### 1. Validate the redesigned entry screen

Keep Story mode, Free roam and Race mode in stable positions. Give the chapter, destination or event the largest type. Name the action the button actually takes. Surface a saved rescue or pursuit even when a later chapter is unlocked. Pair the ship with a useful comparison derived from flight stats. Keep assistance easy to reach. This follows Xbox guidance on [consistent navigation](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/112) and [explaining context changes](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/114).

Give five new players separate tasks to resume the rescue, find Scrapjaw under Free roam, fly Gate Run and tune a hovercraft. Rotate the order. Aim for four of five reaching each destination unaided within 20 seconds, with zero accidental restarts. Record wrong turns on touch and keyboard.

### 2. Make First Flight and The Invasion the showcase

The [campaign](../src/game/novaCampaign.js) already asks pilots to hold position for four seconds at each of four masts. Keep the first hold to teach braking. Prototype a moving alignment pass at the last mast while the bomber approaches. Show the spare cell’s destination before committing. During the next interception, highlight Lin taking the flank or the extra 65 shield points absorbing a hit. [Emily Short’s GDC talk](https://gdcvault.com/play/1016833/Choice-and-Character-Lessons-from) explores paying off choices through character crises.

Time travel, waiting and decisions separately. Aim for four of five pilots explaining the cost of their choice and spotting its effect without reading a recap. Test both routes after reload. Keep Junior Pilot viable. A moving pass adds difficulty, so allow a slow approach and check crossings between simulation steps at 30, 60 and 120 FPS.

### 3. Fix moments where pilots lose the thread

In [Lost Signals](../src/game/novaSim.js), approaching the relay cannot start the beacon scan. Test whether pilots can follow the existing scan prompt. If they miss it, dim the relay until needed and put braking, range and Scan beside the beacon. Aim for four of five starting a scan within 15 seconds of entering range, then correctly resuming either [route](../src/game/novaSignals.js) after reload.

### 4. Give each return visit a purpose

Try one optional radio lead in Free roam that points toward an unvisited landing pad. Track whether pilots choose to investigate. [Subnautica’s design talk](https://www.gdcvault.com/play/1025745/The-Design-of-Subnauticann) describes using radio signals to structure exploration. Keep Scrapjaw an explicit arcade detour.

For Race mode, show the next championship unlock and a separate Gate Run best. The [recorded benchmark](NOVA_DESIGN_REVIEW.md#physics-and-difficulty) placed a driver who never steered on all three Easy podiums. Repeat the [race benchmark](HELION_RACING_PLAN.md) before changing pace. Check whether clean lines consistently beat rail riding with identical equipment while assisted players can still finish.
