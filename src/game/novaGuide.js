import {PORTS, specimens} from './novaAdventure.js';
export function flightGuide(game, hud, touch, session, lock) {
  const fly = touch
    ? 'Tap Cruise and drag the right stick. Brake stops cruise.'
    : 'Hold W to fly. Drag to turn. Space brakes.';
  const fight = lock?.obstructed
    ? 'Move around cover for a clear shot.'
    : hud.heat > 90
      ? 'Release Fire to cool your guns.'
      : touch
        ? 'Steer toward red · Hold Fire'
        : 'Drag toward red · Hold F';
  if (session)
    return [
      'Patrol with your squad',
      fly + ' ' + fight,
      'Stay together. Leaving the flight disconnects you from the room.',
    ];
  if (hud.race)
    return [
      `Cross green gate ${Math.min(hud.race.index + 1, hud.race.count)} of ${hud.race.count}`,
      game.junior ? 'Steering is assisted. Boost on straights.' : fly + ' Blue rings show what comes next.',
      'Miss a gate and you get another approach. Beat three rivals for four stars. Each place behind first earns one fewer.',
    ];
  if(hud.battle&&!hud.surface&&!hud.transit){
    const patrol=game.mode==='free';
    const hint=hud.battle.done?'Patrol again or land to explore':hud.battle.delay?'Cool your guns · Watch ahead':game.junior?'Face red markers to auto-fire':fight;
    return [hud.objective,hint,patrol?'Clear all three waves. Earn one star per personal kill, up to three per patrol. Jumping away abandons the patrol.':'Destroy every ship in the wave. The next group arrives automatically. Your first chapter clear earns three stars.',hint];
  }
  if (game.mode === 'free') {
    const left = specimens(game.sector).filter((s) => !(game.pilot.samples & s.bit)).length;
    const goal =
      game.pilot.samples === 511
        ? 'All nine crystals collected'
        : !left
          ? hud.surface
            ? 'Port complete · Take off'
            : 'Port complete · Jump to another port'
          : hud.surface
            ? `Collect crystals · ${left} left`
            : hud.portDistance <= 650
              ? 'Land at ' + PORTS[game.sector].name
              : 'Fly within 650 u of the landing pad';
    const hint =
      game.pilot.samples === 511
        ? 'Explore freely or return to the hangar'
        : !left
          ? 'Open Galaxy map'
          : hud.portDistance <= 650
            ? 'Tap Land to collect crystals'
            : 'Follow the pad marker';
    return [
      goal,
      hud.surface
        ? 'Tap a crystal to drive to it. Take off to visit another port.'
        : fly + ' Select Land near the pad.',
      'Combat patrol brings three waves. Each new crystal earns two stars. Find three at each port. Spend stars in the hangar garage.',
      hint,
    ];
  }
  const goal = hud.objective || game.objective;
  const tip = hud.survey
    ? touch
      ? 'Brake below 25 and tap Scan in range.'
      : 'Brake below 25 with Space and press X in range.'
    : game.junior
      ? 'Keep enemies in front. Your weapons fire automatically.'
      : game.missionIndex === 0 && game.leg === 0
        ? fight
        : hud.signal
          ? 'Follow the signal arrow. ' + fly
          : hud.combat?.threat?.role === 'torpedo'
            ? 'Shoot the torpedo before it hits the convoy.'
            : hud.combat?.threat
              ? 'Break the lock by flying behind cover.'
              : 'Follow the amber marker. ' + fly;
  return [
    goal,
    tip,
    'Complete each objective to advance. Your first clear earns three stars. If your hull breaks, choose Retry mission.',
  ];
}
