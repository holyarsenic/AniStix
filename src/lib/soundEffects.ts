let sharedTapCtx: AudioContext | null = null;
let masterOut: GainNode | null = null;

// C-major pentatonic frequencies for pleasant ascending tap feedback
const TAP_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

function ensureAudioGraph(): { ctx: AudioContext; out: AudioNode } | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedTapCtx || sharedTapCtx.state === "closed") {
    sharedTapCtx = new AudioCtx();
    const compressor = sharedTapCtx.createDynamicsCompressor();
    compressor.threshold.value = -4;
    compressor.knee.value = 12;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.002;
    compressor.release.value = 0.1;

    masterOut = sharedTapCtx.createGain();
    masterOut.gain.value = 1.45;
    masterOut.connect(compressor);
    compressor.connect(sharedTapCtx.destination);
  }

  return {
    ctx: sharedTapCtx,
    out: masterOut ?? sharedTapCtx.destination,
  };
}

/**
 * Call on pointerdown so AudioContext is already unlocked before click fires.
 */
export function warmTapAudio(): void {
  try {
    const graph = ensureAudioGraph();
    if (graph && graph.ctx.state === "suspended") {
      void graph.ctx.resume();
    }
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

function runWithAudioGraph(fn: (ctx: AudioContext, out: AudioNode) => void): void {
  try {
    const graph = ensureAudioGraph();
    if (!graph) return;
    const { ctx, out } = graph;

    if (ctx.state === "running") {
      fn(ctx, out);
      return;
    }

    void ctx.resume().then(() => {
      if (ctx.state === "running") {
        fn(ctx, out);
      }
    });
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

/**
 * Plays a crisp, bright bubble-pop plus a snappy marimba chime
 * on every tap of the hero mascot sticker.
 */
export function playMascotTapSound(tapIndex: number): void {
  runWithAudioGraph((ctx, out) => {
    const now = ctx.currentTime;

    // 1. Snappy tactile bubble-pop (2ms attack, bright pitch sweep)
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = "sine";
    popOsc.frequency.setValueAtTime(380, now);
    popOsc.frequency.exponentialRampToValueAtTime(940, now + 0.036);

    popGain.gain.setValueAtTime(0.001, now);
    popGain.gain.linearRampToValueAtTime(0.55, now + 0.003);
    popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.072);

    popOsc.connect(popGain);
    popGain.connect(out);
    popOsc.onended = () => {
      popOsc.disconnect();
      popGain.disconnect();
    };
    popOsc.start(now);
    popOsc.stop(now + 0.08);

    // 2. Loud, crisp marimba / kalimba note stepping up the pentatonic scale
    const freq = TAP_NOTES[tapIndex % TAP_NOTES.length];
    const bellOsc = ctx.createOscillator();
    const overtoneOsc = ctx.createOscillator();
    const bellGain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    bellOsc.type = "triangle";
    bellOsc.frequency.setValueAtTime(freq, now);

    overtoneOsc.type = "sine";
    overtoneOsc.frequency.setValueAtTime(freq * 2, now);

    bellGain.gain.setValueAtTime(0.001, now);
    bellGain.gain.linearRampToValueAtTime(0.52, now + 0.003);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    overtoneGain.gain.setValueAtTime(0.001, now);
    overtoneGain.gain.linearRampToValueAtTime(0.18, now + 0.003);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

    bellOsc.connect(bellGain);
    overtoneOsc.connect(overtoneGain);
    bellGain.connect(out);
    overtoneGain.connect(out);

    bellOsc.onended = () => {
      bellOsc.disconnect();
      bellGain.disconnect();
    };
    overtoneOsc.onended = () => {
      overtoneOsc.disconnect();
      overtoneGain.disconnect();
    };

    bellOsc.start(now);
    overtoneOsc.start(now);
    bellOsc.stop(now + 0.26);
    overtoneOsc.stop(now + 0.15);
  });
}

/**
 * Plays a cheerful 4-note ascending fanfare arpeggio when reaching 100 taps.
 */
export function playMilestoneFanfare(): void {
  runWithAudioGraph((ctx, out) => {
    const now = ctx.currentTime;
    const chordNotes = [523.25, 659.25, 783.99, 1046.5];

    chordNotes.forEach((freq, idx) => {
      const start = now + idx * 0.075;
      const osc = ctx.createOscillator();
      const shimmer = ctx.createOscillator();
      const gain = ctx.createGain();
      const shimmerGain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);

      shimmer.type = "sine";
      shimmer.frequency.setValueAtTime(freq * 2, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.3, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.5);

      shimmerGain.gain.setValueAtTime(0.001, start);
      shimmerGain.gain.linearRampToValueAtTime(0.1, start + 0.008);
      shimmerGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.3);

      osc.connect(gain);
      shimmer.connect(shimmerGain);
      gain.connect(out);
      shimmerGain.connect(out);

      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
      shimmer.onended = () => {
        shimmer.disconnect();
        shimmerGain.disconnect();
      };

      osc.start(start);
      shimmer.start(start);
      osc.stop(start + 0.54);
      shimmer.stop(start + 0.34);
    });
  });
}

/**
 * Plays a sparkling wand-cast arpeggio whenever GitBot casts the theme transition.
 */
export function playMagicCastSound(toDark: boolean): void {
  runWithAudioGraph((ctx, out) => {
    const now = ctx.currentTime;
    const notes = toDark
      ? [587.33, 739.99, 880.0, 1174.66]
      : [659.25, 783.99, 987.77, 1318.51];

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.075;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      const overtoneGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);

      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.24, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.52);

      overtoneGain.gain.setValueAtTime(0.001, start);
      overtoneGain.gain.linearRampToValueAtTime(0.09, start + 0.012);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      gain.connect(out);
      overtoneGain.connect(out);

      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
      overtone.onended = () => {
        overtone.disconnect();
        overtoneGain.disconnect();
      };

      osc.start(start);
      overtone.start(start);
      osc.stop(start + 0.56);
      overtone.stop(start + 0.36);
    });
  });
}
