export function integrityVisible(game,inspect){
  return inspect || game.hull<=25 ||
    (!game.docked && (game.shield<100||game.hull<100) && game.time-game.lastHit<4);
}
