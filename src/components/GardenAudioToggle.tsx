"use client";

import { useEffect, useRef, useState } from "react";

interface AudioEngine {
  ctx: AudioContext;
  masterGain: GainNode;
  rustleGain: GainNode;
  lfoWind: OscillatorNode;
  lfoRustle: OscillatorNode;
  noiseSource: AudioBufferSourceNode;
}

/**
 * Generates a seamless pink-filtered noise buffer for natural wind and grass rustle.
 */
function createPinkNoiseBuffer(ctx: AudioContext, seconds = 6): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * seconds;
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;

    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
      data[i] = Math.max(-1, Math.min(1, pink));
    }

    // Cross-fade buffer boundaries over 0.25s for an imperceptible loop seam
    const fadeSamples = Math.min(Math.floor(sampleRate * 0.25), Math.floor(length / 4));
    for (let i = 0; i < fadeSamples; i++) {
      const t = i / fadeSamples;
      const head = data[i];
      const tail = data[length - fadeSamples + i];
      data[i] = head * t + tail * (1 - t);
    }
  }

  return buffer;
}

function buildGardenAudioEngine(): AudioEngine {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();

  const masterGain = ctx.createGain();
  masterGain.gain.value = 0;
  masterGain.connect(ctx.destination);

  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = createPinkNoiseBuffer(ctx);
  noiseSource.loop = true;

  // Layer 1: Gentle rolling air / wind bed
  const windFilter = ctx.createBiquadFilter();
  windFilter.type = "bandpass";
  windFilter.frequency.value = 260;
  windFilter.Q.value = 0.65;

  const windGain = ctx.createGain();
  windGain.gain.value = 0.6;

  const lfoWind = ctx.createOscillator();
  lfoWind.type = "sine";
  lfoWind.frequency.value = 0.11;

  const lfoWindFreqGain = ctx.createGain();
  lfoWindFreqGain.gain.value = 115;

  const lfoWindAmpGain = ctx.createGain();
  lfoWindAmpGain.gain.value = 0.22;

  lfoWind.connect(lfoWindFreqGain);
  lfoWindFreqGain.connect(windFilter.frequency);
  lfoWind.connect(lfoWindAmpGain);
  lfoWindAmpGain.connect(windGain.gain);

  noiseSource.connect(windFilter);
  windFilter.connect(windGain);
  windGain.connect(masterGain);

  // Layer 2: Soft grass-blade rustle shimmer
  const rustleBand = ctx.createBiquadFilter();
  rustleBand.type = "bandpass";
  rustleBand.frequency.value = 1350;
  rustleBand.Q.value = 1.05;

  const rustleSoftener = ctx.createBiquadFilter();
  rustleSoftener.type = "lowpass";
  rustleSoftener.frequency.value = 2800;

  const rustleGain = ctx.createGain();
  rustleGain.gain.value = 0.11;

  const lfoRustle = ctx.createOscillator();
  lfoRustle.type = "sine";
  lfoRustle.frequency.value = 0.17;

  const lfoRustleAmpGain = ctx.createGain();
  lfoRustleAmpGain.gain.value = 0.06;

  lfoRustle.connect(lfoRustleAmpGain);
  lfoRustleAmpGain.connect(rustleGain.gain);

  noiseSource.connect(rustleBand);
  rustleBand.connect(rustleSoftener);
  rustleSoftener.connect(rustleGain);
  rustleGain.connect(masterGain);

  noiseSource.start();
  lfoWind.start();
  lfoRustle.start();

  return { ctx, masterGain, rustleGain, lfoWind, lfoRustle, noiseSource };
}

/**
 * Toggles a synthesized ambient garden breeze and grass rustle soundscape.
 */
export function GardenAudioToggle() {
  const [playing, setPlaying] = useState(false);
  const engineRef = useRef<AudioEngine | null>(null);
  const suspendTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleGrassBrush = (event: Event) => {
      const engine = engineRef.current;
      if (!playing || !engine || engine.ctx.state !== "running") return;
      const intensity = Math.max(
        0,
        Math.min(1, (event as CustomEvent<{ intensity?: number }>).detail?.intensity ?? 0)
      );
      if (intensity <= 0.05) return;
      const now = engine.ctx.currentTime;
      const target = 0.11 + intensity * 0.24;
      engine.rustleGain.gain.cancelScheduledValues(now);
      engine.rustleGain.gain.setValueAtTime(engine.rustleGain.gain.value, now);
      engine.rustleGain.gain.linearRampToValueAtTime(target, now + 0.08);
      engine.rustleGain.gain.linearRampToValueAtTime(0.11, now + 0.55);
    };

    window.addEventListener("anistix-grass-brush", handleGrassBrush);
    return () => {
      window.removeEventListener("anistix-grass-brush", handleGrassBrush);
    };
  }, [playing]);

  useEffect(() => {
    return () => {
      if (suspendTimerRef.current) clearTimeout(suspendTimerRef.current);
      const engine = engineRef.current;
      if (engine) {
        try {
          engine.noiseSource.stop();
          engine.lfoWind.stop();
          engine.lfoRustle.stop();
          void engine.ctx.close();
        } catch {
          // Ignore teardown errors if context was already closed
        }
        engineRef.current = null;
      }
    };
  }, []);

  async function toggleAudio() {
    if (suspendTimerRef.current) {
      clearTimeout(suspendTimerRef.current);
      suspendTimerRef.current = null;
    }

    if (!playing) {
      try {
        if (!engineRef.current) {
          engineRef.current = buildGardenAudioEngine();
        }
        const engine = engineRef.current;
        if (engine.ctx.state === "suspended") {
          await engine.ctx.resume();
        }
        const now = engine.ctx.currentTime;
        engine.masterGain.gain.cancelScheduledValues(now);
        engine.masterGain.gain.setValueAtTime(engine.masterGain.gain.value, now);
        engine.masterGain.gain.linearRampToValueAtTime(0.24, now + 0.6);
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
      return;
    }

    const engine = engineRef.current;
    if (engine) {
      const now = engine.ctx.currentTime;
      engine.masterGain.gain.cancelScheduledValues(now);
      engine.masterGain.gain.setValueAtTime(engine.masterGain.gain.value, now);
      engine.masterGain.gain.linearRampToValueAtTime(0, now + 0.35);
      suspendTimerRef.current = setTimeout(() => {
        if (engineRef.current && engineRef.current.ctx.state === "running") {
          void engineRef.current.ctx.suspend();
        }
      }, 380);
    }
    setPlaying(false);
  }

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-pressed={playing}
      aria-label={playing ? "Mute ambient garden breeze" : "Play ambient garden breeze"}
      title={playing ? "Garden breeze on — click to mute" : "Play ambient garden breeze"}
      className={`inline-flex size-9 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
        playing
          ? "border-as-accent bg-as-accent-soft text-as-accent"
          : "border-as-line bg-as-chrome/80 text-as-text hover:bg-as-chrome hover:text-as-text-strong"
      }`}
    >
      {playing ? (
        <svg
          viewBox="0 0 24 24"
          className="size-4 fill-none stroke-current"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="size-4 fill-none stroke-current"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" opacity="0.45" />
        </svg>
      )}
    </button>
  );
}

