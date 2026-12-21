// One short-lived synth per race. All oscillators run on the same audio clock.
export function raceAudio(craft, muted) {
  if (!globalThis.AudioContext) return null;
  const ctx = new AudioContext(),
    master = ctx.createGain();
  master.connect(ctx.destination);
  master.gain.value = muted ? 0 : 0.21;
  function voice(type, volume) {
    const osc = ctx.createOscillator(),
      amp = ctx.createGain();
    osc.type = type;
    osc.connect(amp);
    amp.connect(master);
    amp.gain.value = volume;
    osc.start();
    return {osc, amp};
  }
  const engine = voice(['triangle', 'sine', 'sawtooth', 'square'][craft], 0.11);
  const overtone = voice('sine', 0.042),
    bass = voice('triangle', 0),
    lead = voice('sine', 0),
    signal = voice('sine', 0);
  let beat = -1,
    prior = -181;
  const notes = [0, 7, 12, 15, 10, 7, 3, 7, 0, 7, 12, 19, 17, 12, 7, 3];
  function pulse(v, hz, level, duration) {
    const now = ctx.currentTime;
    v.osc.frequency.setValueAtTime(hz, now);
    v.amp.gain.cancelScheduledValues(now);
    v.amp.gain.setValueAtTime(level, now);
    v.amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  }
  return {
    update(race, paused, mute) {
      const p = race.racers[0],
        t = race.tick;
      master.gain.setTargetAtTime(mute || paused ? 0 : 0.21, ctx.currentTime, 0.018);
      if (paused || mute) return;
      const base = 41 + craft * 7 + p.v * 0.86;
      engine.osc.frequency.setTargetAtTime(base, ctx.currentTime, 0.055);
      overtone.osc.frequency.setTargetAtTime(base * (p.boost ? 4 : 2.02), ctx.currentTime, 0.045);
      const n = Math.floor(t / 8);
      if (n >= 0 && beat !== n) {
        const root = [55, 65.41, 49, 58.27][Math.floor(n / 16) % 4];
        if (n % 2 === 0) pulse(bass, root * (n % 4 ? 2 : 1), 0.31, 0.23);
        pulse(lead, root * 4 * 2 ** (notes[n % 16] / 12), 0.081, 0.18);
        beat = n;
      }
      if (t < 60 && Math.floor(prior / 60) !== Math.floor(t / 60)) pulse(signal, t >= 0 ? 880 : 440, 0.35, 0.28);
      if (p.hit > 20 && Math.floor(prior / 12) !== Math.floor(t / 12)) pulse(signal, 71, 0.4, 0.12);
      prior = t;
    },
    unlock() {
      ctx.resume().catch(() => {});
    },
    dispose() {
      ctx.close().catch(() => {});
    },
  };
}
