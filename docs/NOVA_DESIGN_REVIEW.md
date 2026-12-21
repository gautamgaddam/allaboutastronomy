# Nova Frontier design review

**Recommendation — Cinematic orbit.** The hull, launch action and current objective should be the three easiest things to identify. Use dark blue surfaces behind white text, cool highlights for selection and amber for launch. Preserve separate danger and heat indicators. [Compare all nine launch previews](design-previews/index.html) with the development server running. The alternatives are visual studies of the same game state.

## What made the game confusing

The old hangar asked players to interpret three different kinds of button as if they did the same thing. Story, Free roam and Gate run reconfigured the launch action. Race opened a different garage. Scrapjaw opened another game in the header. A second issue was the repeated word “race” across two simulations with different vehicles and saves. Choosing a flagship and then opening a garage with a starter hovercraft could look like lost progress.

Use the player's goal as the top-level decision. Keep setup in place until an explicit action opens an activity. This follows the consistent navigation principle in [Xbox guideline 112](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/112) and the emphasis on explaining the effect of controls in [guideline 114](https://learn.microsoft.com/en-in/gaming/accessibility/xbox-accessibility-guidelines/114). [Forza Motorsport's quick start guide](https://support.forza.net/hc/en-us/articles/21424324412051-Forza-Motorsport-Quick-Start-Guide) illustrates why driving assists and event selection deserve separate decisions. For Nova that means only showing Junior Pilot where the flight simulation supports it.

| Choice | What the player expects | Where confusion can still occur |
|---|---|---|
| Story mode | Select a chapter, see its premise and launch with a ship. | A story premise can omit the immediate action. The briefing and in-flight tracker should name the target, action, distance and failure condition. |
| Free roam | Explore, jump, land, collect and optionally fight. | The overhead rover changes scale and input. Label it as a rover survey before descent. Co-op requires a server. |
| Free roam → Scrapjaw arcade | Enter a separate arcade challenge and return via Help. | The ship, controls and score belong to Scrapjaw. Its blocky silhouettes and short sessions work best as a clearly named diversion. |
| Race mode → Championship | Preview the equipped hovercraft, open the racing garage, choose track and tune. | The racing garage owns its own parts, records, assists and difficulty. A ship upgrade cannot make a hovercraft faster. |
| Race mode → Gate Run | Choose ship and course, fly through nine gates, earn flight stars. | Unlike the championship, this is a free-flight time and placement event. Make a missed gate and the recovery approach visible. |

## Visual direction

- **A · Cinematic orbit** gives the ship room against a quiet curved horizon. The 3D preview uses antialiasing and a bounded framebuffer. The previous low resolution and pixel scaling made hull detail look accidental. Keep motion optional and verify the static fallback without WebGL.
- **B · Retro spaceport** has the strongest sense of a lived-in place. Its high-contrast structures compete with the wing edges and its pixel grid differs from the flight scene. If selected, extend that treatment consistently through cockpit, vehicles and terrain.
- **C · Graphic arcade** has a strong silhouette and playful racing identity. Under sustained flight, large outlined elements and vivid backgrounds would compete with targets. Keep decoration away from aim and braking cues.

A flat overlay can be the right instrument for a 3D world. The flight simulation places the ship, guns and targets. The cockpit draws a dashboard on a 2D canvas. The map and rover have deliberate overhead views. Compatibility rendering also uses the same flight state. These differences should be clear at transitions. This pass aligns launch, HUD, briefing and racing colors. The cockpit remains illustrated, the rover is still overhead, and Scrapjaw retains its own art. The next fidelity investment should be cohesive cockpit geometry and readable surfaces at speed, before adding any new mode.

## Physics and difficulty

Flight and hover racing use separate 60 Hz update loops. Scrapjaw runs its own 120 Hz steps. Keep rendering independent of the clock, as described by [Fix Your Timestep!](https://new.gafferongames.com/post/fix_your_timestep/). These are assisted arcade simulations. Ship speed limits, hover springs, braking, magnetic ramps and missed-gate recovery are explicit game rules. In deep-space simulation flight, allow coasting while rotating. Never infer a hit or score from camera overlap.

A real discrepancy existed in Gate Run. Rivals received credit based on proximity after reaching the gate plane. The player was tested at the actual intersection. Both now use the forward crossing and interpolated point within the same disk, including its edge. A miss resets the approach with zero velocity. Regression coverage includes a near miss, a glancing pass and a start behind the gate.

The automated championship benchmark ran seven control policies on three tracks and three difficulties. Without steering, the driver placed **2nd, 1st, 2nd** on Easy, **8th, 4th, 6th** on Medium and **8th, 8th, 8th** on Hard in Coast, Canyon and Helion order. Easy therefore permits all three podium unlocks without steering. These scripted results measure game rules, not human skill. Preserve accessible assists. In the next balance pass compare corner exit speed, rail contact losses and AI speed on Canyon. Test whether clean steering reliably beats rail riding before changing rival pace.

## Next playtest

1. Give a new player four tasks without coaching. Resume a chapter, find Scrapjaw, start a spacecraft race and tune a hovercraft. Record the first click, wrong exits and whether they can return. Compare phone and keyboard.
2. Play Lost Signals with a fresh pilot. Before prompting, record whether they understand scanning and the consequences of pursuit versus rescue. Measure time spent navigating, deciding, executing and waiting separately. Add a meaningful decision or a changed objective where play is thin. Avoid lengthening travel or enemy health simply to increase duration.
3. Compare assisted and unassisted pilots on the same track. Test a late brake, sharp contact, shortcut merge and checkpoint recovery. Recheck the 30/60/120 FPS replay, both camera views and fallback graphics. Keep launch choices separate from rewards and preserve legacy saves.

The evidence here comes from code inspection, rendered screens and repeatable automated checks. Human comprehension and enjoyment still need observation.
