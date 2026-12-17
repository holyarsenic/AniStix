"use client";

import { useEffect, useRef } from "react";

interface FallingItem {
  x: number;
  y: number;
  vx: number;
  vy: number;
  swirlVx: number;
  swirlVy: number;
  size: number;
  rot: number;
  vRot: number;
  flip: number;
  vFlip: number;
  swayPhase: number;
  kind: "petal" | "blossom" | "leaf";
}

interface BreezeSparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
}

interface ForestMote {
  xFrac: number;
  yFrac: number;
  radius: number;
  phase: number;
  speed: number;
}

function seeded(i: number, salt: number): number {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Full-viewport seamless Forest Day / Forest Night scenic layer with
 * notched cherry-blossom petals, 5-petal flowers, tapered leaves,
 * cursor breeze wake physics, and soft stardust sparkles.
 */
export function ForestBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 1;
    let height = 1;
    let rafId = 0;
    let lastTime = performance.now();
    let paused = false;
    let lastShakeEmit = 0;
    let lastSparkEmit = 0;
    let lastSoundEmit = 0;

    const pointer = {
      x: -1,
      y: -1,
      vx: 0,
      vy: 0,
      active: false,
    };

    function spawnItem(
      initialSpread: boolean,
      customX?: number,
      customY?: number,
      forceKind?: FallingItem["kind"]
    ): FallingItem {
      const fromLeft = customX !== undefined ? customX < width * 0.5 : Math.random() < 0.52;
      const canopyX = fromLeft
        ? Math.random() * width * 0.24
        : width * (0.76 + Math.random() * 0.24);
      const roll = Math.random();
      const kind: FallingItem["kind"] =
        forceKind ?? (roll < 0.68 ? "petal" : roll < 0.84 ? "blossom" : "leaf");

      return {
        x: customX ?? (initialSpread ? Math.random() * width : canopyX),
        y: customY ?? (initialSpread ? Math.random() * height : -14 - Math.random() * 45),
        vx: (fromLeft ? 12 : -10) + (Math.random() - 0.35) * 16,
        vy: 22 + Math.random() * 24,
        swirlVx: 0,
        swirlVy: 0,
        size: kind === "blossom" ? 5.2 + Math.random() * 2.5 : 4.2 + Math.random() * 3.8,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.8,
        flip: Math.random() * Math.PI * 2,
        vFlip: 1.5 + Math.random() * 2.2,
        swayPhase: Math.random() * Math.PI * 2,
        kind,
      };
    }

    const items: FallingItem[] = [];
    const sparkles: BreezeSparkle[] = [];

    const motes: ForestMote[] = Array.from({ length: 22 }, (_, i) => ({
      xFrac: seeded(i, 11),
      yFrac: 0.2 + seeded(i, 12) * 0.68,
      radius: 1.2 + seeded(i, 13) * 1.5,
      phase: seeded(i, 14) * Math.PI * 2,
      speed: 0.4 + seeded(i, 15) * 0.45,
    }));

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 20 : 36;
      while (items.length < targetCount) {
        items.push(spawnItem(true));
      }
      if (items.length > targetCount) {
        items.length = targetCount;
      }
    }

    function drawSakuraPetal(c: CanvasRenderingContext2D, size: number, isDark: boolean) {
      // Classic notched cherry-blossom petal shape
      c.beginPath();
      c.moveTo(0, size);
      c.bezierCurveTo(-size * 0.95, size * 0.35, -size * 0.85, -size * 0.75, -size * 0.22, -size * 0.95);
      c.lineTo(0, -size * 0.62);
      c.lineTo(size * 0.22, -size * 0.95);
      c.bezierCurveTo(size * 0.85, -size * 0.75, size * 0.95, size * 0.35, 0, size);
      c.closePath();

      c.fillStyle = isDark ? "rgba(216, 180, 254, 0.85)" : "rgba(255, 255, 255, 0.95)";
      c.fill();
      c.lineWidth = 0.7;
      c.strokeStyle = isDark ? "rgba(147, 197, 253, 0.55)" : "rgba(96, 165, 250, 0.55)";
      c.stroke();
    }

    function drawSakuraBlossom(c: CanvasRenderingContext2D, size: number, isDark: boolean) {
      for (let p = 0; p < 5; p++) {
        c.save();
        c.rotate((p * Math.PI * 2) / 5);
        c.translate(0, -size * 0.58);
        c.beginPath();
        c.moveTo(0, size * 0.48);
        c.bezierCurveTo(-size * 0.45, size * 0.15, -size * 0.42, -size * 0.38, -size * 0.12, -size * 0.48);
        c.lineTo(0, -size * 0.3);
        c.lineTo(size * 0.12, -size * 0.48);
        c.bezierCurveTo(size * 0.42, -size * 0.38, size * 0.45, size * 0.15, 0, size * 0.48);
        c.closePath();
        c.fillStyle = isDark ? "rgba(196, 181, 253, 0.88)" : "rgba(239, 246, 255, 0.96)";
        c.fill();
        c.lineWidth = 0.55;
        c.strokeStyle = isDark ? "rgba(125, 211, 252, 0.45)" : "rgba(59, 130, 246, 0.42)";
        c.stroke();
        c.restore();
      }
      c.beginPath();
      c.arc(0, 0, size * 0.2, 0, Math.PI * 2);
      c.fillStyle = isDark ? "#7dd3fc" : "#60a5fa";
      c.fill();
    }

    function drawLeaf(c: CanvasRenderingContext2D, size: number, isDark: boolean) {
      c.beginPath();
      c.moveTo(-size * 1.05, 0);
      c.quadraticCurveTo(0, -size * 0.62, size * 1.05, 0);
      c.quadraticCurveTo(0, size * 0.62, -size * 1.05, 0);
      c.closePath();
      c.fillStyle = isDark ? "rgba(96, 165, 250, 0.72)" : "rgba(147, 197, 253, 0.9)";
      c.fill();
      c.beginPath();
      c.moveTo(-size * 0.8, 0);
      c.lineTo(size * 0.8, 0);
      c.lineWidth = 0.65;
      c.strokeStyle = isDark ? "rgba(186, 230, 253, 0.5)" : "rgba(37, 99, 235, 0.45)";
      c.stroke();
    }

    function drawFrame(now: number) {
      if (!ctx) return;
      const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;
      const t = now * 0.001;
      const isDark = document.documentElement.classList.contains("dark");

      ctx.clearRect(0, 0, width, height);
      pointer.vx *= 0.88;
      pointer.vy *= 0.88;

      // 1. Soft forest fireflies / sunlit motes
      for (const m of motes) {
        const mx = m.xFrac * width + Math.sin(t * m.speed + m.phase) * 14;
        const my = m.yFrac * height + Math.cos(t * m.speed * 0.8 + m.phase) * 10;
        const alpha = 0.2 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.7 + m.phase));
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, m.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? m.phase > 3.2
            ? `rgba(253, 224, 71, ${alpha * 0.8})`
            : `rgba(125, 211, 252, ${alpha})`
          : `rgba(255, 255, 255, ${alpha * 0.88})`;
        ctx.shadowColor = isDark ? "rgba(125, 211, 252, 0.85)" : "rgba(56, 189, 248, 0.45)";
        ctx.shadowBlur = isDark ? 10 : 6;
        ctx.fill();
        ctx.restore();
      }

      // 2. Soft fading stardust sparkles in cursor wake (no scratchy lines)
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vx *= 0.95;
        sp.vy *= 0.95;
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }
        const prog = sp.life / sp.maxLife;
        const alpha = Math.sin(prog * Math.PI) * 0.78;
        ctx.save();
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * (1 - prog * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(186, 230, 253, ${alpha})`
          : `rgba(56, 189, 248, ${alpha})`;
        ctx.shadowColor = isDark ? "rgba(125, 211, 252, 0.9)" : "rgba(59, 130, 246, 0.55)";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }

      // 3. Falling sakura petals, 5-petal blossoms & leaves with smooth cursor wind-wake
      const baseCount = width < 640 ? 20 : 36;
      for (let i = 0; i < items.length; i++) {
        const p = items[i];
        if (!reducedMotion) {
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist2 = dx * dx + dy * dy;
            const wake = Math.exp(-dist2 / (2 * 105 * 105));
            if (wake > 0.02) {
              p.swirlVx += (pointer.vx * 3.1 + Math.sign(dx || 1) * 44) * wake * dt * 6;
              p.swirlVy += (pointer.vy * 2.5 - 24) * wake * dt * 6;
              p.vRot += Math.sign(pointer.vx || 1) * wake * 4.5 * dt;
            }
          }

          p.swirlVx *= 0.96;
          p.swirlVy *= 0.96;

          const gust = Math.sin(t * 1.25 + p.swayPhase) * 16 + 9;
          p.x += (p.vx + gust + p.swirlVx) * dt;
          p.y += (p.vy + p.swirlVy) * dt;
          p.rot += p.vRot * dt;
          p.flip += p.vFlip * dt;

          if (p.y > height + 24 || p.x > width + 48 || p.x < -48) {
            if (i < baseCount) {
              items[i] = spawnItem(false);
            } else {
              items.splice(i, 1);
              i--;
              continue;
            }
          }
        }

        const scaleY = p.kind === "blossom"
          ? 0.72 + 0.28 * Math.abs(Math.sin(p.flip))
          : 0.44 + 0.56 * Math.abs(Math.sin(p.flip));

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, scaleY);

        if (p.kind === "petal") {
          drawSakuraPetal(ctx, p.size, isDark);
        } else if (p.kind === "blossom") {
          drawSakuraBlossom(ctx, p.size, isDark);
        } else {
          drawLeaf(ctx, p.size, isDark);
        }

        ctx.restore();
      }
    }

    const handlePause = (event: Event) => {
      paused = Boolean((event as CustomEvent<{ paused?: boolean }>).detail?.paused);
      lastTime = performance.now();
    };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX;
      const ny = e.clientY;
      const dx = pointer.active ? nx - pointer.x : 0;
      const dy = pointer.active ? ny - pointer.y : 0;
      pointer.vx = Math.max(-55, Math.min(55, dx));
      pointer.vy = Math.max(-55, Math.min(55, dy));
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;

      const speed = Math.hypot(dx, dy);
      const now = performance.now();

      // Emit soft fading stardust sparkles instead of lines when sweeping cursor
      if (speed > 6 && now - lastSparkEmit > 45 && sparkles.length < 28) {
        lastSparkEmit = now;
        sparkles.push({
          x: nx + (Math.random() - 0.5) * 18,
          y: ny + (Math.random() - 0.5) * 18,
          vx: pointer.vx * 1.4 + (Math.random() - 0.5) * 20,
          vy: pointer.vy * 1.2 - 12,
          r: 1.4 + Math.random() * 1.6,
          life: 0,
          maxLife: 0.75 + Math.random() * 0.35,
        });
      }

      // Gently swell wind rustle audio when sweeping through canopy/leaves
      if (speed > 6 && now - lastSoundEmit > 160 && ny < height * 0.72) {
        lastSoundEmit = now;
        window.dispatchEvent(
          new CustomEvent("anistix-grass-brush", {
            detail: { intensity: Math.min(0.85, speed / 34) },
          })
        );
      }

      // Shake loose 3 crisp sakura petals/blossoms when sweeping over upper-left or upper-right painted trees
      const inCanopy =
        ny < height * 0.34 && (nx < width * 0.24 || nx > width * 0.76);
      if (inCanopy && speed > 5 && now - lastShakeEmit > 220 && items.length < 58) {
        lastShakeEmit = now;
        for (let k = 0; k < 3; k++) {
          items.push(
            spawnItem(
              false,
              nx + (Math.random() - 0.5) * 44,
              ny + (Math.random() - 0.5) * 24,
              k === 0 ? "blossom" : "petal"
            )
          );
        }
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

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
    window.addEventListener("anistix-meadow-pause", handlePause);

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
      window.removeEventListener("anistix-meadow-pause", handlePause);
    };
  }, []);

  return (
    <>
      {/* Fixed full-viewport Day & Night Forest scenic background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-as-canvas"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/garden/forest-day.webp"
          alt=""
          className="h-full w-full object-cover object-top dark:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/garden/forest-night.webp"
          alt=""
          className="hidden h-full w-full object-cover object-top dark:block"
        />
      </div>

      {/* Live 60fps notched sakura petals, 5-petal blossoms, leaves & stardust wake */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
      />
    </>
  );
}
