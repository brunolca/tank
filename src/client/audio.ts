// Tiny synthesized sound kit + procedural march so the game ships with zero audio assets.

let ctx: AudioContext | undefined;
let master: GainNode;
let sfxBus: GainNode;
let musicBus: GainNode;
let noiseBuf: AudioBuffer;
let musicOn = localStorage.getItem('tanks.music') !== '0';
// « Les options » (iteration 43): a volume for the music and one for the sounds, 0 to 1
const readVol = (k: string, d: number) => { try { const v = Number(localStorage.getItem(k) ?? d); return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : d; } catch { return d; } };
let musicVol = readVol('tanks.vol.music', 1);
let sfxVol = readVol('tanks.vol.sfx', 1);
const musicGain = () => (musicOn ? 0.22 * musicVol : 0);

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  ctx = new AudioContext();
  master = ctx.createGain();
  master.gain.value = 0.7;
  const comp = ctx.createDynamicsCompressor();
  master.connect(comp).connect(ctx.destination);
  sfxBus = ctx.createGain();
  sfxBus.gain.value = sfxVol;
  sfxBus.connect(master);
  musicBus = ctx.createGain();
  musicBus.gain.value = musicGain();
  musicBus.connect(master);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}

function noise(t: number, dur: number, freq: number, q: number, gain: number, type: BiquadFilterType = 'lowpass', sweepTo?: number) {
  if (!ctx) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.setValueAtTime(freq, t);
  if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
  f.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(sfxBus);
  src.start(t, Math.random() * 0.5);
  src.stop(t + dur + 0.05);
}

function tone(t: number, dur: number, f0: number, f1: number, gain: number, type: OscillatorType = 'sine', bus?: GainNode) {
  if (!ctx) return;
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(bus ?? sfxBus);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function pan(x: number) {
  return Math.max(-1, Math.min(1, (x - 11) / 11));
}
void pan;

export const sfx = {
  shot(rocket: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (rocket) {
      noise(t, 0.35, 3000, 0.8, 0.5, 'bandpass', 600);
      tone(t, 0.18, 220, 80, 0.35, 'sawtooth');
    } else {
      noise(t, 0.12, 2500, 0.7, 0.45, 'lowpass', 300);
      tone(t, 0.1, 180, 60, 0.5, 'triangle');
    }
  },
  /** Through a portal: a quick wobbling sweep, softer for shells. */
  warp(tank: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const g = tank ? 0.16 : 0.06;
    tone(t, 0.22, 300, 1400, g, 'sine');
    tone(t + 0.04, 0.2, 450, 1900, g * 0.6, 'triangle');
    if (tank) noise(t, 0.25, 4000, 2, 0.08, 'bandpass', 900);
  },
  bounce() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.07, 1500, 900, 0.12, 'square');
  },
  pop() {
    if (!ctx) return;
    noise(ctx.currentTime, 0.1, 1800, 1, 0.25, 'bandpass', 500);
  },
  boom(big: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, big ? 1.2 : 0.8, 1200, 0.5, big ? 1 : 0.8, 'lowpass', 60);
    tone(t, big ? 0.7 : 0.5, 110, 30, 0.9, 'sine');
  },
  mineSet() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.08, 660, 660, 0.15, 'square');
    tone(t + 0.1, 0.1, 880, 880, 0.15, 'square');
  },
  /** « Détonateur » (iteration 52): the remote mine answers with a little radio chirp. */
  remoteSet() {
    if (!ctx) return;
    const t = ctx.currentTime + 0.22;
    tone(t, 0.05, 1320, 1760, 0.07, 'sine');
    tone(t + 0.07, 0.05, 1760, 2200, 0.06, 'sine');
  },
  /** Its owner presses the plunger: a click, then a rising beep just before the blast. */
  detonate() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.03, 3500, 2, 0.22, 'highpass');
    tone(t + 0.02, 0.12, 900, 2400, 0.12, 'square');
  },
  /** « Passe-muraille » (iteration 52): a soft airy whistle on top of the shot. */
  ghostShot() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.28, 520, 880, 0.06, 'sine');
    noise(t, 0.22, 2400, 0.8, 0.05, 'bandpass', 1200);
  },
  /** The ghost shell slips into a wall: a wobbly « wouuh ». */
  ghostPass() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.32, 700, 300, 0.09, 'sine');
    tone(t + 0.04, 0.3, 740, 330, 0.05, 'triangle');
  },
  /** The Maçon lays a block: two hollow knocks of wood and a little scrape of the trowel. */
  build() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.06, 420, 300, 0.22, 'triangle');
    tone(t + 0.11, 0.07, 520, 360, 0.2, 'triangle');
    noise(t + 0.2, 0.14, 2800, 1.4, 0.12, 'bandpass', 1800);
  },
  /** A Pilleur snatches a crate: a sly little « hé hé » on two descending notes and a rustle of burlap. */
  steal() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.12, 1600, 1.2, 0.14, 'bandpass', 900);
    tone(t + 0.05, 0.09, 740, 620, 0.16, 'square');
    tone(t + 0.17, 0.12, 620, 470, 0.16, 'square');
  },
  /** « Les ponts » (iteration 33): the planks crack, a long creak, then the clatter of wood far down the pit. */
  bridge() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.09, 3200, 1.2, 0.35, 'bandpass', 2200);
    tone(t + 0.03, 0.45, 210, 120, 0.16, 'sawtooth');
    for (let i = 0; i < 4; i++) tone(t + 0.42 + i * 0.09 + Math.random() * 0.03, 0.06, 520 - i * 60, 300 - i * 30, 0.1 - i * 0.015, 'triangle');
    noise(t + 0.4, 0.4, 700, 0.6, 0.18, 'lowpass', 150);
  },
  /**
   * « La glace qui craque » (iteration 101): 1 a crack runs through the ice (a sharp glassy « tchik » and a high ping
   * that rings away), 2 the cracked slab groans under the tracks (a low wobbling creak), 3 it breaks, « Plouf ! » (a
   * crunch of ice, then a deep gulp of water and a few bubbles).
   */
  ice(stage: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (stage === 1) {
      noise(t, 0.05, 5200, 3, 0.26, 'bandpass', 3000);
      tone(t, 0.5, 2600, 1900, 0.05, 'sine');
      tone(t + 0.04, 0.35, 3400, 2900, 0.03, 'sine');
      return;
    }
    if (stage === 2) {
      tone(t, 0.5, 95, 70, 0.1, 'sawtooth');
      tone(t + 0.05, 0.4, 1400, 900, 0.025, 'sine');
      for (let i = 0; i < 3; i++) noise(t + 0.08 + i * 0.11, 0.03, 4200, 3, 0.08, 'bandpass');
      return;
    }
    noise(t, 0.12, 3800, 1.5, 0.3, 'bandpass', 1500);
    tone(t + 0.06, 0.35, 260, 70, 0.22, 'sine');
    noise(t + 0.08, 0.45, 600, 0.7, 0.2, 'lowpass', 180);
    for (let i = 0; i < 4; i++) tone(t + 0.3 + i * 0.08 + Math.random() * 0.04, 0.06, 500 + Math.random() * 300, 900 + Math.random() * 300, 0.04, 'sine');
  },
  /**
   * « Le puzzle » (iteration 91): 0 a piece comes loose (a dry wooden creak and a rattle), 1 it falls into the dark (a
   * hollow « clonk », then the knock of wood far below).
   */
  puzzle(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      tone(t, 0.32, 150 + Math.random() * 30, 95, 0.09, 'sawtooth');
      for (let i = 0; i < 5; i++) noise(t + 0.05 + i * 0.07, 0.04, 2400 - i * 150, 2, 0.12, 'bandpass');
      return;
    }
    noise(t, 0.08, 2600, 1.4, 0.3, 'bandpass', 900);
    tone(t, 0.3, 330, 140, 0.18, 'triangle');
    tone(t + 0.02, 0.5, 110, 55, 0.14, 'sine');
    tone(t + 0.5, 0.08, 260, 220, 0.05, 'triangle');
    noise(t + 0.48, 0.18, 500, 0.8, 0.08, 'lowpass', 200);
  },
  /** « Les baudruches » (iteration 98): a string snaps and the balloon whistles away (0), or a loose one is caught, a rubbery squeak up (1). */
  balloon(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.03, 4200, 3, 0.22, 'bandpass', 2500);
      tone(t, 0.07, 520, 180, 0.12, 'triangle');
      tone(t + 0.05, 0.42, 700, 1500, 0.05, 'sine');
      noise(t + 0.05, 0.4, 1800, 0.9, 0.05, 'bandpass', 3800);
      return;
    }
    if (what === 2) { // a balloon deflating: a long rubbery « pfffuiii » falling away
      tone(t, 0.7, 900, 240, 0.06, 'sawtooth');
      noise(t, 0.7, 1500, 1.2, 0.07, 'bandpass', 500);
      return;
    }
    tone(t, 0.09, 600, 900, 0.09, 'square');
    tone(t + 0.08, 0.14, 900, 1350, 0.08, 'triangle');
    tone(t + 0.2, 0.12, 1350, 1600, 0.06, 'sine');
  },
  /** « Les interrupteurs » (iteration 40): a shell hits a switch, a big wooden « clac » and a two-note chime (up for red, down for blue). */
  flip(phase: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.05, 3600, 1.5, 0.4, 'bandpass', 2600);
    tone(t, 0.05, 900, 500, 0.2, 'square');
    const [a, b] = phase ? [880, 660] : [660, 880];
    tone(t + 0.07, 0.12, a, a, 0.14, 'triangle');
    tone(t + 0.18, 0.18, b, b, 0.14, 'triangle');
  },
  /** « Les miroirs » (iteration 57): a shell turned on the glass, a bright little « ting » with a shimmer. */
  glint() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const f = 2350 + Math.random() * 300;
    tone(t, 0.22, f, f, 0.07, 'sine');
    tone(t, 0.16, f * 1.5, f * 1.5, 0.035, 'sine');
    tone(t + 0.04, 0.3, f * 2.01, f * 2.01, 0.025, 'sine');
    noise(t, 0.04, 7000, 2, 0.06, 'highpass');
  },
  /** « Le Meunier » (iteration 64): a sack of flour swishes through the air. */
  sack() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.28, 500, 1.5, 0.07, 'bandpass', 1500);
    tone(t, 0.12, 190, 120, 0.04, 'triangle');
  },
  /** The sack bursts into a cloud, a soft « pouf » of flour (blown: a blast scatters a cloud, a breathier gust). */
  flour(blown = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, blown ? 0.35 : 0.5, blown ? 1400 : 700, 0.8, blown ? 0.1 : 0.16, 'lowpass', blown ? 300 : 200);
    if (!blown) tone(t, 0.1, 140, 70, 0.08, 'sine');
  },
  /** « Les moulins » (iteration 63): a sail bats a shell away, a hollow wooden « tac » and the flap of the cloth. */
  /** « Les champignons » (iteration 69): a shell bounces off a pinball bumper, a springy « boing » and a bright bell. */
  bump() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const f = 300 + Math.random() * 60;
    tone(t, 0.16, f, f * 2.2, 0.12, 'square');
    tone(t, 0.22, f * 4, f * 4, 0.05, 'sine');
    tone(t + 0.05, 0.25, f * 5.04, f * 5.04, 0.04, 'triangle');
    noise(t, 0.03, 2500, 2, 0.08, 'bandpass');
  },
  /** « Les toupies » (iteration 87): what 0 a shell knocks a top (« Tac ! », wood on wood), 1 a top knocks a tank (« Bing ! » and a dizzy warble), 2 a clack against a wall. */
  top(what: number, mine = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 2) { tone(t, 0.05, 900 + Math.random() * 200, 700, 0.035, 'triangle'); noise(t, 0.02, 3200, 3, 0.03, 'bandpass'); return; }
    if (what === 4) { // « Le Lanceur » (iteration 88): a launched top runs down and falls over, « toc… toc… tac »
      for (let k = 0; k < 3; k++) tone(t + k * (0.16 - k * 0.04), 0.05, 760 - k * 60, 600 - k * 60, 0.045 - k * 0.01, 'triangle');
      noise(t + 0.3, 0.05, 1400, 3, 0.05, 'bandpass');
      return;
    }
    if (what === 0) {
      tone(t, 0.06, 640, 520, 0.09, 'triangle');
      noise(t, 0.035, 1800, 4, 0.08, 'bandpass');
      tone(t + 0.02, 0.35, 1200, 1900, 0.025, 'sine'); // the top whirs up
      return;
    }
    tone(t, 0.09, 980, 980, mine ? 0.1 : 0.06, 'sine');
    tone(t, 0.3, 1470, 1470, mine ? 0.05 : 0.03, 'triangle');
    for (let k = 0; k < 4; k++) tone(t + 0.1 + k * 0.11, 0.1, k % 2 ? 880 : 1180, k % 2 ? 1180 : 880, mine ? 0.035 : 0.02, 'sine'); // the stars spin
  },
  /** « Le flipper » (iteration 72): the counter ticks up (a bell, higher along the shell's run: rank 1 to 5). */
  flipDing(rank: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const f = 880 * Math.pow(2, (Math.max(1, Math.min(5, rank)) - 1) * (2 / 12));
    tone(t, 0.12, f, f, 0.05, 'sine');
    tone(t + 0.04, 0.18, f * 1.5, f * 1.5, 0.035, 'triangle');
  },
  /** The jackpot: a quick run up the bells, then a ringing chord, like a pinball paying out. */
  jackpot() {
    if (!ctx) return;
    const t = ctx.currentTime;
    [523, 659, 784, 1047, 1319].forEach((f, i) => tone(t + i * 0.055, 0.14, f, f, 0.07, 'square'));
    for (const f of [1047, 1319, 1568]) tone(t + 0.3, 0.7, f, f, 0.05, 'triangle');
    noise(t + 0.3, 0.25, 6000, 1, 0.04, 'highpass');
  },
  sail() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const f = 520 + Math.random() * 120;
    tone(t, 0.08, f, f * 0.6, 0.11, 'triangle');
    noise(t, 0.03, 1800, 3, 0.12, 'bandpass', 1400);
    noise(t + 0.03, 0.12, 900, 1, 0.05, 'lowpass');
  },
  /** « Le Castor » (iteration 83): 0 its teeth go in (a run of dry little « crr » rasps of wood for as long as it gnaws), 1 the block gives (a woody « crac »). */
  gnaw(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      for (let i = 0; i < 9; i++) {
        const at = t + i * 0.16 + Math.random() * 0.03;
        noise(at, 0.07, 2600 + Math.random() * 900, 5, 0.07, 'bandpass', 1500);
        noise(at + 0.03, 0.05, 1200, 3, 0.04, 'bandpass', 700);
      }
    } else {
      noise(t, 0.05, 3200, 2, 0.16, 'bandpass', 900);
      tone(t, 0.12, 240, 110, 0.12, 'triangle');
      noise(t + 0.04, 0.25, 700, 1, 0.08, 'lowpass', 180);
    }
  },
  /**
   * « Le Chasse-neige » (iteration 84): 0 it revs up (a diesel growl climbing, a two-tone warning beep), 1 it charges (a
   * roar and the hiss of snow thrown aside), 2 it slams into a wall (a big metal « bang » and a wobbling ring), 3 it brakes.
   */
  plow(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      tone(t, 1.1, 55, 120, 0.14, 'sawtooth');
      tone(t, 1.1, 56.5, 122, 0.08, 'square');
      for (let i = 0; i < 3; i++) { tone(t + i * 0.36, 0.14, 880, 880, 0.05, 'square'); tone(t + i * 0.36 + 0.16, 0.14, 660, 660, 0.05, 'square'); }
      noise(t, 1.0, 220, 0.8, 0.06, 'lowpass');
    } else if (what === 1) {
      tone(t, 0.9, 130, 90, 0.13, 'sawtooth');
      noise(t, 1.2, 2400, 0.7, 0.12, 'bandpass', 900);
      noise(t + 0.1, 1.0, 5000, 0.6, 0.05, 'highpass');
    } else if (what === 2) {
      noise(t, 0.35, 900, 1, 0.45, 'lowpass', 120);
      tone(t, 0.25, 150, 50, 0.3, 'triangle');
      tone(t + 0.02, 0.9, 523, 515, 0.06, 'sine');
      tone(t + 0.02, 0.9, 1047, 1040, 0.035, 'sine');
      for (let i = 0; i < 3; i++) tone(t + 0.35 + i * 0.12, 0.1, 1568 - i * 200, 1760 - i * 200, 0.04, 'sine'); // little stars
    } else if (what === 3) {
      noise(t, 0.4, 1600, 0.8, 0.08, 'bandpass', 500);
      tone(t, 0.3, 110, 60, 0.07, 'sawtooth');
    }
  },
  /** « Le Yo-yo » (iteration 80): 0 the throw (a quick rising whirr of string), 1 the turn at the end of the string (a taut « twang » and the whirr going down), 2 back in the barrel (a little wooden clack). */
  yoyo(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      tone(t, 0.22, 380, 900, 0.07, 'triangle');
      noise(t, 0.2, 1600, 4, 0.06, 'bandpass', 3200);
    } else if (what === 1) {
      tone(t, 0.09, 520, 500, 0.07, 'sawtooth');
      tone(t + 0.04, 0.26, 900, 360, 0.06, 'triangle');
      noise(t + 0.04, 0.22, 3000, 4, 0.05, 'bandpass', 1400);
    } else if (what === 3) { // « Le yo-yo de poche » (iteration 81): a crate hooked on the string, a little wooden knock and a rising « hop »
      tone(t, 0.05, 300, 260, 0.08, 'triangle');
      tone(t + 0.05, 0.14, 500, 1100, 0.06, 'triangle');
      noise(t, 0.04, 1400, 3, 0.08, 'bandpass', 900);
    } else {
      tone(t, 0.04, 900, 600, 0.08, 'triangle');
      noise(t, 0.03, 2400, 3, 0.09, 'bandpass', 1800);
    }
  },
  /** « Les dominos » (iteration 79): a domino tips over onto the next one, a dry « toc » of wood, a little higher down the line (n: its rank). */
  domino(n: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const f = 620 * Math.pow(2, Math.min(12, Math.max(0, n - 1)) / 24) * (0.97 + Math.random() * 0.06);
    tone(t, 0.05, f, f * 0.7, 0.1, 'triangle');
    noise(t, 0.025, 2600, 3, 0.1, 'bandpass', 1800);
  },
  /** The last domino of a chain lands: a heavy wooden slap on the table, longer after a long chain. */
  dominoLand(n: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.18 + Math.min(0.2, n * 0.02), 160, 70, 0.16, 'sine');
    noise(t, 0.09, 900, 1, 0.18, 'lowpass');
    noise(t, 0.03, 2200, 2, 0.08, 'bandpass');
  },
  /** « Les tonneaux » (iteration 118): the fuse catches, « Pschhh », a fizzing hiss that rises. */
  kegFuse() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.5, 5200, 1.5, 0.07, 'bandpass', 7800);
    noise(t + 0.05, 0.45, 3000, 3, 0.04, 'highpass');
    tone(t, 0.03, 1800, 1400, 0.03, 'square');
  },
  /** The keg bursts: on top of the blast, the crack of splintering staves and a little paper « pop » of confetti, higher down the chain (n). */
  kegBurst(n: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 4; i++) noise(t + i * 0.025, 0.05, 2400 + i * 300, 2, 0.12, 'bandpass', 1600);
    const f = 340 * Math.pow(2, Math.min(10, n - 1) / 12);
    tone(t + 0.04, 0.12, f, f * 1.8, 0.07, 'triangle');
  },
  /** « Les tremplins » (iteration 125): what 0 a shell takes off from a ramp (a hollow wooden « tonk » and a rising whistle), 1 it lands (a soft « toc » on the floor). */
  ramp(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      tone(t, 0.06, 420, 300, 0.09, 'triangle');
      noise(t, 0.04, 1800, 3, 0.06, 'bandpass');
      tone(t + 0.02, 0.36, 520, 1240, 0.035, 'sine');
    } else {
      tone(t, 0.07, 260, 150, 0.08, 'triangle');
      noise(t, 0.05, 900, 2, 0.05, 'bandpass');
    }
  },
  /**
   * « La Balle magique » (iteration 127): 0 a rubber ball springs (a wobbling « boing » that bends up), 1 it lands (a soft
   * rubbery thud), 2 it pops at the end of its last roll (a little squeak), 3 the launcher fires (a hollow « pomf »).
   */
  boing(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      tone(t, 0.05, 180, 120, 0.08, 'triangle');
      tone(t + 0.01, 0.3, 260, 620, 0.05, 'sine');
      tone(t + 0.04, 0.24, 300, 700, 0.025, 'triangle');
    } else if (what === 1) {
      tone(t, 0.08, 150, 90, 0.08, 'sine');
      noise(t, 0.03, 700, 2, 0.03, 'bandpass');
    } else if (what === 2) {
      tone(t, 0.09, 900, 1500, 0.035, 'sine');
      noise(t + 0.02, 0.04, 2600, 3, 0.04, 'bandpass');
    } else {
      tone(t, 0.1, 210, 110, 0.11, 'sine');
      noise(t, 0.05, 500, 1.5, 0.06, 'lowpass');
      tone(t + 0.03, 0.16, 330, 520, 0.03, 'triangle');
    }
  },
  /**
   * « Le Jongleur » (iteration 128): 0 a ball tossed up (a soft wooden « tock » and a rising whistle), 1 one thrown (a
   * quick « whip » and a clack), 2 one caught back (a clack in the palm and a little « ta-da » of two notes), 3 its balls
   * drop (three wooden knocks on the table, one after the other).
   */
  juggle(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.025, 1800, 3, 0.04, 'bandpass');
      tone(t, 0.18, 520, 880, 0.03, 'sine');
    } else if (what === 1) {
      noise(t, 0.06, 2400, 1.2, 0.05, 'highpass');
      tone(t, 0.05, 900, 420, 0.05, 'triangle');
      noise(t + 0.02, 0.025, 1400, 4, 0.05, 'bandpass');
    } else if (what === 2) {
      noise(t, 0.025, 1300, 4, 0.06, 'bandpass');
      tone(t + 0.05, 0.12, 784, 784, 0.03, 'triangle');
      tone(t + 0.13, 0.2, 1175, 1175, 0.03, 'triangle');
    } else {
      for (let i = 0; i < 3; i++) {
        noise(t + i * 0.13, 0.03, 900 + i * 150, 4, 0.06, 'bandpass');
        tone(t + i * 0.13, 0.06, 300 - i * 30, 180, 0.04, 'triangle');
      }
    }
  },
  /** « Le Prisme » (iteration 126): a shell splits in three, a crystal « tiling » of three bright notes, a major chord. */
  prism() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.03, 5200, 4, 0.04, 'bandpass');
    tone(t, 0.32, 1568, 1568, 0.03, 'sine');
    tone(t + 0.035, 0.3, 1976, 1976, 0.026, 'sine');
    tone(t + 0.07, 0.34, 2349, 2349, 0.024, 'sine');
  },
  /** « Les haies » (iteration 85): a shell plunges into a hedge, « Frrt ! », a rustle of leaves and the snip of a twig. */
  hedge() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.22, 3200, 1, 0.12, 'bandpass', 2400);
    noise(t + 0.03, 0.12, 5200, 2, 0.06, 'highpass');
    tone(t, 0.03, 1500, 900, 0.03, 'triangle');
  },
  /** « Le Boomerang » (iteration 89): 0 thrown (a woody whoosh that whirls), 1 it turns home (a soft whirr), 2 caught (a dry wooden « clac » in the hand). */
  boomerang(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      for (let k = 0; k < 4; k++) noise(t + k * 0.06, 0.07, 900 + k * 180, 5, 0.05 - k * 0.008, 'bandpass', 1500 + k * 200); // vrr-vrr-vrr
      tone(t, 0.06, 320, 240, 0.07, 'triangle');
      return;
    }
    if (what === 1) {
      for (let k = 0; k < 3; k++) noise(t + k * 0.07, 0.06, 1300 - k * 150, 5, 0.03, 'bandpass', 900);
      return;
    }
    tone(t, 0.05, 700, 480, 0.1, 'triangle');
    noise(t, 0.035, 2600, 3, 0.1, 'bandpass', 1700);
    tone(t + 0.05, 0.12, 880, 1320, 0.04, 'sine'); // and a little « ting » of satisfaction
  },
  /**
   * « Le Tromblon » (iteration 103): 0 the spray (a deep « pof » of the flared barrel and a rattle of glass marbles),
   * 1 a marble stops and pops (a tiny glassy « tic »).
   */
  marbles(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 1) {
      tone(t, 0.04, 2400 + Math.random() * 900, 1800, 0.035, 'sine');
      return;
    }
    noise(t, 0.16, 900, 0.8, 0.5, 'lowpass', 120);
    tone(t, 0.14, 150, 55, 0.45, 'triangle');
    for (let k = 0; k < 5; k++) tone(t + 0.03 + k * 0.022 + Math.random() * 0.01, 0.035, 2600 + Math.random() * 1400, 2100, 0.05, 'sine'); // the marbles clink as they leave
  },
  /**
   * « Le Lance-bulles » (iteration 112): 0 a bubble is blown (a soft rising « bloup »), 1 a bubble bursts in the air (a
   * tiny wet « pop »), 2 a tank is swallowed (a wobbly, rubbery « blobobob »), 3 a tank pops with its bubble (a big « PLOP »).
   */
  bubble(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      tone(t, 0.12, 260, 720, 0.12, 'sine');
      tone(t + 0.05, 0.09, 520, 1100, 0.05, 'sine');
      noise(t, 0.08, 700, 1, 0.05, 'lowpass', 900);
    } else if (what === 1) {
      tone(t, 0.035, 1500 + Math.random() * 500, 2600, 0.07, 'sine');
      noise(t, 0.03, 4000, 2, 0.06, 'bandpass', 3500);
    } else if (what === 2) {
      for (let k = 0; k < 4; k++) tone(t + k * 0.06, 0.08, 330 - k * 30, 520 - k * 40, 0.1 - k * 0.015, 'sine');
      noise(t, 0.12, 600, 1, 0.06, 'lowpass', 700);
    } else {
      tone(t, 0.06, 900, 2200, 0.14, 'sine');
      noise(t, 0.07, 2800, 1.5, 0.16, 'bandpass', 2200);
      tone(t + 0.04, 0.18, 180, 70, 0.18, 'triangle');
    }
  },
  /** « L’Avion en papier » (iteration 121): 0 a sheet whooshes off the launcher, 1 it crumples on a wall, 2 it lands softly. */
  plane(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.22, 1200, 0.9, 0.11, 'bandpass', 3800);
      tone(t, 0.16, 420, 880, 0.04, 'triangle');
    } else if (what === 1) {
      for (let k = 0; k < 5; k++) noise(t + k * 0.025 + Math.random() * 0.01, 0.03, 2200 + Math.random() * 2400, 1.2, 0.09, 'bandpass', 1500);
      tone(t, 0.05, 260, 140, 0.05, 'triangle');
    } else {
      noise(t, 0.28, 2600, 0.7, 0.06, 'bandpass', 700);
      tone(t + 0.2, 0.06, 300, 220, 0.04, 'sine');
    }
  },
  /** « Le Cadeau » (iteration 113): paper torn open (two rips), then a little music box arpeggio and a sleigh bell. */
  gift() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.07, 2600, 0.8, 0.14, 'bandpass', 4200);
    noise(t + 0.08, 0.11, 2000, 0.8, 0.16, 'bandpass', 5000);
    [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(t + 0.16 + i * 0.07, 0.3, f, f, 0.08, 'triangle'));
    for (let k = 0; k < 3; k++) { noise(t + 0.2 + k * 0.09, 0.06, 7000, 3, 0.07, 'bandpass', 8000); tone(t + 0.2 + k * 0.09, 0.08, 3300 + k * 160, 3300 + k * 160, 0.02, 'sine'); }
  },
  /** « Le Parapluie » (iteration 110): a shell bounces off the canopy, a soft cloth « flop » and a springy « ploc » of the ribs. */
  brolly() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.09, 900, 1.2, 0.09, 'lowpass', 1400);
    tone(t + 0.01, 0.12, 620, 1240, 0.07, 'triangle');
    tone(t + 0.06, 0.1, 1500, 900, 0.04, 'sine');
  },
  /** « L’Aimant de poche » (iteration 104): a shell bends away from the field, a springy metallic « zwing » sliding down, a crackle. */
  repel() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.16, 1500, 420, 0.06, 'sawtooth');
    tone(t + 0.01, 0.2, 2200, 900, 0.045, 'sine');
    noise(t, 0.06, 4200, 2, 0.05, 'bandpass', 3000);
  },
  /** « La Piñata » (iteration 100): 0 a hit (a papery crunch, a rattle of sweets and a little « ding »), 1 it bursts (a pop, a shower of rattles and a happy rising fanfare of four notes). */
  pinata(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 2) {
      // « La Grande Piñata » (iteration 102): it twirls on its rope, a creak of rope and a rising whirr
      noise(t, 0.5, 500, 0.6, 0.05, 'bandpass', 1400);
      tone(t, 0.9, 220, 660, 0.04, 'triangle');
      [784, 988, 1175].forEach((f, i) => tone(t + 0.3 + i * 0.16, 0.12, f, f, 0.03, 'sine'));
      return;
    }
    if (what === 3) {
      // a ring of sweets flies: a shower of little rattles all round, and a cheerful « ta-da »
      for (let i = 0; i < 12; i++) tone(t + i * 0.025, 0.05, 1500 + ((i * 431) % 1100), 1300, 0.022, 'square');
      [659, 880].forEach((f, i) => tone(t + 0.1 + i * 0.1, 0.14, f, f, 0.04, 'triangle'));
      return;
    }
    noise(t, 0.12, 1800, 1.5, 0.08, 'bandpass', 2600); // the papier-mâché crunches
    for (let i = 0; i < (what === 1 ? 9 : 5); i++) tone(t + 0.04 + i * 0.035, 0.05, 1900 + ((i * 377) % 900), 1700, 0.025, 'square'); // sweets rattling out
    if (what === 0) tone(t + 0.08, 0.16, 1320, 1320, 0.035, 'sine');
    else {
      noise(t, 0.2, 700, 1, 0.12, 'lowpass', 900); // the pop
      [523, 659, 784, 1047].forEach((f, i) => tone(t + 0.12 + i * 0.09, i === 3 ? 0.35 : 0.1, f, f, 0.05, 'triangle'));
    }
  },
  /** « Le Hérisson » (iteration 99): 0 it rolls up (a bristly rustle and a « boing » that drops), 1 it unrolls (a little puff and a squeak), 2 it pricks a foe (a sharp « ouch » blip), 3 a thud on a wall, 4 its spines grow back (a quick rising rustle). */
  /** « Le Souffleur » (iteration 114): 0 it fills its bellows (a rising intake of air and a leathery creak), 1 it blows (a long whoosh that swells, wavers and dies away), 2 the gust dies down (a soft sigh), 3 a shell turns round in it (a little rising « fwip »), 4 it is shot (a sad, sagging « pfffut »). */
  /** « Le Vitrier » (iteration 116): 0 a pane is planted (a wooden knock, a clear ring), 1 a pane cracks, 2 a pane shatters (a cascade of tinkles). */
  /** « Le Photographe » (iteration 120): 0 it poses (three clockwork ticks and the rising whine of the flash charging), 1 the flash (a shutter « clic-clac » and a bright pop), 2 shot while posing (the whine drops away). */
  /** « Le Plieur » (iteration 122): 0 it folds (crisp paper creases, one after the other), 1 it launches (a light « fwoosh » and a rising whistle), 2 shot while folding (paper torn apart). */
  fold(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      for (let k = 0; k < 4; k++) noise(t + k * 0.17, 0.05, 2600 + k * 500, 2, 0.05, 'bandpass', 4200);
    } else if (what === 1) {
      noise(t, 0.3, 1200, 1, 0.05, 'bandpass', 3400);
      tone(t + 0.05, 0.35, 700, 1500, 0.018, 'sine');
    } else {
      noise(t, 0.18, 3000, 1.5, 0.08, 'bandpass', 900);
      noise(t + 0.08, 0.14, 4200, 1, 0.05, 'highpass', 2000);
    }
  },
  photo(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      for (let k = 0; k < 3; k++) noise(t + k * 0.3, 0.025, 4200, 3, 0.05, 'bandpass', 3000);
      tone(t + 0.05, 1, 900, 5200, 0.012, 'sine');
    } else if (what === 1) {
      noise(t, 0.03, 3800, 4, 0.08, 'bandpass', 2600);
      tone(t, 0.03, 420, 260, 0.05, 'square');
      noise(t + 0.09, 0.04, 2600, 3, 0.07, 'bandpass', 1800);
      tone(t + 0.09, 0.035, 320, 200, 0.045, 'square');
      noise(t + 0.01, 0.22, 7000, 1, 0.04, 'highpass', 5000);
    } else {
      tone(t, 0.45, 3200, 300, 0.02, 'sine');
      noise(t + 0.05, 0.25, 800, 1, 0.025, 'lowpass', 500);
    }
  },
  /** « Le Perroquet » (iteration 119): 0 it heard a shot (a two-note squawk, « Co-co ! »), 1 it repeats it (a short screech). */
  parrot(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const p = 0.92 + Math.random() * 0.16;
    if (what === 0) {
      for (const [d, f] of [[0, 1350], [0.16, 1050]] as const) {
        tone(t + d, 0.11, f * p, f * p * 1.25, 0.035, 'sawtooth');
        tone(t + d, 0.11, f * p * 1.5, f * p * 1.9, 0.02, 'square');
        noise(t + d, 0.08, 2600, 2, 0.025, 'bandpass', 1800);
      }
    } else {
      tone(t, 0.09, 1700 * p, 1100 * p, 0.03, 'sawtooth');
      noise(t, 0.06, 3200, 2.5, 0.02, 'bandpass', 2000);
    }
  },
  pane(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      tone(t, 0.06, 220, 160, 0.06, 'triangle');
      noise(t, 0.03, 2500, 1.5, 0.03, 'bandpass', 1200);
      const f = 1900 + Math.random() * 250;
      tone(t + 0.05, 0.35, f, f, 0.035, 'sine');
      tone(t + 0.05, 0.28, f * 2.4, f * 2.4, 0.015, 'sine');
    } else if (what === 1) {
      noise(t, 0.12, 4000, 1.2, 0.05, 'bandpass', 2600);
      tone(t, 0.1, 1400, 900, 0.02, 'sine');
    } else {
      noise(t, 0.2, 6000, 1, 0.08, 'highpass');
      for (let i = 0; i < 7; i++) {
        const f = 2200 + Math.random() * 2600, d = i * 0.045 + Math.random() * 0.03;
        tone(t + d, 0.18, f, f * 0.98, 0.03, 'sine');
      }
    }
  },
  gust(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.7, 500, 1.2, 0.035, 'bandpass', 1800);
      tone(t + 0.05, 0.12, 140, 110, 0.02, 'triangle');
      tone(t + 0.4, 0.1, 160, 120, 0.018, 'triangle');
    } else if (what === 1) {
      // a looping noise through a wavering band-pass: the gust itself
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.Q.value = 0.8;
      f.frequency.setValueAtTime(700, t);
      f.frequency.linearRampToValueAtTime(1300, t + 0.3);
      f.frequency.linearRampToValueAtTime(900, t + 1.1);
      f.frequency.linearRampToValueAtTime(1200, t + 1.7);
      f.frequency.linearRampToValueAtTime(500, t + 2.4);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.09, t + 0.15);
      g.gain.linearRampToValueAtTime(0.065, t + 1.2);
      g.gain.linearRampToValueAtTime(0.075, t + 1.8);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.45);
      src.connect(f).connect(g).connect(sfxBus);
      src.start(t, Math.random() * 0.5);
      src.stop(t + 2.5);
      noise(t, 0.25, 3000, 0.7, 0.03, 'highpass');
    } else if (what === 2) {
      noise(t, 0.4, 600, 0.8, 0.02, 'lowpass', 200);
    } else if (what === 3) {
      tone(t, 0.12, 500, 1100, 0.025, 'sine');
      noise(t, 0.12, 2500, 1, 0.015, 'bandpass');
    } else {
      noise(t, 0.5, 900, 1, 0.04, 'bandpass', 180);
      tone(t, 0.4, 300, 120, 0.03, 'square');
    }
  },
  /** « Le Clairon » (iteration 111): 0 it raises its bugle (a short breath and a rising « tu »), 1 the charge (« ta-ta-ta-taaa », a brassy G–C–E–G call), 2 silenced (a sour, sagging « couac »). */
  bugle(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const brass = (at: number, dur: number, f: number, g: number) => {
      tone(at, dur, f * 0.995, f, g, 'sawtooth');
      tone(at, dur, f * 2, f * 2, g * 0.35, 'triangle');
    };
    if (what === 0) {
      noise(t, 0.18, 1400, 0.6, 0.02, 'bandpass', 900);
      brass(t + 0.12, 0.14, 392, 0.025);
    } else if (what === 1) {
      const notes = [392, 523, 659, 784];
      brass(t, 0.11, notes[0], 0.04);
      brass(t + 0.13, 0.11, notes[1], 0.04);
      brass(t + 0.26, 0.11, notes[2], 0.04);
      brass(t + 0.39, 0.5, notes[3], 0.045);
      brass(t + 0.39, 0.5, notes[1], 0.015);
    } else {
      tone(t, 0.35, 470, 300, 0.035, 'square');
      tone(t, 0.35, 488, 290, 0.025, 'sawtooth');
      noise(t, 0.2, 800, 0.8, 0.02, 'lowpass', 300);
    }
  },
  /** « Le Coucou » (iteration 124): 0 the hour hand ticks on (« tic-tac »), 1 the little door creaks open, 2 the bird sings « cou-cou » (as many times as the hour says, three at most), 3 midnight: twelve strokes of a bell, quick, then the cuckoo, 4 a hit sets the clock back (a ratchet running backward), 5 it falls (a broken chime and a last « coucou »). */
  cuckoo(what: number, hour = 12) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const cou = (at: number, g = 0.06) => { tone(at, 0.14, 784, 760, g, 'sine'); tone(at + 0.17, 0.22, 622, 600, g, 'sine'); tone(at, 0.14, 1568, 1520, g * 0.15, 'triangle'); };
    if (what === 0) {
      const late = hour >= 11;
      noise(t, 0.025, 4200, 6, late ? 0.05 : 0.03, 'bandpass', 3000);
      tone(t, 0.03, late ? 2400 : 1800, late ? 2200 : 1600, 0.02, 'square');
    } else if (what === 1) {
      noise(t, 0.18, 700, 4, 0.03, 'bandpass', 900);
      tone(t, 0.16, 300, 420, 0.015, 'sawtooth');
    } else if (what === 2) {
      const n = Math.min(3, Math.max(1, Math.round(hour / 3)));
      for (let i = 0; i < n; i++) cou(t + i * 0.45);
    } else if (what === 3) {
      for (let i = 0; i < 12; i++) { const at = t + i * 0.13; tone(at, 0.5, 523, 523, 0.04, 'triangle'); tone(at, 0.35, 1046 * 1.003, 1046, 0.015, 'sine'); }
      cou(t + 1.7, 0.07); cou(t + 2.15, 0.07);
    } else if (what === 4) {
      for (let i = 0; i < 9; i++) noise(t + i * 0.035, 0.02, 3000 - i * 180, 6, 0.035, 'bandpass', 2500);
      tone(t, 0.32, 900, 300, 0.025, 'triangle');
    } else {
      [1046, 988, 880, 784, 698, 587].forEach((f, i) => tone(t + i * 0.09, 0.4, f, f * 0.98, 0.035, 'triangle'));
      cou(t + 0.7, 0.06);
      noise(t, 0.35, 900, 0.8, 0.06, 'lowpass', 500);
    }
  },
  /** « Le Traîneau » (iteration 115): 0 its bells ring (« ding ding ding »), 1 it sets off (sleigh bells shaken all along its round, hooves), 2 a present tumbles out (a music-box run), 3 the round is over (a last shake), 4 a parcel drops (a soft paper thump), 5 its sack bursts (a cascade of bells). */
  sleigh(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const shake = (at: number, g = 0.03) => { noise(at, 0.09, 5200, 3, g, 'bandpass', 6400); tone(at, 0.08, 2637, 2637, g * 0.5, 'triangle'); };
    if (what === 0) {
      [1568, 1568, 2093].forEach((f, i) => { tone(t + i * 0.22, 0.3, f, f, 0.05, 'triangle'); tone(t + i * 0.22, 0.2, f * 2.01, f * 2.01, 0.015, 'sine'); shake(t + i * 0.22 + 0.02, 0.02); });
    } else if (what === 1) {
      for (let i = 0; i < 14; i++) shake(t + i * 0.2 + (i % 2) * 0.03, 0.028);
      for (let i = 0; i < 10; i++) noise(t + i * 0.27, 0.05, 420, 2, 0.05, 'bandpass', 300); // hooves on the boards
    } else if (what === 2) {
      [1047, 1319, 1568, 2093].forEach((f, i) => tone(t + i * 0.08, 0.22, f, f, 0.035, 'triangle'));
      shake(t + 0.34, 0.03);
    } else if (what === 3) {
      shake(t, 0.025); shake(t + 0.12, 0.015);
    } else if (what === 4) {
      noise(t, 0.08, 800, 1, 0.035, 'lowpass', 400);
      tone(t, 0.06, 260, 160, 0.03, 'sine');
    } else {
      for (let i = 0; i < 8; i++) { const f = 2093 * Math.pow(0.89, i); tone(t + i * 0.07, 0.25, f, f, 0.035, 'triangle'); shake(t + i * 0.07, 0.025); }
      noise(t, 0.4, 900, 0.8, 0.06, 'lowpass', 500);
    }
  },
  /** « Le Farceur » (iteration 108): 0 it leaves a surprise box (a little jingle of bells), 1 a box springs (a « boing » of a spring and a cheeky toot), 2 one fizzles out (a sad « pfff »). */
  jester(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      for (let i = 0; i < 3; i++) tone(t + i * 0.07, 0.12, 1760 + i * 220, 1760 + i * 220, 0.025, 'triangle');
    } else if (what === 1) {
      tone(t, 0.32, 180, 620, 0.08, 'sine');
      tone(t + 0.05, 0.25, 360, 1240, 0.03, 'square');
      tone(t + 0.22, 0.12, 880, 880, 0.05, 'triangle');
      tone(t + 0.34, 0.18, 660, 660, 0.05, 'triangle');
    } else {
      noise(t, 0.45, 1200, 0.8, 0.04, 'lowpass', 500);
      tone(t, 0.4, 300, 120, 0.03, 'sine');
    }
  },
  /** « Le Bonhomme » (iteration 105): 0 it bursts out (a soft « flomp » of snow and a cheeky rising « coucou » of two notes), 1 it packs its snow (a crunchy shuffle), 2 hidden again (a last pat). */
  snowguy(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.35, 700, 1.2, 0.09, 'lowpass', 1400);
      tone(t, 0.2, 140, 70, 0.06, 'sine');
      tone(t + 0.12, 0.14, 660, 660, 0.05, 'triangle');
      tone(t + 0.28, 0.2, 523, 523, 0.05, 'triangle');
    } else if (what === 1) {
      for (let i = 0; i < 4; i++) noise(t + i * 0.22, 0.12, 2600, 1.5, 0.035, 'bandpass', 3400);
    } else {
      noise(t, 0.1, 900, 1, 0.05, 'lowpass', 1200);
      tone(t + 0.02, 0.08, 220, 160, 0.04, 'sine');
    }
  },
  /** « Le Grand Bonhomme » (iteration 107): 0 a ball tumbles off (a heavy « flomp » and a falling « oh-oh »), 1 it melts (a long soft hiss and a sad three-note fall), 2 it raises its arms (a creak of twigs and a jolly « hop »), 3 a fan of snowballs flies (soft whooshes), 4 a fallen ball bursts (a crunch of snow). */
  gsnow(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.45, 600, 1, 0.12, 'lowpass', 1000);
      tone(t, 0.35, 120, 55, 0.09, 'sine');
      tone(t + 0.15, 0.16, 587, 587, 0.045, 'triangle');
      tone(t + 0.33, 0.24, 440, 440, 0.045, 'triangle');
    } else if (what === 1) {
      noise(t, 1.2, 1800, 0.6, 0.06, 'lowpass', 2400);
      [523, 440, 349].forEach((f, i) => tone(t + 0.2 + i * 0.22, i === 2 ? 0.5 : 0.18, f, f * (i === 2 ? 0.94 : 1), 0.045, 'triangle'));
    } else if (what === 2) {
      noise(t, 0.12, 2400, 2, 0.04, 'bandpass', 3000);
      tone(t + 0.08, 0.1, 392, 523, 0.045, 'triangle');
      tone(t + 0.22, 0.12, 659, 659, 0.04, 'triangle');
    } else if (what === 3) {
      for (let i = 0; i < 3; i++) noise(t + i * 0.05, 0.18, 1400 + i * 300, 1.2, 0.05, 'bandpass', 2000);
    } else {
      noise(t, 0.22, 2600, 1.4, 0.07, 'bandpass', 3400);
      tone(t, 0.1, 200, 120, 0.04, 'sine');
    }
  },
  hog(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.25, 3200, 2, 0.07, 'bandpass', 4200);
      tone(t + 0.04, 0.3, 520, 160, 0.06, 'triangle');
    } else if (what === 1) {
      noise(t, 0.15, 900, 1, 0.04, 'lowpass', 1200);
      tone(t + 0.05, 0.12, 700, 1100, 0.04, 'sine');
    } else if (what === 2) {
      tone(t, 0.1, 1400, 600, 0.06, 'square');
      tone(t + 0.08, 0.18, 990, 990, 0.035, 'sine');
    } else if (what === 3) {
      tone(t, 0.12, 180, 90, 0.07, 'sine');
      noise(t, 0.06, 600, 1, 0.04, 'lowpass', 800);
    } else {
      noise(t, 0.3, 2400, 2, 0.05, 'bandpass', 5000);
      [880, 1175, 1568].forEach((f, i) => tone(t + i * 0.07, 0.08, f, f, 0.03, 'sine'));
    }
  },
  /**
   * « La Tortue » (iteration 130): 0 into its shell (a hollow wooden « toc » and a little slide), 1 its head out (a soft
   * rising « pop »), 2 thrown on its back (a thump and a wobbling fall), 3 back on its feet (two quick notes up), 4 a shell
   * glances off the dome (a higher knock on wood).
   */
  /** « La Grande Tortue » (iteration 131): 0 she stops to lay (a slow wooden creak and her bell), 1 the eggs drop (soft « plop »s), 2 a shell in her back (a bell clang and a low grunt), 3 she falls (her bell tumbles, a lullaby run down), 4 an egg hatches (a crackle and a peep). */
  gturtle(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const bell = (at: number, f: number, g = 0.04) => { tone(at, 0.6, f, f, g, 'sine'); tone(at, 0.35, f * 2.76, f * 2.7, g * 0.3, 'sine'); };
    if (what === 0) {
      tone(t, 0.35, 140, 110, 0.05, 'sawtooth');
      noise(t, 0.3, 500, 3, 0.03, 'bandpass', 600);
      bell(t + 0.1, 1320, 0.03);
    } else if (what === 1) {
      for (let i = 0; i < 2; i++) { tone(t + i * 0.14, 0.09, 300, 160, 0.06, 'sine'); noise(t + i * 0.14, 0.05, 900, 2, 0.03, 'lowpass', 600); }
    } else if (what === 2) {
      bell(t, 1180, 0.05);
      tone(t + 0.05, 0.22, 180, 120, 0.07, 'triangle');
    } else if (what === 3) {
      [1320, 1180, 990, 880, 784, 660].forEach((f, i) => bell(t + i * 0.12, f, 0.03));
      noise(t, 0.4, 800, 0.8, 0.06, 'lowpass', 500);
    } else {
      noise(t, 0.08, 3200, 5, 0.03, 'bandpass', 2600);
      tone(t + 0.08, 0.08, 1800, 2400, 0.025, 'sine');
    }
  },
  turtle(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.05, 1100, 6, 0.06, 'bandpass');
      tone(t, 0.09, 330, 250, 0.07, 'triangle');
      tone(t + 0.05, 0.14, 220, 140, 0.05, 'triangle');
    } else if (what === 1) {
      tone(t, 0.1, 480, 920, 0.04, 'sine');
    } else if (what === 2) {
      noise(t, 0.12, 500, 1, 0.08, 'lowpass', 700);
      tone(t, 0.16, 160, 70, 0.09, 'sine');
      for (let i = 0; i < 3; i++) tone(t + 0.15 + i * 0.09, 0.08, 420 - i * 60, 380 - i * 60, 0.035, 'triangle');
    } else if (what === 3) {
      tone(t, 0.07, 520, 520, 0.04, 'triangle');
      tone(t + 0.08, 0.1, 780, 780, 0.04, 'triangle');
    } else {
      noise(t, 0.04, 1800, 7, 0.06, 'bandpass');
      tone(t, 0.07, 620, 430, 0.06, 'triangle');
    }
  },
  /** « La Patineuse » (iteration 97): 0 a pirouette (a rising whirl of blades on wood, a little music-box twinkle), 1 the star flies (six soft « pops » round a chime). */
  skate(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.9, 1800, 2, 0.06, 'bandpass', 5200);
      tone(t, 0.9, 330, 990, 0.03, 'triangle');
      [1047, 1319, 1568, 2093].forEach((f, i) => tone(t + 0.15 + i * 0.17, 0.16, f, f, 0.035, 'sine'));
    } else {
      for (let i = 0; i < 6; i++) tone(t + i * 0.025, 0.08, 620 + i * 60, 240, 0.05, 'square');
      tone(t, 0.5, 1568, 1568, 0.04, 'sine');
      tone(t + 0.06, 0.45, 2349, 2349, 0.025, 'sine');
    }
  },
  /** « Le Scarabée » (iteration 94): 0 it digs in (a scratchy sandy hiss), 2 the sand bulges (a rising rustle), 3 it pops out (a dry « pop »). */
  scarab(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.5, 2400, 1.2, 0.09, 'bandpass', 700);
      tone(t, 0.4, 260, 120, 0.035, 'triangle');
    } else if (what === 2) {
      noise(t, 0.6, 500, 1.5, 0.07, 'bandpass', 2200);
    } else if (what === 3) {
      noise(t, 0.25, 1800, 1, 0.12, 'bandpass', 500);
      tone(t, 0.09, 520, 260, 0.07, 'square');
      tone(t + 0.04, 0.12, 900, 1400, 0.03, 'sine');
    }
  },
  /** « Le Kangourou » (iteration 90): it bounds up to throw, a springy « boing ». */
  roo() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.16, 180, 560, 0.06, 'sine');
    tone(t + 0.1, 0.18, 560, 260, 0.045, 'triangle');
  },
  /** « Le Lanceur » (iteration 88): 0 the cord is pulled (a rising ratchet, « zzziiip »), 1 the top flies (a spring and a whir). */
  launch(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      for (let k = 0; k < 7; k++) noise(t + k * 0.075, 0.025, 1800 + k * 260, 6, 0.05, 'bandpass'); // the ratchet clicks
      tone(t, 0.55, 260, 900, 0.035, 'sawtooth');
      return;
    }
    tone(t, 0.08, 520, 1400, 0.07, 'triangle'); // the spring lets go
    noise(t, 0.05, 2400, 3, 0.06, 'bandpass');
    tone(t + 0.05, 0.5, 1400, 2100, 0.03, 'sine'); // and the top whirs away
  },
  /** « Le Jardinier » (iteration 86): 0 the shears open (a steely little scrape), 1 they snap shut twice, « clic clac ! », with a burst of leaves. */
  shear(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.18, 4200, 6, 0.05, 'bandpass', 6200);
      tone(t, 0.05, 2400, 3100, 0.025, 'triangle');
      return;
    }
    if (what !== 1) return;
    for (const [at, f] of [[0, 3600], [0.13, 2900]] as const) {
      noise(t + at, 0.03, f, 8, 0.16, 'bandpass');
      tone(t + at, 0.04, f * 0.55, f * 0.4, 0.05, 'square');
    }
    noise(t + 0.16, 0.3, 3000, 1, 0.1, 'bandpass', 2000);
  },
  /** A sapling of the Jardinier sprouts: a tiny « pop » of earth and a rustle. */
  sprout() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.08, 380, 760, 0.04, 'sine');
    noise(t + 0.03, 0.25, 2200, 1, 0.03, 'bandpass', 3000);
  },
  /** A trimmed hedge has grown back: a soft rustle. */
  hedgeGrow() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.35, 2600, 1, 0.035, 'bandpass', 1800);
  },
  /** A fallen domino stands up again: a soft creak and a little knock. */
  dominoUp() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.14, 300, 520, 0.035, 'triangle');
    noise(t + 0.12, 0.025, 2000, 3, 0.05, 'bandpass');
  },
  /** « Le phare » (iteration 73): a shell on the tower, « Clong ! », a deep bell of iron and the clatter of the lantern turning round. */
  beacon() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (const [f, g] of [[196, 0.12], [311, 0.07], [523, 0.045], [887, 0.025]] as const) tone(t, 1.1, f, f * 0.995, g, 'sine');
    noise(t, 0.04, 2400, 2, 0.14, 'bandpass', 1600);
    for (let i = 0; i < 4; i++) noise(t + 0.12 + i * 0.07, 0.03, 3200, 4, 0.05, 'bandpass');
  },
  /** The beam sweeps over your tank: a bright little « ting » (they can see you now). */
  beamSpot() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.35, 1760, 1760, 0.035, 'sine');
    tone(t + 0.06, 0.3, 2637, 2637, 0.02, 'sine');
  },
  /** « Les réverbères » (iteration 62): a shell breaks a lamp's globe, a sharp tinkle of glass and the hiss of the light going out. */
  lampBreak() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.05, 6500, 2, 0.22, 'highpass');
    for (let i = 0; i < 5; i++) { const f = 2600 + Math.random() * 2200; tone(t + 0.02 + i * 0.035 + Math.random() * 0.02, 0.09, f, f * 0.96, 0.045, 'sine'); }
    tone(t + 0.05, 0.35, 420, 90, 0.05, 'sawtooth');
  },
  /** A dark lamp is about to light again: the electric buzz of a flickering filament. */
  lampBuzz() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 5; i++) tone(t + i * 0.22 + Math.random() * 0.05, 0.07 + Math.random() * 0.05, 118, 122, 0.05, 'sawtooth');
  },
  /** It lights up again: a soft « tic » and a warm hum that fades. */
  lampOn() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.02, 3000, 2, 0.12, 'bandpass', 2000);
    tone(t, 0.4, 240, 240, 0.04, 'triangle');
  },
  /** « L’Illusionniste » (iteration 58) raises its wand: a rising sparkle of little bells. */
  abra() {
    if (!ctx) return;
    const t = ctx.currentTime;
    [1046, 1318, 1568, 2093, 2637].forEach((f, i) => tone(t + i * 0.08, 0.2, f, f, 0.05, 'sine'));
    noise(t, 0.5, 6000, 1, 0.04, 'highpass');
  },
  /** The trick: a soft « pff » of smoke and a glissando of bells down then up (three tanks where there was one). */
  conjure() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.35, 1800, 0.7, 0.2, 'lowpass', 300);
    tone(t, 0.3, 1900, 620, 0.06, 'triangle');
    [784, 988, 1175].forEach((f, i) => { tone(t + 0.12 + i * 0.06, 0.4, f, f, 0.05, 'sine'); tone(t + 0.12 + i * 0.06, 0.3, f * 2, f * 2, 0.02, 'sine'); });
  },
  /** « Le Grand Illusionniste » (iteration 60) falls: the doves fly off to a « ta-daa ! » of brass and a flutter of wings. */
  tada() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.12, 523, 523, 0.09, 'square');
    tone(t + 0.13, 0.55, 784, 784, 0.09, 'square');
    tone(t + 0.13, 0.55, 1046, 1046, 0.05, 'triangle');
    for (let i = 0; i < 7; i++) noise(t + 0.2 + i * 0.07 + Math.random() * 0.03, 0.05, 2400, 1.4, 0.07, 'bandpass', 1500);
  },
  /** « Pouf ! » A mirage dispelled (a puff and a little falling chime), or a shell of stars bursting (just a fizz). */
  poof(decoy: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, decoy ? 0.3 : 0.12, decoy ? 1400 : 3200, 0.8, decoy ? 0.22 : 0.1, 'lowpass', decoy ? 250 : 900);
    if (decoy) { tone(t + 0.05, 0.25, 1568, 784, 0.06, 'sine'); tone(t + 0.1, 0.3, 2093, 1046, 0.03, 'sine'); }
    else tone(t, 0.1, 2600, 3400, 0.03, 'sine');
  },
  /**
   * « Les sables mouvants » (iteration 59): 0 a mine is swallowed (a soft « bloup »), 1 a tank is half sunk (a worried
   * « glub glub » of bubbles), 2 a tank is swallowed (a long sucking slurp, then a deep « gloup »).
   */
  gulp(what: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) { tone(t, 0.14, 160, 420, 0.16, 'sine'); noise(t, 0.18, 900, 1.2, 0.08, 'lowpass', 300); return; }
    if (what === 1) { for (let i = 0; i < 3; i++) tone(t + i * 0.12, 0.09, 220 + i * 40, 520 + i * 60, 0.12, 'sine'); return; }
    noise(t, 0.55, 700, 1.5, 0.2, 'lowpass', 160);
    tone(t, 0.5, 520, 110, 0.14, 'triangle');
    tone(t + 0.5, 0.22, 140, 70, 0.22, 'sine');
  },
  /** The mirrors turn on their pivots: a wooden creak and a glassy shimmer. */
  mirrorTurn() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.25, 180, 320, 0.08, 'sawtooth');
    for (let i = 0; i < 4; i++) tone(t + 0.12 + i * 0.05, 0.18, 1800 + i * 260, 1800 + i * 260, 0.03, 'sine');
  },
  /** The gates slide: a low wooden rumble (rising) or a soft thud (sinking). */
  gate(up: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (up) { tone(t, 0.2, 140, 260, 0.14, 'sawtooth'); noise(t + 0.18, 0.08, 1800, 1.2, 0.16, 'bandpass', 1200); }
    else { tone(t, 0.18, 240, 110, 0.12, 'sawtooth'); noise(t + 0.12, 0.15, 600, 0.6, 0.12, 'lowpass', 150); }
  },
  /** « Les ponts-levis » (iteration 48): the chains rattle link by link, then the deck lands with a wooden boom (lowering) or locks up (raising). */
  drawbridge(up: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 7; i++) noise(t + i * 0.055 + Math.random() * 0.015, 0.03, 4200 - i * 120, 2.5, 0.09, 'bandpass', 3400);
    if (up) { tone(t, 0.35, 120, 200, 0.1, 'sawtooth'); tone(t + 0.4, 0.06, 700, 700, 0.12, 'square'); }
    else { tone(t + 0.32, 0.22, 150, 60, 0.2, 'sine'); noise(t + 0.32, 0.25, 500, 0.6, 0.22, 'lowpass', 120); }
  },
  block() {
    if (!ctx) return;
    noise(ctx.currentTime, 0.4, 900, 0.6, 0.6, 'lowpass', 200);
  },
  /** « Les bonshommes de neige » (iteration 53): a soft « pouf » of snow, and a little « boing » as the head flies off. */
  snowHit() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.22, 2600, 0.4, 0.5, 'lowpass', 500);
    tone(t + 0.03, 0.2, 520, 880, 0.08, 'triangle');
  },
  /** …and a deeper, longer « flomp » as the whole snowman comes down. */
  snowFall() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.5, 1600, 0.6, 0.6, 'lowpass', 160);
    tone(t + 0.02, 0.3, 300, 140, 0.07, 'sine');
  },
  jingle(kind: 'start' | 'clear' | 'fail' | 'over') {
    if (!ctx) return;
    const t = ctx.currentTime + 0.05;
    const seqs = {
      start: [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.42]],
      clear: [[784, 0], [988, 0.1], [1175, 0.2], [1568, 0.34], [1175, 0.5], [1568, 0.62]],
      fail: [[392, 0], [349, 0.18], [311, 0.36], [262, 0.6]],
      over: [[330, 0], [294, 0.25], [262, 0.5], [196, 0.8]],
    } as const;
    for (const [f, dt] of seqs[kind]) {
      tone(t + dt, 0.28, f, f, 0.18, 'triangle');
      tone(t + dt, 0.22, f * 2, f * 2, 0.05, 'square');
    }
  },
  crate() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.25, 900, 300, 0.06, 'sine');
    noise(t + 0.4, 0.18, 700, 0.8, 0.35, 'lowpass', 150);
  },
  /** « Gel » (iteration 29): a glassy glissando down, then frost crackling. */
  freeze() {
    if (!ctx) return;
    const t = ctx.currentTime;
    [1760, 1318, 1046, 784].forEach((f, i) => tone(t + i * 0.06, 0.5, f, f * 1.01, 0.09, 'sine'));
    tone(t, 0.6, 2600, 900, 0.05, 'triangle');
    for (let i = 0; i < 6; i++) noise(t + 0.1 + i * 0.05, 0.06, 5000 + Math.random() * 3000, 4, 0.12, 'bandpass');
  },
  /** An ice cube cracks open. */
  thaw() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.09, 4200, 3, 0.18, 'bandpass', 1800);
    tone(t, 0.12, 1500, 700, 0.05, 'triangle');
  },
  /** « Gros calibre »: a deep thump. */
  heavyShot() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.2, 1400, 0.7, 0.5, 'lowpass', 150);
    tone(t, 0.22, 110, 38, 0.6, 'triangle');
  },
  /** « Le ralenti » (iteration 32): a tape rewinding, then the click of « play ». */
  rewind() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 5; i++) tone(t + i * 0.05, 0.07, 1500 - i * 160, 1900 - i * 160, 0.035, 'square');
    noise(t, 0.3, 3000, 0.9, 0.12, 'bandpass', 900);
    noise(t + 0.32, 0.03, 4000, 2, 0.25, 'highpass');
    tone(t + 0.32, 0.06, 240, 180, 0.12, 'triangle');
  },
  bonus() {
    if (!ctx) return;
    const t = ctx.currentTime;
    [659, 880, 1109, 1319].forEach((f, i) => tone(t + i * 0.055, 0.16, f, f, 0.12, 'triangle'));
    tone(t + 0.22, 0.25, 2637, 2637, 0.03, 'sine');
  },
  /** « La chasse aux caisses » (iteration 37): a coin in the piggy bank (a fanfare for the golden crate), or one falling out. */
  hunt(points: number, mine: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (points < 0) { [988, 740, 523].forEach((f, i) => tone(t + i * 0.07, 0.14, f, f * 0.97, 0.08, 'triangle')); return; }
    const v = mine ? 0.13 : 0.06;
    tone(t, 0.08, 1976, 1976, v, 'square');
    tone(t + 0.07, 0.3, 2637, 2637, v, 'square');
    if (points > 1) [1047, 1319, 1568, 2093].forEach((f, i) => tone(t + 0.16 + i * 0.08, 0.3, f, f, 0.1, 'triangle'));
  },
  /** « Le bilan » (iteration 45): a pencil tick on the sheet, a little higher on every line. */
  tally(i: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const f = 520 * Math.pow(2, Math.min(i, 12) / 12);
    tone(t, 0.07, f, f * 0.98, 0.1, 'triangle');
    noise(t, 0.03, 3200, 2, 0.08, 'bandpass');
  },
  /** The red stamp comes down on the paper. */
  stamp() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.16, 900, 0.7, 0.5, 'lowpass', 160);
    tone(t, 0.14, 130, 55, 0.4, 'triangle');
    noise(t + 0.02, 0.08, 2600, 1, 0.12, 'bandpass');
  },
  /** A star of the sheet: a bright chime when won (higher for each star), a dull knock when missed. */
  star(i: number, on: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (!on) { tone(t, 0.12, 196, 160, 0.08, 'triangle'); return; }
    const f = [1047, 1319, 1568][i] ?? 1568;
    tone(t, 0.4, f, f, 0.12, 'triangle');
    tone(t, 0.3, f * 2, f * 2, 0.04, 'sine');
    tone(t + 0.06, 0.35, f * 1.5, f * 1.5, 0.05, 'sine');
  },
  /** « Nouveau au bestiaire ! » (iteration 38): a little wooden xylophone run, then a bell. */
  newcomer() {
    if (!ctx) return;
    const t = ctx.currentTime;
    [784, 988, 1175, 1568].forEach((f, i) => { tone(t + i * 0.07, 0.12, f, f, 0.09, 'triangle'); tone(t + i * 0.07, 0.04, f * 3, f * 3, 0.03, 'sine'); });
    tone(t + 0.3, 0.6, 2093, 2093, 0.05, 'sine');
  },
  /** The golden crate drops: a little bell rings three times. */
  gold() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 3; i++) { tone(t + i * 0.16, 0.5, 1568, 1568, 0.09, 'sine'); tone(t + i * 0.16, 0.4, 3136, 3136, 0.03, 'sine'); }
  },
  shieldBreak() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.35, 5000, 1.5, 0.35, 'highpass');
    tone(t, 0.3, 1400, 350, 0.12, 'square');
  },
  /** A steel tank's armour flies off: a bright, inharmonic ring with a rattle of plates. */
  clang() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (const [f, g] of [[523, 0.14], [1187, 0.09], [1913, 0.06], [2731, 0.04]] as const) tone(t, 0.7, f, f * 0.985, g, 'sine');
    tone(t, 0.12, 900, 200, 0.12, 'square');
    noise(t, 0.18, 6000, 1.2, 0.3, 'bandpass', 2500);
    [0.09, 0.17, 0.27].forEach((d) => noise(t + d, 0.06, 3500 + d * 4000, 3, 0.16, 'bandpass'));
  },
  /** A shell bounces off the Rempart's shield: a short bright gong, lighter than the steel tank's clang. */
  deflect() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (const [f, g] of [[784, 0.12], [1568, 0.06], [2350, 0.035]] as const) tone(t, 0.45, f, f * 1.01, g, 'sine');
    tone(t, 0.08, 1200, 2400, 0.06, 'triangle');
    noise(t, 0.08, 7000, 1.5, 0.18, 'highpass');
  },
  /** The Aimant catches a shell (iteration 27): a metallic snap, a little higher with each shell it holds. */
  magnetCatch(held = 1) {
    if (!ctx) return;
    const t = ctx.currentTime, f = 520 + held * 70;
    tone(t, 0.12, f * 1.6, f, 0.09, 'square');
    tone(t, 0.25, f * 2, f * 2.02, 0.04, 'sine');
    noise(t, 0.05, 5000, 1.2, 0.12, 'highpass');
  },
  /** And throws them all back: a rising electric whoosh. */
  magnetUnload(n = 1) {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.35, 180, 900, 0.1, 'sawtooth');
    tone(t + 0.05, 0.3, 360, 1500, 0.05, 'square');
    noise(t, 0.3, 2400, 0.8, 0.12 + Math.min(6, n) * 0.02, 'bandpass');
  },
  /** « Le Ferrailleur » (iteration 68): its electromagnet hums on and lifts a mine, a low buzz then a heavy « clang ». */
  craneLift() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.22, 95, 110, 0.07, 'sawtooth');
    tone(t, 0.22, 190, 220, 0.03, 'square');
    for (const [f, g] of [[330, 0.1], [742, 0.06], [1210, 0.035]] as const) tone(t + 0.16, 0.5, f, f * 0.99, g, 'sine');
    noise(t + 0.16, 0.06, 4000, 2, 0.14, 'bandpass');
  },
  /** It sets the mine down: the magnet lets go with a falling whine and a dull « tonk » on the floor. */
  craneDrop() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.25, 220, 70, 0.06, 'sawtooth');
    tone(t + 0.18, 0.12, 160, 90, 0.12, 'triangle');
    noise(t + 0.18, 0.05, 900, 1.5, 0.12, 'lowpass');
  },
  /** The boss takes a hit: a heavy metal clang. */
  bossHit() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.35, 320, 290, 0.22, 'square');
    tone(t, 0.5, 480, 470, 0.12, 'triangle');
    noise(t, 0.2, 4000, 2, 0.3, 'bandpass', 1500);
  },
  /**
   * « Le Tortillard » (iteration 49): a two-tone steam whistle (« tchou-tchou »), a hiss of steam behind it, and a
   * couple of chugs from the cylinders.
   */
  whistle() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (const [d, len] of [[0, 0.32], [0.4, 0.5]]) {
      tone(t + d, len, 740, 735, 0.09, 'triangle');
      tone(t + d, len, 932, 925, 0.07, 'triangle');
      tone(t + d, len, 1110, 1100, 0.035, 'sine');
      noise(t + d, len, 3400, 2.5, 0.08, 'bandpass');
    }
    noise(t + 0.95, 0.5, 5000, 0.8, 0.12, 'highpass');
    for (let i = 0; i < 3; i++) noise(t + 1.0 + i * 0.22, 0.09, 700, 1.2, 0.22, 'lowpass', 120);
  },
  /**
   * « Le siège » (iteration 76): a shell thuds into the fort's wooden palisade, a creak of beams behind it; the lower its
   * hit points (left: 0 to 1), the deeper and longer the creak.
   */
  fortHit(left: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const k = Math.max(0, Math.min(1, left));
    noise(t, 0.16, 520, 1.1, 0.42, 'lowpass', 90);
    tone(t, 0.14, 190, 70, 0.22, 'triangle');
    tone(t + 0.05, 0.35 + (1 - k) * 0.35, 260 - (1 - k) * 90, 180 - (1 - k) * 70, 0.05 + (1 - k) * 0.05, 'sawtooth');
    if (k <= 0.25) noise(t + 0.12, 0.3, 300, 0.8, 0.2, 'lowpass', 60); // the beams groan: it is about to fall
  },
  /** « Les renforts » (iteration 78): a plank picked up, a wooden « clack » that climbs with the pile (k: 1 to 3). */
  plank(k = 1) {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.05, 2400, 3, 0.16, 'bandpass');
    tone(t, 0.09, 420 + k * 120, 300 + k * 90, 0.14, 'triangle');
  },
  /** A turret rises: three hammer blows, then a bright little fanfare. */
  raise() {
    if (!ctx) return;
    const t = ctx.currentTime;
    [0, 0.13, 0.26].forEach((d) => { noise(t + d, 0.06, 1800, 2.5, 0.22, 'bandpass'); tone(t + d, 0.08, 300, 160, 0.16, 'triangle'); });
    [[0.42, 523], [0.54, 659], [0.66, 784]].forEach(([d, f]) => tone(t + d, 0.2, f, f, 0.08, 'square'));
  },
  /** The planks mend the fort: a saw, then a knock. */
  mend() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 3; i++) noise(t + i * 0.11, 0.09, 3000 - i * 400, 4, 0.12, 'bandpass');
    tone(t + 0.36, 0.12, 260, 140, 0.18, 'triangle');
  },
  /** « Le siège »: the drums of a new wave, three beats and a call of the bugle (deeper for a boss's wave). */
  siegeDrums(boss = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    [0, 0.22, 0.44].forEach((d, i) => { tone(t + d, 0.22, boss ? 80 : 110, 50, 0.3 - i * 0.04, 'sine'); noise(t + d, 0.1, 900, 1, 0.18, 'lowpass', 120); });
    const base = boss ? 196 : 262;
    [[0.7, 1], [0.92, 1.25], [1.14, 1.5]].forEach(([d, r]) => tone(t + d, 0.26, base * r, base * r * 0.995, 0.08, 'square'));
  },
  /** Rising whine while the boss charges its ring of shells. */
  bossCharge() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.9, 180, 900, 0.1, 'sawtooth');
    tone(t, 0.9, 182, 905, 0.06, 'square');
  },
  volley() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.4, 3000, 0.6, 0.7, 'lowpass', 200);
    tone(t, 0.3, 150, 50, 0.6, 'triangle');
  },
  /** Half health: the boss growls and speeds up. */
  rage() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 1.1, 70, 45, 0.5, 'sawtooth');
    tone(t + 0.05, 1.0, 105, 60, 0.3, 'square');
    noise(t, 1.0, 500, 0.7, 0.5, 'lowpass', 80);
  },
  /** The Foreur digs in: a grinding drill and a crunch of earth. */
  dig() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.7, 140, 90, 0.12, 'sawtooth');
    tone(t, 0.7, 147, 95, 0.08, 'square');
    noise(t, 0.8, 900, 0.8, 0.5, 'lowpass', 150);
  },
  /** The ground shakes where it will come out: a deep rumble that swells. */
  quake(secs: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 5; i++) noise(t + (i * secs) / 5, secs / 4, 260 + i * 40, 1, 0.15 + i * 0.09, 'lowpass');
    tone(t, secs, 45, 65, 0.25, 'triangle');
  },
  /** It bursts out: a heavy thump and a shower of earth. */
  erupt() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.5, 120, 35, 0.7, 'sine');
    noise(t, 0.9, 1400, 0.6, 0.9, 'lowpass', 90);
    [0.15, 0.3, 0.45, 0.6].forEach((d) => noise(t + d, 0.08, 1200 + d * 1500, 2, 0.12, 'bandpass'));
  },
  /** Night: an enemy has spotted you (a little « hein ?! »). */
  alert() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.09, 520, 560, 0.12, 'square');
    tone(t + 0.09, 0.16, 780, 1050, 0.12, 'square');
  },
  click() {
    if (!ctx) return;
    tone(ctx.currentTime, 0.04, 1200, 1000, 0.08, 'triangle');
  },
  /** « Le réticule » (iteration 44): the trigger clicks on an empty barrel (all the shells are out). */
  dry() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.025, 5200, 4, 0.12, 'bandpass');
    tone(t + 0.012, 0.03, 2300, 1700, 0.05, 'square');
  },
  /** A shell is back in the barrel: a tiny tick (only when the barrel was empty). */
  reload() {
    if (!ctx) return;
    tone(ctx.currentTime, 0.05, 900, 1350, 0.05, 'triangle');
  },
  /** « Le nouvel accueil » (iteration 43): a soft knock of wood when the pointer lands on a plank. */
  toc() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.05, 420, 300, 0.05, 'triangle');
    noise(t, 0.03, 1800, 3, 0.03, 'bandpass');
  },
  // « Les finitions » (iteration 46): the sounds of the menus, all made of paper and wood like the menus themselves
  /** A sheet of paper slides out (a panel opens: the manual, the options, the journal, the menu). */
  paperIn() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.16, 2400, 0.9, 0.06, 'bandpass', 5200);
    tone(t + 0.03, 0.06, 520, 640, 0.03, 'triangle');
  },
  /** The sheet goes back in the box (a panel closes). */
  paperOut() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.13, 4800, 0.9, 0.05, 'bandpass', 1900);
    tone(t + 0.07, 0.05, 380, 300, 0.035, 'triangle');
  },
  /** A page of the manual turns. */
  page() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.09, 3000, 1.4, 0.05, 'bandpass', 6400);
    noise(t + 0.07, 0.05, 1500, 2, 0.03, 'bandpass');
  },
  /** A switch of the options flips (higher when on). */
  toggle(on: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.035, on ? 900 : 620, on ? 1300 : 480, 0.06, 'square');
    noise(t, 0.02, 4000, 3, 0.04, 'bandpass');
  },
  /** A button is pressed: a little « clac » of wood. */
  clac() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.04, 700, 420, 0.07, 'triangle');
    noise(t, 0.025, 2600, 4, 0.05, 'bandpass');
  },
  /** The wheel of the bubbles opens: a soft pop of cardboard. */
  wheelOpen() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.08, 300, 620, 0.06, 'sine');
    noise(t, 0.05, 2000, 2, 0.03, 'bandpass');
  },
  /** The pointer moves to another line of the wheel (one note of a little scale per line). */
  wheelTick(n: number) {
    if (!ctx) return;
    const notes = [784, 880, 988, 1047, 1175, 1319];
    tone(ctx.currentTime, 0.04, notes[n % notes.length], notes[n % notes.length], 0.045, 'triangle');
  },
  /** The wheel closes without a word. */
  wheelClose() {
    if (!ctx) return;
    tone(ctx.currentTime, 0.07, 560, 300, 0.04, 'sine');
  },
  /** Storm: a strike is announced (a static crackle that builds up). */
  zap() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 6; i++) noise(t + i * 0.2, 0.06, 5000 + i * 600, 4, 0.05 + i * 0.03, 'bandpass');
    tone(t, 1.3, 90, 260, 0.05, 'sawtooth');
  },
  /** The ice (iteration 70): a skate blade scraping sideways, a short hiss that rises with the drift. */
  skid(side: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.16, 3200 + side * 2200, 6, 0.035 + side * 0.04, 'bandpass', 5200 + side * 2400);
  },
  /** « Les paratonnerres » (iteration 70): the current runs down the rod into the floor, an electric hum that fades and a crackle. */
  rodHum() {
    if (!ctx) return;
    const t = ctx.currentTime + 0.05;
    tone(t, 0.9, 100, 100, 0.12, 'sawtooth');
    tone(t, 0.9, 150, 148, 0.06, 'square');
    for (let i = 0; i < 5; i++) noise(t + 0.1 + i * 0.13, 0.04, 6000 + i * 500, 3, 0.08, 'bandpass');
  },
  /** The Grondeur calls the lightning (iteration 18): a deep growl that climbs, an electric snap at the top. */
  call() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.5, 60, 140, 0.35, 'sawtooth');
    tone(t, 0.5, 90, 210, 0.15, 'square');
    noise(t + 0.38, 0.12, 7000, 0.8, 0.6, 'highpass');
    noise(t + 0.4, 0.6, 1800, 0.7, 0.4, 'lowpass', 200);
  },
  /** « Drapeaux » (iteration 24): 0 a flag is grabbed (a rising whistle), 1 dropped (a falling one), 2 sent home (a chime), 3 brought home (a fanfare). */
  flag(what: number, ours: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) { tone(t, 0.18, 600, 1200, 0.12, 'square'); tone(t + 0.16, 0.14, ours ? 500 : 1200, ours ? 420 : 1500, 0.1, 'triangle'); }
    else if (what === 1) { tone(t, 0.32, 900, 300, 0.12, 'triangle'); noise(t + 0.05, 0.2, 600, 0.8, 0.25, 'lowpass', 120); }
    else if (what === 2) [988, 784, 659].forEach((f, i) => tone(t + i * 0.08, 0.2, f, f, 0.12, 'triangle'));
    else {
      [523, 659, 784, 1047, 784, 1047].forEach((f, i) => { tone(t + i * 0.09, 0.22, f, f, 0.16, 'square'); tone(t + i * 0.09, 0.22, f / 2, f / 2, 0.08, 'triangle'); });
      noise(t + 0.5, 0.6, 3000, 0.6, 0.2, 'highpass');
    }
  },
  /**
   * « La couronne » (iteration 50): 0 the crown is put on (a bright little trumpet call, prouder when it is yours), 1 it is
   * knocked off (a tumbling clatter), 2 it flies back to its cushion (a harp glissando), 3 a reign completed (a royal fanfare),
   * 4 five seconds from the throne (a drum roll).
   */
  crown(what: number, mine: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      const v = mine ? 0.15 : 0.08;
      [784, 988, 1175].forEach((f, i) => tone(t + i * 0.07, 0.14, f, f, v, 'square'));
      tone(t + 0.21, 0.32, 1568, 1568, v, 'square');
      tone(t + 0.21, 0.4, 3136, 3136, v * 0.2, 'sine');
    } else if (what === 1) {
      [1319, 1047, 880, 698, 523].forEach((f, i) => tone(t + i * 0.05, 0.1, f, f * 0.95, 0.07, 'triangle'));
      noise(t, 0.12, 5000, 1.5, 0.12, 'highpass');
      noise(t + 0.18, 0.1, 3000, 2, 0.1, 'bandpass');
    } else if (what === 2) {
      [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(t + i * 0.04, 0.3, f, f, 0.05, 'sine'));
    } else if (what === 3) {
      [[523, 0], [523, 0.12], [523, 0.24], [659, 0.36], [784, 0.6], [659, 0.84], [784, 0.96], [1047, 1.1]].forEach(([f, d]) => {
        tone(t + d, d >= 1.1 ? 0.7 : 0.2, f, f, 0.14, 'square');
        tone(t + d, d >= 1.1 ? 0.7 : 0.2, f / 2, f / 2, 0.08, 'triangle');
      });
      noise(t + 1.1, 0.8, 4000, 0.6, 0.18, 'highpass');
    } else {
      for (let i = 0; i < 12; i++) noise(t + i * 0.045, 0.05, 900, 1.2, 0.12 + i * 0.012, 'bandpass', 400);
      tone(t + 0.55, 0.25, 98, 60, 0.4, 'sine');
    }
  },
  /**
   * « Le rallye » (iteration 82): 0 a checkpoint passed (a bright « ding-ding », higher the further along), 1 a lap
   * (a little horn call), 2 the finish line (a race fanfare and the crowd), 3 the last lap (a bell rung twice), 4 the
   * starting lights (three low beeps, then a high one).
   */
  race(what: number, mine: boolean, n = 0) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const v = mine ? 0.13 : 0.05;
    if (what === 0) {
      const f = 880 * Math.pow(2, Math.min(12, n) / 24);
      tone(t, 0.09, f, f, v, 'square');
      tone(t + 0.08, 0.16, f * 1.5, f * 1.5, v, 'square');
    } else if (what === 1) {
      [[659, 0], [659, 0.1], [988, 0.2]].forEach(([f, d]) => tone(t + d, d ? 0.3 : 0.08, f, f, v, 'sawtooth'));
    } else if (what === 2) {
      [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.3], [784, 0.45], [1047, 0.55]].forEach(([f, d]) => {
        tone(t + d, d >= 0.55 ? 0.8 : 0.14, f, f, 0.12, 'square');
        tone(t + d, d >= 0.55 ? 0.8 : 0.14, f / 2, f / 2, 0.06, 'triangle');
      });
      noise(t + 0.5, 1.2, 1800, 0.5, 0.16, 'bandpass');
    } else if (what === 3) {
      for (const d of [0, 0.32]) { tone(t + d, 0.6, 1568, 1560, 0.1, 'sine'); tone(t + d, 0.6, 2093, 2090, 0.05, 'sine'); }
    } else {
      [1.1, 1.55, 2].forEach((d) => tone(t + d, 0.18, 440, 440, 0.1, 'square')); // (the intro lasts three seconds: the high one on « go »)
      tone(t + 2.45, 0.4, 880, 880, 0.13, 'square');
    }
  },
  /**
   * « Le pétard » (iteration 61): 0 a match strikes and the wick catches, 1-2-4 the firecracker changes hands (a quick
   * « hop ! », higher for a ricochet), 3 the wick hisses louder (a few seconds left), 5 a tank is dazed (a little
   * cartoon « boing » and twittering birds), 6 the bang (a big paper « BANG » and its crackle).
   */
  /**
   * « La peinture » (iteration 67): a wet « splotch » (a short low gurgle of filtered noise and a falling blob), bigger
   * for a mine or a burst tank; a little brighter when it is your colour.
   */
  splat(what: number, mine = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const big = what > 0;
    noise(t, big ? 0.22 : 0.09, big ? 900 : 1500, 2.5, (big ? 0.32 : 0.1) * (mine ? 1.3 : 1), 'bandpass', big ? 250 : 500);
    tone(t, big ? 0.16 : 0.07, big ? 340 : 520, big ? 90 : 180, (big ? 0.14 : 0.05) * (mine ? 1.3 : 1), 'sine');
    if (big) for (let i = 0; i < 4; i++) tone(t + 0.1 + i * 0.05 + Math.random() * 0.02, 0.04, 700 + Math.random() * 500, 300, 0.03, 'sine');
  },
  /**
   * « Les chaises musicales » (iteration 117): 0 the music stops (a needle scratched across the record, then a short
   * whistle), 1 a tank sits on a cushion (a soft « pouf »), 2 one is knocked off it (a wooden clatter), 3 one is out (a
   * sad little slide down), 4 the music starts again (a crank of the barrel organ).
   */
  /**
   * « Le cache-cache » (iteration 123): 0 a second of the count (n: the number, a wooden block that climbs), 1 « J’arrive ! »
   * (a little whistle up and down), 2 found (n: 1 if it is about me), 3 the light on me (a gasp), 4 still hidden at the
   * end (a cheeky « coucou » on a cuckoo's two notes), 5 everyone found (a jingle), 6 a second of the last ten (a tick).
   */
  hide(what: number, n = 0) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      const f = 440 + (5 - Math.min(5, n)) * 70;
      noise(t, 0.05, f * 3, 6, 0.16, 'bandpass');
      tone(t, 0.12, f, f * 0.98, 0.06, 'triangle');
    } else if (what === 1) {
      tone(t, 0.16, 1300, 2100, 0.07, 'sine');
      tone(t + 0.18, 0.3, 2100, 1150, 0.07, 'sine');
      noise(t + 0.05, 0.3, 4000, 1, 0.04, 'bandpass');
    } else if (what === 2) {
      const g = n ? 0.1 : 0.06;
      tone(t, 0.09, 784, 784, g, 'square');
      tone(t + 0.09, 0.09, 988, 988, g, 'square');
      tone(t + 0.18, 0.22, 1319, 1319, g, 'square');
      noise(t, 0.2, 6000, 1, 0.05, 'highpass');
    } else if (what === 3) {
      tone(t, 0.22, 600, 1100, 0.06, 'triangle');
      noise(t, 0.15, 2500, 2, 0.06, 'bandpass', 4000);
    } else if (what === 4) {
      tone(t, 0.2, 784, 780, 0.08, 'sine');
      tone(t + 0.24, 0.32, 622, 618, 0.08, 'sine');
    } else if (what === 5) {
      for (let i = 0; i < 4; i++) tone(t + i * 0.1, 0.12, [523, 659, 784, 1047][i], [523, 659, 784, 1047][i], 0.06, 'triangle');
    } else {
      noise(t, 0.03, 3500, 4, 0.1, 'bandpass');
      tone(t, 0.05, 1200, 1100, 0.03, 'square');
    }
  },
  chair(what: number, mine = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.22, 2500, 1.2, 0.22, 'bandpass', 600);
      tone(t, 0.2, 700, 120, 0.08, 'sawtooth');
      tone(t + 0.24, 0.09, 2350, 2350, 0.07, 'square');
      tone(t + 0.36, 0.22, 2350, 2200, 0.07, 'square');
    } else if (what === 1) {
      noise(t, 0.16, 500, 0.8, mine ? 0.3 : 0.16, 'lowpass', 150);
      tone(t, 0.12, 220, 140, mine ? 0.1 : 0.05, 'sine');
      if (mine) { tone(t + 0.08, 0.1, 784, 784, 0.05, 'triangle'); tone(t + 0.17, 0.16, 1047, 1047, 0.05, 'triangle'); }
    } else if (what === 2) {
      for (let i = 0; i < 3; i++) tone(t + i * 0.06, 0.06, 900 - i * 180, 500 - i * 100, 0.07, 'triangle');
      noise(t, 0.12, 1800, 2, 0.12, 'bandpass');
    } else if (what === 3) {
      for (let i = 0; i < 3; i++) tone(t + i * 0.16, 0.15, 523 - i * 60, 500 - i * 60, mine ? 0.09 : 0.05, 'triangle');
      tone(t + 0.48, 0.5, 330, 180, mine ? 0.09 : 0.05, 'triangle');
    } else {
      for (let i = 0; i < 5; i++) noise(t + i * 0.05, 0.04, 1200 + i * 200, 3, 0.08, 'bandpass');
      tone(t + 0.25, 0.1, 523, 523, 0.06, 'square');
      tone(t + 0.35, 0.16, 784, 784, 0.06, 'square');
    }
  },
  petard(what: number, mine = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      noise(t, 0.08, 3000, 1, 0.18, 'highpass');
      noise(t + 0.06, 0.5, 6000, 0.8, 0.07, 'bandpass', 4000);
      tone(t + 0.05, 0.12, 300, 520, 0.06, 'triangle');
    } else if (what === 1 || what === 2 || what === 4) {
      const f = what === 4 ? 880 : 660;
      tone(t, 0.07, f, f * 1.5, mine ? 0.14 : 0.08, 'square');
      tone(t + 0.07, 0.1, f * 1.5, f * 2, mine ? 0.12 : 0.07, 'square');
      if (what === 4) tone(t + 0.17, 0.16, f * 2, f * 2, 0.06, 'sine');
    } else if (what === 3) {
      for (let i = 0; i < 8; i++) noise(t + i * 0.09, 0.07, 7000, 1.4, 0.06 + i * 0.01, 'highpass');
      tone(t, 0.12, 1760, 1760, mine ? 0.08 : 0.04, 'square');
      tone(t + 0.25, 0.12, 1760, 1760, mine ? 0.08 : 0.04, 'square');
    } else if (what === 5) {
      tone(t, 0.25, 520, 180, 0.12, 'sine');
      for (let i = 0; i < 4; i++) tone(t + 0.12 + i * 0.08, 0.05, 2400 + (i % 2) * 500, 2600 + (i % 2) * 500, 0.035, 'sine');
    } else {
      noise(t, 0.5, 1400, 0.7, 0.5, 'lowpass', 200);
      tone(t, 0.4, 140, 40, 0.5, 'sine');
      for (let i = 0; i < 10; i++) noise(t + 0.12 + i * 0.05 + Math.random() * 0.03, 0.03, 5000, 2, 0.08, 'bandpass');
    }
  },
  /**
   * « Le ballon » (iteration 55): 0 a shell kicks the beach ball (a hollow rubber « pok »), 1 a goal (the referee's
   * whistle, then the stands roar; a little fanfare when it is your team's), 2 the ball goes back to the middle (a short
   * whistle), 3 it bounces off a wall (a soft thud, louder the faster it rolls).
   */
  ball(what: number, mine = false, speed = 3) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      tone(t, 0.13, 330, 150, 0.16, 'sine');
      tone(t, 0.06, 660, 420, 0.05, 'triangle');
      noise(t, 0.05, 900, 1, 0.08, 'lowpass');
    } else if (what === 1) {
      for (let i = 0; i < 9; i++) tone(t + i * 0.045, 0.045, i % 2 ? 2900 : 3350, i % 2 ? 2900 : 3350, 0.06, 'sine');
      tone(t + 0.45, 0.5, 3100, 3000, 0.07, 'sine');
      noise(t + 0.5, 1.6, 900, 0.5, 0.22, 'bandpass', 1500);
      noise(t + 0.6, 1.2, 2600, 0.8, 0.07, 'bandpass', 3200);
      if (mine) [[523, 0.6], [659, 0.75], [784, 0.9], [1047, 1.05]].forEach(([f, d]) => tone(t + d, d > 1 ? 0.5 : 0.14, f, f, 0.11, 'square'));
    } else if (what === 2) {
      tone(t, 0.12, 2900, 3200, 0.05, 'sine');
      tone(t + 0.16, 0.22, 3200, 3200, 0.05, 'sine');
    } else {
      const v = Math.min(0.2, 0.04 + speed * 0.02);
      tone(t, 0.1, 140, 80, v, 'sine');
      noise(t, 0.06, 420, 1, v * 0.6, 'lowpass');
    }
  },
  /**
   * « Le billard » (iteration 106): 0 a shell strikes a ball (a dry « toc »), 1 two balls knock (a bright click, louder
   * the harder), 2 a ball rolls into a pocket (a rumble down the rail, then a wooden clunk; the black one gets a fanfare
   * when it is ours), 3 off a cushion (a soft thump).
   */
  cue(what: number, speed = 3, mine = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      tone(t, 0.05, 1900, 1500, 0.09, 'triangle');
      noise(t, 0.04, 2400, 2, 0.08, 'bandpass');
    } else if (what === 1) {
      const v = Math.min(0.16, 0.04 + speed * 0.018);
      tone(t, 0.035, 3400, 3100, v, 'sine');
      noise(t, 0.025, 5200, 3, v * 0.7, 'bandpass');
    } else if (what === 2) {
      noise(t, 0.38, 380, 1, 0.12, 'lowpass', 160);
      tone(t + 0.36, 0.12, 190, 120, 0.16, 'sine');
      noise(t + 0.36, 0.06, 700, 1, 0.1, 'lowpass');
      if (mine) [[659, 0.5], [784, 0.6], [988, 0.7]].forEach(([f, d]) => tone(t + d, d > 0.65 ? 0.32 : 0.1, f, f, 0.09, 'square'));
    } else {
      const v = Math.min(0.14, 0.03 + speed * 0.015);
      tone(t, 0.08, 120, 70, v, 'sine');
    }
  },
  /**
   * « Le curling » (iteration 109): 0 a shell strikes a stone (a deep granite « tock »), 1 two stones knock (a heavy
   * clack), 2 a stone sinks in a hole of the pond (a splash and bubbles), 3 off the edge (a thud), 5 a stone comes to
   * rest in the house (a soft chime, brighter on the bullseye, with a little arpeggio when it is ours), 6 the house
   * counts (a sleigh-bell shimmer, higher with more points).
   */
  curl(what: number, v = 3, mine = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (what === 0) {
      tone(t, 0.09, 420, 260, 0.13, 'triangle');
      noise(t, 0.06, 900, 1.5, 0.08, 'bandpass');
      noise(t + 0.03, 0.5, 1800, 0.8, 0.025, 'highpass'); // the glide starts: a hiss on the ice
    } else if (what === 1) {
      const g = Math.min(0.18, 0.05 + v * 0.02);
      tone(t, 0.07, 760, 520, g, 'triangle');
      noise(t, 0.05, 1600, 2, g * 0.8, 'bandpass');
    } else if (what === 2) {
      noise(t, 0.3, 1200, 0.8, 0.12, 'lowpass', 300);
      [0.12, 0.2, 0.31].forEach((d, i) => tone(t + d, 0.06, 500 + i * 140, 900 + i * 160, 0.05, 'sine'));
    } else if (what === 3) {
      tone(t, 0.1, 150, 80, Math.min(0.14, 0.03 + v * 0.02), 'sine');
    } else if (what === 5) {
      const f = v >= 3 ? 1318 : v >= 2 ? 1047 : 880;
      tone(t, 0.5, f, f, 0.05, 'sine');
      tone(t, 0.4, f * 2, f * 2, 0.015, 'sine');
      if (mine) [1, 1.25, 1.5].forEach((k, i) => tone(t + 0.12 + i * 0.08, 0.16, f * k, f * k, 0.04, 'triangle'));
    } else {
      const base = v >= 3 ? 1568 : v >= 2 ? 1319 : v ? 1175 : 988;
      for (let i = 0; i < 5; i++) noise(t + i * 0.035, 0.05, base * 3 + i * 300, 6, 0.025, 'bandpass');
      tone(t, 0.25, base, base, v ? 0.035 : 0.015, 'sine');
    }
  },
  /** « Le blizzard » (iteration 54): a squall rises, a long howl of wind that swells and whistles through the walls. */
  squall() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 2.2, 380, 1.4, 0.32, 'bandpass', 1300);
    noise(t + 0.3, 1.8, 2400, 3, 0.1, 'bandpass', 3600);
    tone(t + 0.2, 1.6, 620, 880, 0.025, 'sine');
    tone(t + 0.5, 1.3, 930, 700, 0.018, 'sine');
  },
  /** « La tempête de sable » (iteration 93): the wall of sand comes, a rising hiss of grains over a low roar. */
  sandstorm() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 2.6, 900, 0.9, 0.22, 'bandpass', 2600);
    noise(t + 0.15, 2.4, 5200, 2.2, 0.09, 'highpass');
    noise(t, 2.8, 160, 0.8, 0.28, 'lowpass', 90);
    tone(t + 0.3, 1.8, 140, 95, 0.05, 'triangle');
  },
  /** « Gare au tir ami » (iteration 54): a short, soft double beep when the crosshair turns red. */
  friendWarn() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.06, 1180, 1180, 0.045, 'square');
    tone(t + 0.09, 0.06, 940, 940, 0.045, 'square');
  },
  /** The Semeur sows (iteration 25): a creak of the hopper, then one hollow « plop » per seed thrown. */
  sow(n: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.18, 700, 1.5, 0.25, 'bandpass', 1500);
    for (let i = 0; i < Math.min(6, n); i++) tone(t + 0.12 + i * 0.07, 0.11, 300 + i * 45, 170 + i * 30, 0.2, 'sine');
  },
  /** A seed bursts: a deep thump, a rustle of leaves. */
  seedBurst() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.6, 95, 30, 0.75, 'sine');
    noise(t, 1, 1100, 0.6, 0.9, 'lowpass', 70);
    noise(t + 0.12, 0.5, 4200, 0.9, 0.18, 'bandpass', 2400);
  },
  /** « Le Mortier » (iteration 34): the hollow « ploc » of the barrel, then the cannonball whistling up and away. */
  /** A firework bursts high up (the Artificier's rockets, iteration 71): a crackling pop and a shimmer of sparks. */
  firework() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.18, 1200, 0.8, 0.22, 'lowpass');
    tone(t, 0.12, 220, 80, 0.12, 'sine');
    for (let i = 0; i < 6; i++) noise(t + 0.12 + i * 0.07 + Math.random() * 0.04, 0.03, 6000, 3, 0.06, 'bandpass');
  },
  /** « Le Quilleur » (iteration 77) rolls a ball: a heavy wooden thud on the floor, then the long rumble of the ball rolling away. */
  bowl() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.16, 140, 60, 0.3, 'sine');
    noise(t, 0.08, 500, 1, 0.25, 'lowpass', 150);
    noise(t + 0.05, 1.1, 180, 0.8, 0.22, 'lowpass', 90);
    for (let i = 0; i < 6; i++) tone(t + 0.1 + i * 0.16, 0.1, 75 + (i % 2) * 8, 60, 0.07, 'triangle');
  },
  /** The ball rolls into a tank: the clatter of wooden skittles, louder and longer for a double and a strike. */
  strike(n: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const k = n >= 3 ? 12 : n === 2 ? 9 : 6;
    noise(t, 0.1, 900, 1, 0.3, 'lowpass', 300);
    for (let i = 0; i < k; i++) {
      const at = t + 0.02 + i * 0.035 + Math.random() * 0.04;
      tone(at, 0.07, 900 + Math.random() * 700, 500, 0.06, 'square');
      noise(at, 0.04, 2400 + Math.random() * 1500, 4, 0.08, 'bandpass');
    }
    if (n >= 2) { tone(t + 0.45, 0.14, 660, 660, 0.06, 'triangle'); tone(t + 0.58, 0.22, 990, 990, 0.06, 'triangle'); }
  },
  /** A ball stops and rolls apart: two hollow knocks of wood. */
  split() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.12, 220, 110, 0.18, 'triangle');
    tone(t + 0.1, 0.14, 180, 90, 0.14, 'triangle');
    noise(t, 0.2, 800, 1, 0.14, 'lowpass', 200);
  },
  /** A shell is spent on a ball: a dull « tonk ». */
  tonk() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.1, 320, 180, 0.16, 'sine');
    noise(t, 0.05, 1500, 2, 0.1, 'bandpass');
  },
  /** « Le Pêcheur » (iteration 74) casts a net: the whirr of a reel, then a soft whoosh as the net opens. */
  cast() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 9; i++) noise(t + i * 0.025, 0.02, 3200 + i * 120, 5, 0.05, 'bandpass');
    noise(t + 0.08, 0.4, 900, 0.7, 0.2, 'bandpass', 1600);
    tone(t + 0.05, 0.3, 300, 520, 0.05, 'sine');
  },
  /** « Le Chalutier » (iteration 75) sounds its horn, a low ship's toot (and a long sad one when it goes down). */
  horn(sad = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const len = sad ? 1.4 : 0.85;
    tone(t, len, sad ? 150 : 132, sad ? 92 : 130, 0.12, 'sawtooth');
    tone(t, len, sad ? 151.5 : 133.5, sad ? 93 : 131, 0.07, 'square');
    tone(t, len, 66, sad ? 46 : 65, 0.16, 'triangle');
    noise(t, len * 0.9, 380, 0.8, 0.07, 'lowpass');
  },
  /** A tank is caught in a net: a rope snapping tight and a little « plouf » of the floats. */
  netted(me: boolean) {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.12, 700, 1.2, me ? 0.4 : 0.25, 'lowpass', 200);
    tone(t, 0.18, 420, 160, me ? 0.18 : 0.1, 'triangle');
    tone(t + 0.12, 0.2, 620, 980, 0.07, 'sine');
    tone(t + 0.2, 0.16, 880, 1320, 0.05, 'sine');
  },
  /** Out of the net: the rope gives way. */
  unnet() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.08, 2600, 2, 0.14, 'bandpass', 900);
    tone(t + 0.04, 0.14, 500, 900, 0.06, 'triangle');
  },
  /** « L’Artificier » (iteration 71) tosses a lit firecracker: a fizzing wick and a rising whistle as it flies off. */
  toss() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.35, 5200, 1.5, 0.12, 'highpass');
    tone(t + 0.05, 0.55, 700, 1900, 0.05, 'triangle');
    tone(t + 0.05, 0.55, 1400, 3800, 0.015, 'sine');
  },
  lob() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.16, 160, 60, 0.6, 'sine');
    noise(t, 0.12, 500, 1.2, 0.35, 'bandpass', 220);
    tone(t + 0.08, 0.7, 900, 1500, 0.05, 'sine');
  },
  /** « Le Mécano » (iteration 51) gets to work: a ratchet spanner, a run of quick wooden clicks. */
  ratchet() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 7; i++) {
      noise(t + i * 0.085, 0.03, 2400 + (i % 2) * 600, 6, 0.09, 'bandpass');
      tone(t + i * 0.085, 0.025, 1800, 1500, 0.025, 'square');
    }
  },
  /** The wreck rolls again: a « ding » of a little bell over a happy rising chirp. */
  fixed() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.12, 520, 880, 0.08, 'triangle');
    tone(t + 0.1, 0.5, 1568, 1560, 0.09, 'sine');
    tone(t + 0.1, 0.4, 2350, 2340, 0.03, 'sine');
    noise(t, 0.08, 900, 1, 0.06, 'lowpass');
  },
  /** « La relève » (iteration 66): a teammate gets to work on a wreck, two quick taps of a wooden mallet. */
  rescueStart() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (let i = 0; i < 2; i++) {
      noise(t + i * 0.11, 0.04, 1300, 4, 0.12, 'bandpass');
      tone(t + i * 0.11, 0.06, 420 + i * 120, 300, 0.06, 'triangle');
    }
  },
  /** The wreck rolls again: a little rising fanfare of three notes (louder when it is you). */
  rescued(me = false) {
    if (!ctx) return;
    const t = ctx.currentTime, v = me ? 0.14 : 0.09;
    [523, 659, 784, 1047].forEach((f, i) => tone(t + i * 0.09, i === 3 ? 0.45 : 0.14, f, f * 1.003, v, 'triangle'));
    tone(t + 0.27, 0.5, 2093, 2090, v * 0.25, 'sine');
  },
  /** « Le Veilleur » (iteration 47) caught someone in its light: a little two-tone alarm bell (louder when it is you). */
  spot(me = false) {
    if (!ctx) return;
    const t = ctx.currentTime, v = me ? 0.16 : 0.08;
    for (let i = 0; i < 2; i++) {
      tone(t + i * 0.16, 0.14, 1320, 1300, v, 'triangle');
      tone(t + i * 0.16 + 0.08, 0.12, 990, 980, v * 0.85, 'triangle');
    }
    noise(t, 0.04, 3000, 1.5, 0.05, 'bandpass', 2600);
  },
  /** « La Sauterelle » (iteration 41) leaps: a toy spring going « boing », rising. */
  hop() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.28, 180, 620, 0.22, 'triangle');
    tone(t + 0.02, 0.24, 360, 1240, 0.06, 'square');
    noise(t, 0.05, 1200, 1, 0.12, 'bandpass', 900);
  },
  /** It lands: a soft wooden « toc » and a short spring wobble. */
  hopLand() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.1, 260, 120, 0.3, 'sine');
    noise(t, 0.08, 900, 0.8, 0.22, 'lowpass', 300);
    tone(t + 0.05, 0.18, 520, 440, 0.06, 'triangle');
  },
  /** It lands: a whistle falling, then a wooden thud and a burst. */
  /**
   * « Le ball-trap » (iteration 96): the whistle of a cannonball coming down, falling in pitch and swelling, from `delay`
   * seconds from now to its landing `dur` seconds later. Returns a function that cuts it short (it was shot down).
   */
  fallWhistle(delay: number, dur: number): () => void {
    if (!ctx || dur <= 0.05) return () => {};
    const t = ctx.currentTime + Math.max(0, delay);
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(2300 + Math.random() * 300, t);
    o.frequency.exponentialRampToValueAtTime(820, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.045, t + dur * 0.85);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(sfxBus);
    o.start(t);
    o.stop(t + dur + 0.05);
    return () => {
      if (!ctx) return;
      const now = ctx.currentTime;
      try { g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(0.0001, now); o.stop(now + 0.02); } catch {}
    };
  },
  /** « Le ball-trap » (iteration 96): a cannonball bursts in the air, a dry « pof » of wood and a bright clay-pigeon crack. */
  flak(mine = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.18, 3200, 1.4, 0.4, 'bandpass', 900);
    tone(t, 0.12, 700, 240, 0.22, 'triangle');
    noise(t + 0.02, 0.4, 900, 0.8, 0.2, 'lowpass', 200);
    if (mine) { tone(t + 0.12, 0.18, 880, 880, 0.07, 'square'); tone(t + 0.24, 0.3, 1320, 1320, 0.07, 'square'); }
  },
  lobLand() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.45, 120, 35, 0.7, 'sine');
    noise(t, 0.7, 1600, 0.7, 0.75, 'lowpass', 90);
    tone(t, 0.08, 420, 180, 0.25, 'triangle');
  },
  /** « Suis-moi ! » (iteration 20): two cheerful toots of a toy horn. */
  rally() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 0.12, 520, 540, 0.18, 'square');
    tone(t + 0.15, 0.2, 700, 720, 0.18, 'square');
    tone(t + 0.15, 0.2, 350, 360, 0.08, 'triangle');
  },
  /** « Les bulles » (iteration 30): a squeak of a rubber toy, its tune by line (cheerful up, « Oups » down, « Attention » twice). */
  emote(n: number) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const tunes: [number, number][][] = [[[660, 990]], [[700, 880]], [[620, 380]], [[560, 760]], [[880, 880], [880, 880]], [[520, 780], [780, 600]]];
    (tunes[n] ?? tunes[0]).forEach(([a, b], i) => {
      tone(t + i * 0.13, 0.12, a, b, 0.09, 'triangle');
      tone(t + i * 0.13, 0.12, a * 2, b * 2, 0.025, 'sine');
    });
  },
  /** A foghorn far away (iteration 26): two long, low notes, the second one lower, and the breath of the mist. */
  foghorn() {
    if (!ctx) return;
    const t = ctx.currentTime;
    tone(t, 1.5, 116, 112, 0.09, 'sawtooth');
    tone(t, 1.5, 233, 226, 0.035, 'triangle');
    tone(t + 1.6, 2.1, 87, 82, 0.1, 'sawtooth');
    tone(t + 1.6, 2.1, 174, 166, 0.04, 'triangle');
    noise(t, 3.6, 380, 0.7, 0.05, 'lowpass', 200);
  },
  /** The lightning falls: a sharp crack, then the thunder rolls. */
  thunder() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noise(t, 0.15, 6000, 0.5, 0.9, 'highpass');
    noise(t, 0.5, 2500, 0.7, 0.8, 'lowpass', 300);
    noise(t + 0.08, 2.2, 400, 0.8, 0.9, 'lowpass', 60);
    noise(t + 0.4, 1.6, 220, 1, 0.5, 'lowpass', 50);
    tone(t, 0.8, 70, 32, 0.5, 'sine');
  },
};

// ------------------------------------------------------------------ rain (storm missions)

let rainSrc: AudioBufferSourceNode | undefined;
let rainGain: GainNode | undefined;

/** A soft bed of rain under the storm missions (fades in and out). */
export function setRain(on: boolean) {
  if (!ctx) return;
  if (on && !rainSrc) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 900;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 5200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + 1.5);
    src.connect(hp).connect(lp).connect(g).connect(sfxBus);
    src.start();
    rainSrc = src; rainGain = g;
  } else if (!on && rainSrc) {
    const src = rainSrc, g = rainGain!;
    g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.3);
    src.stop(ctx.currentTime + 1.5);
    rainSrc = rainGain = undefined;
  }
}

// wind (iteration 23): a low, breathy noise that swells with the gusts
let windSrc: AudioBufferSourceNode | undefined;
let windGain: GainNode | undefined;
let windBand: BiquadFilterNode | undefined;
export function setWind(on: boolean) {
  if (!ctx) return;
  if (on && !windSrc) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    src.playbackRate.value = 0.6;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = 0.9;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    src.connect(bp).connect(g).connect(sfxBus);
    src.start();
    windSrc = src; windGain = g; windBand = bp;
  } else if (!on && windSrc) {
    const src = windSrc, g = windGain!;
    g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.3);
    src.stop(ctx.currentTime + 1.5);
    windSrc = windGain = windBand = undefined;
  }
}
/** Follow the gust of the moment (0.1 lull … 1 gust); called a few times per second. */
export function windGust(k: number) {
  if (!ctx || !windGain || !windBand) return;
  windGain.gain.setTargetAtTime(0.012 + 0.07 * k * k, ctx.currentTime, 0.25);
  windBand.frequency.setTargetAtTime(300 + 520 * k, ctx.currentTime, 0.3);
}

// ------------------------------------------------------------------ music

let musicTimer: ReturnType<typeof setInterval> | undefined;
let nextNote = 0;
let step = 0;
let intensity = 0;

const BASS = [55, 55, 82.4, 55, 73.4, 73.4, 65.4, 61.7];
const LEAD = [440, 0, 523, 0, 587, 523, 440, 0, 392, 0, 440, 0, 523, 494, 440, 0];
// boss fights (intensity 2): faster, lower, more menacing
const BOSS_BASS = [41.2, 41.2, 43.7, 41.2, 49, 46.2, 43.7, 36.7];
const BOSS_LEAD = [330, 0, 311, 330, 0, 392, 370, 0, 330, 0, 311, 330, 466, 0, 440, 0];

export function setMusicIntensity(v: number) {
  intensity = v;
}
/** « Le Clairon » (iteration 111): while a charge is on, the march hurries (160 bpm) and a brassy bugle doubles its tune. */
let charge = false;
export function setMusicCharge(on: boolean) {
  charge = on;
}

/** « La veillée » (iteration 113): during the holidays, sleigh bells ring along with the march, and a music box plays a few notes. */
let festiveMusic = false;
export function setMusicFestive(on: boolean) {
  festiveMusic = on;
}
const BELLS = [1568, 0, 1319, 0, 1175, 0, 1319, 1568, 1760, 0, 1568, 0, 1319, 0, 1175, 0];

/**
 * « Les chaises musicales » (iteration 117): 1 a barrel organ plays a merry tune over the march (heard even with the
 * music turned off: it is the game's own cue), 2 it has stopped, and the march with it: silence; 0 neither.
 */
let chairsMusic = 0;
export function setMusicChairs(v: number) {
  chairsMusic = v;
}
const ORGAN = [523, 659, 784, 659, 523, 659, 784, 0, 587, 698, 880, 698, 587, 698, 880, 0, 659, 784, 988, 784, 659, 784, 1047, 0, 988, 880, 784, 698, 659, 587, 523, 0];

export function startMusic() {
  if (!ctx || musicTimer) return;
  nextNote = ctx.currentTime + 0.1;
  musicTimer = setInterval(scheduleMusic, 50);
}

export function stopMusic() {
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = undefined;
}

export function toggleMusic() {
  musicOn = !musicOn;
  localStorage.setItem('tanks.music', musicOn ? '1' : '0');
  if (ctx) musicBus.gain.setTargetAtTime(musicGain(), ctx.currentTime, 0.1);
  return musicOn;
}
export const isMusicOn = () => musicOn;
export const volumes = () => ({ music: musicVol, sfx: sfxVol });
export function setVolume(which: 'music' | 'sfx', v: number) {
  v = Math.max(0, Math.min(1, v));
  if (which === 'music') musicVol = v; else sfxVol = v;
  try { localStorage.setItem(`tanks.vol.${which}`, String(v)); } catch {}
  if (!ctx) return;
  if (which === 'music') musicBus.gain.setTargetAtTime(musicGain(), ctx.currentTime, 0.05);
  else sfxBus.gain.setTargetAtTime(v, ctx.currentTime, 0.05);
}

function scheduleMusic() {
  if (!ctx) return;
  const boss = intensity >= 2;
  const spb = 60 / (boss ? 150 : charge ? 160 : 132) / 2; // eighth notes at 132 bpm (150 for the boss, 160 under the Clairon's charge)
  const bass = boss ? BOSS_BASS : BASS, lead = boss ? BOSS_LEAD : LEAD;
  while (nextNote < ctx.currentTime + 0.2) {
    const t = nextNote;
    const s = step % 16;
    if (chairsMusic === 2) { nextNote += spb; step++; continue; } // « Les chaises musicales »: the music has stopped
    if (chairsMusic === 1) { // the barrel organ: a reedy tune with a wobble, and a « oom-pah » under it
      const f = ORGAN[step % 32];
      const bus = musicOn ? musicBus : sfxBus;
      const g = musicOn ? 1 : 0.35;
      if (f) { tone(t, spb * 0.85, f, f * 1.004, 0.045 * g, 'square', bus); tone(t, spb * 0.85, f * 2, f * 2, 0.018 * g, 'triangle', bus); }
      if (s % 4 === 0) tone(t, spb * 0.9, 131, 131, 0.07 * g, 'triangle', bus);
      else if (s % 4 === 2) { tone(t, spb * 0.6, 196, 196, 0.04 * g, 'triangle', bus); tone(t, spb * 0.6, 262, 262, 0.03 * g, 'triangle', bus); }
    }
    // snare march pattern
    if (s % 4 === 2 || (intensity > 0 && s % 2 === 1 && Math.random() < (boss ? 0.5 : 0.3))) {
      musicNoise(t, 0.09, 2500, 0.35);
    }
    if (s % 4 === 0 || (boss && s % 4 === 3)) musicTone(t, 0.12, 120, 45, 0.6, 'sine');
    const b = bass[(step >> 1) % bass.length];
    musicTone(t, spb * 0.9, b, b, 0.22, 'triangle');
    if (boss) musicTone(t, spb * 0.5, b * 2, b * 2, 0.08, 'sawtooth');
    if (intensity > 0) {
      const f = lead[s];
      if (f) musicTone(t, spb * 0.8, f, f, 0.06, 'square');
    }
    if (charge && !boss) { // the bugle of the charge doubles the tune, on the beats
      const f = LEAD[s];
      if (f && s % 2 === 0) musicTone(t, spb * 0.7, f, f, 0.035, 'sawtooth');
      if (s % 8 === 6) musicNoise(t, 0.05, 4000, 0.25);
    }
    if (festiveMusic && !boss) { // sleigh bells on every beat (a double shake on the off-beats now and then), the music box every other bar
      if (s % 2 === 0 || (s % 4 === 3 && Math.random() < 0.5)) musicNoise(t, 0.07, 6500, s % 4 === 0 ? 0.2 : 0.12);
      const f = BELLS[s];
      if (f && (step >> 4) % 2 === 1) musicTone(t, spb * 1.6, f, f, 0.028, 'sine');
    }
    nextNote += spb;
    step++;
  }
}

function musicTone(t: number, dur: number, f0: number, f1: number, gain: number, type: OscillatorType) {
  tone(t, dur, f0, f1, gain, type, musicBus);
}

function musicNoise(t: number, dur: number, freq: number, gain: number) {
  if (!ctx) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter();
  f.type = 'highpass';
  f.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(musicBus);
  src.start(t, Math.random() * 0.5);
  src.stop(t + dur + 0.05);
}
