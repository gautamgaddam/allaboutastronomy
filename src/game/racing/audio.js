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
  // Filtered noise behind the engines swells at the stands and on passes.
  const crowd = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    level = ctx.createGain();
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const wave = buffer.getChannelData(0);
  for (let i = 0; i < wave.length; i++) wave[i] = Math.random() * 2 - 1;
  crowd.buffer = buffer;
  crowd.loop = true;
  filter.type = 'bandpass';
  filter.frequency.value = 820;
  level.gain.value = 0;
  crowd.connect(filter).connect(level).connect(master);
  crowd.start();
  let pickups = 0,
    position = 4,
    cheerUntil = 0;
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
      if (p.collected !== pickups) pulse(signal, p.item === 'Cryo Cell' ? 1250 : 980, 0.26, 0.26);
      pickups = p.collected;
      const place = 1 + race.racers.filter((r) => r.s > p.s).length;
      if (place < position && t > 180) cheerUntil = t + 80;
      position = place;
      const s = p.s % race.track.length;
      const stands = s < 245 || s > race.track.length - 180 || Math.abs(s - race.track.length * 0.51) < 100;
      level.gain.setTargetAtTime(
        t < cheerUntil ? 0.32 : stands ? (p.lap === 3 ? 0.24 : 0.13) : 0.01,
        ctx.currentTime,
        0.18
      );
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
