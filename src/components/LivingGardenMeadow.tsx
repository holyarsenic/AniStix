"use client";

import { useEffect, useRef } from "react";

interface Blade {
  xNorm: number;
  height: number;
  width: number;
  baseCurve: number;
  phase: number;
  layer: 0 | 1 | 2;
  springPos: number;
  springVel: number;
}

interface Butterfly {
  baseXNorm: number;
  baseYNorm: number;
  rangeX: number;
  rangeY: number;
  scale: number;
  phase: number;
  flapSpeed: number;
  flightSpeed: number;
  gold?: boolean;
}

interface Mote {
  xNorm: number;
  yNorm: number;
  radius: number;
  phase: number;
  speed: number;
}

interface WindStream {
  x: number;
  y: number;
  vx: number;
  life: number;
  maxLife: number;
}

function seeded(i: number, salt: number): number {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

// Clump blades into natural botanical tufts so foreground grass emerges organically from the painted meadow
function createTuftedBlades(tufts: number): Blade[] {
  const result: Blade[] = [];
  for (let t = 0; t < tufts; t++) {
    const center = (t + 0.25 + seeded(t, 1) * 0.5) / tufts;
    const bladesInTuft = 3 + (t % 2);
    for (let b = 0; b < bladesInTuft; b++) {
      const idx = t * 4 + b;
      const r1 = seeded(idx, 2);
      const r2 = seeded(idx, 3);
      const layer = (b % 3) as 0 | 1 | 2;
      result.push({
        xNorm: Math.max(0, Math.min(1, center + (r1 - 0.5) * 0.012)),
        height: layer === 0 ? 78 + r2 * 44 : layer === 1 ? 58 + r2 * 36 : 42 + r2 * 28,
        width: layer === 0 ? 6.5 : layer === 1 ? 5.2 : 4.2,
        baseCurve: (b - (bladesInTuft - 1) * 0.5) * 9 + (r1 - 0.5) * 8,
        phase: r2 * Math.PI * 2,
        layer,
        springPos: 0,
        springVel: 0,
      });
    }
  }
  return result;
}

const BUTTERFLIES: Butterfly[] = [
  { baseXNorm: 0.22, baseYNorm: 0.24, rangeX: 52, rangeY: 16, scale: 0.95, phase: 0.3, flapSpeed: 9.8, flightSpeed: 0.52 },
  { baseXNorm: 0.68, baseYNorm: 0.2, rangeX: 56, rangeY: 15, scale: 0.88, phase: 2.2, flapSpeed: 10.9, flightSpeed: 0.46 },
  { baseXNorm: 0.46, baseYNorm: 0.16, rangeX: 44, rangeY: 14, scale: 0.78, phase: 4.1, flapSpeed: 11.6, flightSpeed: 0.58 },
];

const BLOOM_BUTTERFLIES: Butterfly[] = [
  { baseXNorm: 0.12, baseYNorm: 0.22, rangeX: 58, rangeY: 22, scale: 1.0, phase: 0.9, flapSpeed: 11.2, flightSpeed: 0.65, gold: true },
  { baseXNorm: 0.34, baseYNorm: 0.18, rangeX: 62, rangeY: 20, scale: 0.92, phase: 1.7, flapSpeed: 10.4, flightSpeed: 0.58 },
  { baseXNorm: 0.53, baseYNorm: 0.22, rangeX: 54, rangeY: 24, scale: 0.98, phase: 3.1, flapSpeed: 11.8, flightSpeed: 0.62, gold: true },
  { baseXNorm: 0.81, baseYNorm: 0.2, rangeX: 50, rangeY: 20, scale: 0.9, phase: 4.7, flapSpeed: 10.6, flightSpeed: 0.6 },
  { baseXNorm: 0.9, baseYNorm: 0.28, rangeX: 40, rangeY: 16, scale: 0.82, phase: 2.8, flapSpeed: 12.1, flightSpeed: 0.7, gold: true },
];

const MOTES: Mote[] = Array.from({ length: 16 }, (_, i) => ({
  xNorm: seeded(i, 10),
  yNorm: 0.15 + seeded(i, 11) * 0.58,
  radius: 1.4 + seeded(i, 12) * 1.4,
  phase: seeded(i, 13) * Math.PI * 2,
  speed: 0.45 + seeded(i, 14) * 0.45,
}));

/**
 * Layers the lush painterly Day/Night meadow image behind a 60fps interactive
 * grass-tuft & butterfly canvas with fluid cursor-flow wind physics and rustle sound.
 */
export function LivingGardenMeadow() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let lastTime = performance.now();
    let lastSoundEmit = 0;
    let lastStreamEmit = 0;
    let bloomUntil = 0;
    let paused = false;
    let unlocked100 = Number(localStorage.getItem("anistix-mascot-taps") || "0") >= 100;

    const handleMeadowPause = (event: Event) => {
      paused = Boolean((event as CustomEvent<{ paused?: boolean }>).detail?.paused);
      lastTime = performance.now();
    };

    const handleTapChange = () => {
      unlocked100 = Number(localStorage.getItem("anistix-mascot-taps") || "0") >= 100;
    };

    const handleGardenBloom = () => {
      unlocked100 = true;
      bloomUntil = performance.now() + 10000;
    };

    const blades = createTuftedBlades(96);
    const streams: WindStream[] = [];

    const pointer = {
      x: -1,
      y: -1,
      vx: 0,
      smoothVx: 0,
      active: false,
    };

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawButterfly(
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      heading: number,
      flap: number,
      scale: number,
      isDark: boolean,
      gold = false,
      opacity = 1
    ) {
      c.save();
      c.globalAlpha = opacity;
      c.translate(x, y);
      c.rotate(heading);
      c.scale(scale, scale);

      const wingOpen = 0.28 + 0.72 * Math.abs(Math.sin(flap));
      c.shadowColor = gold
        ? "rgba(250, 204, 21, 0.85)"
        : isDark
          ? "rgba(125, 211, 252, 0.9)"
          : "rgba(37, 99, 235, 0.35)";
      c.shadowBlur = isDark || gold ? 12 : 5;

      const fill = gold
        ? "rgba(254, 240, 138, 0.96)"
        : isDark
          ? "rgba(186, 230, 253, 0.96)"
          : "rgba(239, 246, 255, 0.96)";
      const stroke = gold ? "#eab308" : isDark ? "#38bdf8" : "#2563eb";

      for (const dir of [-1, 1]) {
        c.save();
        c.scale(dir * wingOpen, 1);

        c.beginPath();
        c.moveTo(0, 0);
        c.bezierCurveTo(5.5, -10.5, 14, -7.5, 11.5, -1);
        c.bezierCurveTo(9.5, 3, 3.5, 2.2, 0, 1);
        c.closePath();
        c.fillStyle = fill;
        c.fill();
        c.lineWidth = 1;
        c.strokeStyle = stroke;
        c.stroke();

        c.beginPath();
        c.moveTo(0, 1);
        c.bezierCurveTo(4.5, 3, 10.5, 7.5, 6.5, 10.5);
        c.bezierCurveTo(3, 11, 1, 6, 0, 2);
        c.closePath();
        c.fillStyle = fill;
        c.fill();
        c.stroke();

        c.restore();
      }

      c.beginPath();
      c.moveTo(0, -3.5);
      c.lineTo(0, 5);
      c.lineWidth = 1.4;
      c.lineCap = "round";
      c.strokeStyle = isDark ? "#0f172a" : "#1e3a8a";
      c.stroke();

      c.restore();
    }

    function drawFrame(now: number) {
      if (!ctx) return;
      const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;
      const t = now * 0.001;
      const isDark = document.documentElement.classList.contains("dark");

      ctx.clearRect(0, 0, width, height);

      pointer.smoothVx += (pointer.vx - pointer.smoothVx) * 0.22;
      pointer.vx *= 0.85;

      // Soft translucent gradients matching the painted meadow behind so foreground tufts blend organically
      const layerGrads = isDark
        ? [
            (() => {
              const g = ctx.createLinearGradient(0, height - 122, 0, height);
              g.addColorStop(0, "rgba(96, 165, 250, 0.72)");
              g.addColorStop(0.5, "rgba(29, 78, 216, 0.85)");
              g.addColorStop(1, "rgba(10, 26, 68, 0.92)");
              return g;
            })(),
            (() => {
              const g = ctx.createLinearGradient(0, height - 96, 0, height);
              g.addColorStop(0, "rgba(147, 197, 253, 0.76)");
              g.addColorStop(0.5, "rgba(37, 99, 235, 0.88)");
              g.addColorStop(1, "rgba(13, 33, 88, 0.95)");
              return g;
            })(),
            (() => {
              const g = ctx.createLinearGradient(0, height - 72, 0, height);
              g.addColorStop(0, "rgba(186, 230, 253, 0.78)");
              g.addColorStop(0.5, "rgba(59, 130, 246, 0.88)");
              g.addColorStop(1, "rgba(15, 39, 100, 0.96)");
              return g;
            })(),
          ]
        : [
            (() => {
              const g = ctx.createLinearGradient(0, height - 122, 0, height);
              g.addColorStop(0, "rgba(147, 197, 253, 0.74)");
              g.addColorStop(0.5, "rgba(59, 130, 246, 0.84)");
              g.addColorStop(1, "rgba(23, 56, 158, 0.92)");
              return g;
            })(),
            (() => {
              const g = ctx.createLinearGradient(0, height - 96, 0, height);
              g.addColorStop(0, "rgba(96, 165, 250, 0.78)");
              g.addColorStop(0.5, "rgba(37, 99, 235, 0.88)");
              g.addColorStop(1, "rgba(20, 48, 132, 0.95)");
              return g;
            })(),
            (() => {
              const g = ctx.createLinearGradient(0, height - 72, 0, height);
              g.addColorStop(0, "rgba(56, 189, 248, 0.72)");
              g.addColorStop(0.5, "rgba(29, 78, 216, 0.86)");
              g.addColorStop(1, "rgba(17, 36, 94, 0.95)");
              return g;
            })(),
          ];

      const bladeStep = width < 640 ? 2 : 1;

      for (const layer of [0, 1, 2] as const) {
        ctx.fillStyle = layerGrads[layer];

        for (let i = 0; i < blades.length; i += bladeStep) {
          const b = blades[i];
          if (b.layer !== layer) continue;
          const x = b.xNorm * width;

          // Smooth rolling multi-harmonic wind wave
          const wind =
            Math.sin(b.xNorm * 8.5 - t * 1.55 + b.phase * 0.25) * 11 +
            Math.sin(b.xNorm * 19 - t * 2.35) * 4 +
            5;

          if (!reducedMotion) {
            // Wide Gaussian cursor wake for fluid flow across neighbors
            if (pointer.active) {
              const dx = x - pointer.x;
              const dy = height - b.height * 0.5 - pointer.y;
              const dist2 = dx * dx + dy * dy * 1.4;
              const wake = Math.exp(-dist2 / (2 * 74 * 74));
              if (wake > 0.01) {
                const flowPush = pointer.smoothVx * 2.1 + Math.sign(dx || 1) * 14;
                b.springVel += flowPush * wake * dt * 15;
              }
            }

            const stiffness = 105;
            const damping = 7.8;
            const accel = -stiffness * b.springPos - damping * b.springVel;
            b.springVel += accel * dt;
            b.springPos = Math.max(-52, Math.min(52, b.springPos + b.springVel * dt));
          }

          const totalBend = b.baseCurve + wind + b.springPos;
          const tipX = x + totalBend;
          const tipY = height - b.height;
          const ctrlX = x + totalBend * 0.36;
          const ctrlY = height - b.height * 0.56;
          const hw = b.width * 0.5;

          ctx.beginPath();
          ctx.moveTo(x - hw, height);
          ctx.quadraticCurveTo(ctrlX - hw * 0.25, ctrlY, tipX, tipY);
          ctx.quadraticCurveTo(ctrlX + hw * 0.25, ctrlY, x + hw, height);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Subtle translucent air-flow wisps when sweeping cursor swiftly through the grass
      for (let i = streams.length - 1; i >= 0; i--) {
        const s = streams[i];
        s.x += s.vx * dt;
        s.life += dt;
        if (s.life >= s.maxLife) {
          streams.splice(i, 1);
          continue;
        }
        const progress = s.life / s.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.34;
        const len = 34 * (1 - progress * 0.35);
        const dir = Math.sign(s.vx || 1);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(s.x - dir * len, s.y);
        ctx.quadraticCurveTo(s.x, s.y - 6, s.x + dir * len, s.y + 2);
        ctx.strokeStyle = isDark
          ? `rgba(186, 230, 253, ${alpha})`
          : `rgba(255, 255, 255, ${alpha * 1.4})`;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.restore();
      }

      // Floating luminous motes (brighter during Garden Bloom)
      const bloomRemaining = Math.max(0, (bloomUntil - now) / 1000);
      const bloomIntensity = bloomRemaining > 0 ? Math.min(1, bloomRemaining / 1.5) : 0;

      for (const m of MOTES) {
        const mx = m.xNorm * width + Math.sin(t * m.speed + m.phase) * 12;
        const my = m.yNorm * height + Math.cos(t * m.speed * 0.8 + m.phase) * 8;
        const alpha = Math.min(
          1,
          (0.2 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.85 + m.phase))) * (1 + bloomIntensity * 0.55)
        );
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, m.radius * (1 + bloomIntensity * 0.35), 0, Math.PI * 2);
        ctx.fillStyle =
          bloomIntensity > 0.2 && m.phase > 3
            ? `rgba(253, 224, 71, ${alpha})`
            : isDark
              ? `rgba(125, 211, 252, ${alpha})`
              : `rgba(56, 189, 248, ${alpha * 0.65})`;
        ctx.shadowColor = isDark ? "rgba(125, 211, 252, 0.9)" : "rgba(56, 189, 248, 0.5)";
        ctx.shadowBlur = isDark ? 10 : 6;
        ctx.fill();
        ctx.restore();
      }

      // Fluttering butterflies (+ persistent golden pair & bloom surge on 100-tap unlock)
      const activeButterflies =
        bloomIntensity > 0
          ? [...BUTTERFLIES, ...BLOOM_BUTTERFLIES]
          : unlocked100
            ? [...BUTTERFLIES, BLOOM_BUTTERFLIES[0], BLOOM_BUTTERFLIES[2]]
            : BUTTERFLIES;

      for (const bf of activeButterflies) {
        if (width < 640 && bf.baseXNorm > 0.4 && bf.baseXNorm < 0.6) continue;
        const angle = t * bf.flightSpeed + bf.phase;
        let bx = bf.baseXNorm * width + Math.sin(angle) * bf.rangeX;
        let by = bf.baseYNorm * height + Math.sin(angle * 1.6 + 0.5) * bf.rangeY;
        if (pointer.active && pointer.x >= 0) {
          const dx = bx - pointer.x;
          const dy = by - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < 105 && d > 1) {
            const flee = (1 - d / 105) * 28;
            bx += (dx / d) * flee;
            by += (dy / d) * flee * 0.55;
          }
        }
        const isBonusOnly = BUTTERFLIES.indexOf(bf) === -1;
        const isPermanentGold = unlocked100 && (bf === BLOOM_BUTTERFLIES[0] || bf === BLOOM_BUTTERFLIES[2]);
        const opacity = isBonusOnly && !isPermanentGold ? bloomIntensity : 1;
        drawButterfly(
          ctx,
          bx,
          by,
          Math.cos(angle) * 0.22,
          t * bf.flapSpeed + bf.phase,
          bf.scale,
          isDark,
          Boolean(bf.gold),
          opacity
        );
      }
    }

    function handlePointerMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top - 24 &&
        e.clientY <= rect.bottom + 12;

      if (!inside) {
        pointer.active = false;
        return;
      }

      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      const dx = pointer.active ? nx - pointer.x : 0;
      pointer.vx = Math.max(-48, Math.min(48, dx));
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;

      const speed = Math.abs(dx);
      const now = performance.now();
      if (speed > 6 && now - lastStreamEmit > 90 && streams.length < 10) {
        lastStreamEmit = now;
        streams.push({
          x: nx,
          y: Math.max(24, Math.min(height - 24, ny)),
          vx: Math.sign(dx) * Math.min(180, 75 + speed * 3.2),
          life: 0,
          maxLife: 0.55,
        });
      }

      if (speed > 4 && now - lastSoundEmit > 130) {
        lastSoundEmit = now;
        window.dispatchEvent(
          new CustomEvent("anistix-grass-brush", {
            detail: { intensity: Math.min(1, speed / 28) },
          })
        );
      }
    }

    function handlePointerLeave() {
      pointer.active = false;
      pointer.vx = 0;
    }

    resize();
    drawFrame(lastTime);

    const observer = new MutationObserver(() => {
      if (reducedMotion) drawFrame(performance.now());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("anistix-garden-bloom", handleGardenBloom);
    window.addEventListener("anistix-mascot-taps-change", handleTapChange);
    window.addEventListener("anistix-meadow-pause", handleMeadowPause);

    if (!reducedMotion) {
      const loop = (now: number) => {
        if (!paused) {
          drawFrame(now);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("anistix-garden-bloom", handleGardenBloom);
      window.removeEventListener("anistix-mascot-taps-change", handleTapChange);
      window.removeEventListener("anistix-meadow-pause", handleMeadowPause);
    };
  }, []);

  return (
    <div className="relative mt-auto w-full select-none overflow-hidden">
      {/* Lush painterly Day & Night meadow strip behind the animated grass */}
      <div aria-hidden="true" className="pointer-events-none relative w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/garden/meadow-day.webp"
          alt=""
          className="as-animate-meadow block h-36 w-full object-cover object-bottom sm:h-44 lg:h-48 dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/garden/meadow-night.webp"
          alt=""
          className="as-animate-meadow hidden h-36 w-full object-cover object-bottom sm:h-44 lg:h-48 dark:block"
        />
      </div>

      {/* Foreground 60fps interactive grass tufts, breeze streamlines & butterflies */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 w-full sm:h-52 lg:h-56"
      />

      {/* Centered frosted-glass license badge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center px-4">
        <span
          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-xs font-medium text-white shadow-md backdrop-blur-md"
          style={{ backgroundColor: "var(--as-pill-glass)" }}
        >
          <span>Open Source</span>
          <span aria-hidden="true" className="opacity-65">
            ·
          </span>
          <span>MIT License</span>
        </span>
      </div>
    </div>
  );
}
