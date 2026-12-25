"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const FLAME_SRC = "/footer-anistix-fire.webp";
const SOURCE_W = 2172;
const SOURCE_CROP_H = 276; // Preserves 100% of flame tips above the flat red base slab
const SAMPLE_W = 580; // Dense sampling so flames read as sculpted volumetric mass
const SAMPLE_H = 82;

const VERT_SHADER = /* glsl */ `
  attribute vec2 aHome;
  attribute vec3 aColor;
  attribute vec3 aSeed; // x: phase, y: depth (0..1), z: size/ember flag

  uniform float uTime;
  uniform vec2 uRes;
  uniform float uDpr;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vCoreBoost;

  // Multi-octave trig curl flow for silky upward flame licking
  vec2 curlFlow(vec2 p, float t) {
    float a = sin(p.x * 11.0 + t * 1.1) * cos(p.y * 8.0 - t * 1.25);
    float b = cos(p.x * 9.0 - t * 0.9) * sin(p.y * 10.5 + t * 1.45);
    float c = sin(p.x * 21.0 - p.y * 14.0 + t * 2.1) * 0.35;
    float d = cos(p.x * 18.0 + p.y * 16.0 - t * 1.8) * 0.35;
    return vec2(a + c, b + d);
  }

  void main() {
    float phase = aSeed.x * 6.28318;
    float depth = aSeed.y;
    float isEmber = step(2.0, aSeed.z);
    float sizeMul = isEmber > 0.5 ? (aSeed.z - 2.0) : aSeed.z;

    vec2 uv = aHome;

    // Headroom above the peaks so flames can breathe and lick upward freely
    float yMarginTop = 0.25;
    uv.y = yMarginTop + uv.y * (1.0 - yMarginTop);

    float heightNorm = clamp(1.0 - (uv.y - yMarginTop) / (1.0 - yMarginTop), 0.0, 1.0);
    float flameWave = pow(heightNorm, 1.35);

    // Organic flame licking motion: tips sway & stretch upward more than the rooted base
    vec2 flow = curlFlow(uv * 1.4 + vec2(phase * 0.04, -uTime * 0.08), uTime + phase * 0.12);
    uv.x += flow.x * (0.002 + flameWave * 0.011) * (0.6 + depth * 0.6);
    uv.y += flow.y * (0.002 + flameWave * 0.014) * (0.6 + depth * 0.6);
    uv.y -= flameWave * (0.008 + 0.016 * (0.5 + 0.5 * sin(uTime * 2.2 + aHome.x * 16.0 + phase * 0.35)));

    // Free-rising glowing micro-embers drifting off the hottest tips
    float emberLife = fract(uTime * (0.16 + 0.14 * aSeed.x) + aSeed.y);
    if (isEmber > 0.5) {
      uv.y -= emberLife * 0.28;
      uv.x += sin(uTime * 1.8 + phase + emberLife * 6.0) * 0.018;
    }

    vec2 clip = vec2(uv.x * 2.0 - 1.0, (1.0 - uv.y) * 2.0 - 1.0);
    gl_Position = vec4(clip, (depth - 0.5) * 0.2, 1.0);

    float basePx = clamp(uRes.x / 270.0, 2.8, 5.6) * uDpr;
    float emberShrink = isEmber > 0.5 ? (1.0 - emberLife * 0.55) : 1.0;
    gl_PointSize = basePx * (0.72 + 0.58 * depth) * sizeMul * emberShrink;

    // Saturated fiery core grading + soft white luminous tips
    float luma = dot(aColor, vec3(0.299, 0.587, 0.114));
    vec3 boosted = pow(max(aColor, vec3(0.0)), vec3(0.92)) * (0.78 + 0.55 * depth);
    vColor = mix(boosted, vec3(1.0, 0.98, 0.96), clamp(flameWave * 0.18 * smoothstep(0.35, 0.9, luma), 0.0, 0.85));
    vCoreBoost = smoothstep(0.3, 0.95, luma);

    float bottomFade = smoothstep(1.0, 0.79, aHome.y);
    float emberAlpha = isEmber > 0.5 ? sin(emberLife * 3.14159) * 0.78 : 1.0;
    vAlpha = (0.48 + 0.42 * depth) * bottomFade * emberAlpha;
  }
`;

const FRAG_SHADER = /* glsl */ `
  precision mediump float;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vCoreBoost;

  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;

    float body = smoothstep(0.5, 0.08, d);
    float nucleus = smoothstep(0.26, 0.0, d) * (0.22 + vCoreBoost * 0.32);

    vec3 col = vColor + vec3(nucleus * 0.55);
    gl_FragColor = vec4(col, body * vAlpha);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function ParticleFlameBanner() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      return;
    }

    let disposed = false;
    let rafId = 0;
    let inView = true;
    let particleCount = 0;

    let posBuffer: WebGLBuffer | null = null;
    let colBuffer: WebGLBuffer | null = null;
    let seedBuffer: WebGLBuffer | null = null;

    let width = 1;
    let height = 1;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let startTime = performance.now();

    gl.useProgram(program);
    const aHome = gl.getAttribLocation(program, "aHome");
    const aColor = gl.getAttribLocation(program, "aColor");
    const aSeed = gl.getAttribLocation(program, "aSeed");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uRes = gl.getUniformLocation(program, "uRes");
    const uDpr = gl.getUniformLocation(program, "uDpr");

    function resize() {
      const rect = wrapper!.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      gl!.viewport(0, 0, canvas!.width, canvas!.height);
    }

    function render(now: number) {
      if (disposed || !inView) return;

      gl!.clearColor(0, 0, 0, 0);
      gl!.clear(gl!.COLOR_BUFFER_BIT);
      gl!.enable(gl!.BLEND);
      gl!.blendFunc(gl!.SRC_ALPHA, gl!.ONE_MINUS_SRC_ALPHA);

      gl!.uniform1f(uTime, (now - startTime) / 1000);
      gl!.uniform2f(uRes, width, height);
      gl!.uniform1f(uDpr, dpr);

      gl!.drawArrays(gl!.POINTS, 0, particleCount);
      rafId = requestAnimationFrame(render);
    }

    function startLoop() {
      if (disposed || particleCount === 0 || !inView) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(render);
    }

    const img = new window.Image();
    img.src = FLAME_SRC;
    img.onload = () => {
      if (disposed) return;

      const off = document.createElement("canvas");
      off.width = SAMPLE_W;
      off.height = SAMPLE_H;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.drawImage(img, 0, 0, SOURCE_W, SOURCE_CROP_H, 0, 0, SAMPLE_W, SAMPLE_H);
      const data = octx.getImageData(0, 0, SAMPLE_W, SAMPLE_H).data;

      const positions: number[] = [];
      const colors: number[] = [];
      const seeds: number[] = [];

      for (let y = 0; y < SAMPLE_H; y++) {
        for (let x = 0; x < SAMPLE_W; x++) {
          const idx = (y * SAMPLE_W + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];

          if (a < 90) continue;

          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const saturation = maxC > 0 ? (maxC - minC) / maxC : 0;
          const brightness = maxC / 255;

          if (brightness < 0.22) continue;

          const isWhiteOutline = saturation < 0.16 && brightness > 0.7;
          if (isWhiteOutline && Math.random() > 0.28) continue;

          const jx = (Math.random() - 0.5) * (0.75 / SAMPLE_W);
          const jy = (Math.random() - 0.5) * (0.75 / SAMPLE_H);
          const u = x / SAMPLE_W + jx;
          const v = y / SAMPLE_H + jy;

          let cr = r / 255;
          let cg = g / 255;
          let cb = b / 255;
          if (isWhiteOutline) {
            cr = 0.85;
            cg = 0.9;
            cb = 1.0;
          } else if (cr > cb * 1.25) {
            cr = Math.min(1, cr * 1.12);
            cg = Math.min(1, cg * 0.9 + (brightness > 0.82 ? 0.16 : 0.04));
          } else if (cb > cr * 1.25) {
            cb = Math.min(1, cb * 1.15);
            cg = Math.min(1, cg * 1.14 + (brightness > 0.8 ? 0.12 : 0.02));
          }

          positions.push(u, v);
          colors.push(cr, cg, cb);
          seeds.push(
            Math.random(),
            Math.random(),
            isWhiteOutline ? 0.52 + Math.random() * 0.35 : 0.78 + Math.random() * 0.58
          );

          if (!isWhiteOutline && y < SAMPLE_H * 0.6 && Math.random() < 0.09 && saturation > 0.45) {
            positions.push(u, v);
            colors.push(Math.min(1, cr + 0.12), Math.min(1, cg + 0.12), Math.min(1, cb + 0.12));
            seeds.push(Math.random(), Math.random(), 2.0 + 0.42 + Math.random() * 0.42);
          }
        }
      }

      particleCount = positions.length / 2;
      if (particleCount === 0) return;

      posBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(aHome);
      gl.vertexAttribPointer(aHome, 2, gl.FLOAT, false, 0, 0);

      colBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, colBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(aColor);
      gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, 0, 0);

      seedBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, seedBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(seeds), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(aSeed);
      gl.vertexAttribPointer(aSeed, 3, gl.FLOAT, false, 0, 0);

      resize();
      startTime = performance.now();
      setWebglReady(true);
      startLoop();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrapper);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          startLoop();
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(wrapper);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (posBuffer) gl.deleteBuffer(posBuffer);
      if (colBuffer) gl.deleteBuffer(colBuffer);
      if (seedBuffer) gl.deleteBuffer(seedBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: `${SOURCE_W} / ${SOURCE_CROP_H + 92}` }}
    >
      {/* Subtle localized flame glow backing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 opacity-0 in-[.dark]:opacity-100"
      >
        <div className="absolute left-[14%] bottom-0 h-28 w-72 rounded-full bg-as-brand-cobalt/32 blur-[78px]" />
        <div className="absolute left-[42%] bottom-0 h-28 w-80 rounded-full bg-as-brand-red/32 blur-[82px]" />
        <div className="absolute right-[14%] bottom-0 h-28 w-72 rounded-full bg-as-brand-red/28 blur-[76px]" />
      </div>

      {/* Original flame artwork: full fallback when WebGL off, subtle blurred under-glow when active */}
      <Image
        src={FLAME_SRC}
        alt="AniStix flames"
        width={SOURCE_W}
        height={358}
        unoptimized
        className={`pointer-events-none absolute inset-x-0 bottom-0 block h-[75%] w-full select-none object-cover object-top transition-[opacity,filter] duration-500 ${
          webglReady ? "opacity-[0.18] blur-[7px] saturate-150" : "opacity-100 blur-0"
        }`}
      />

      {/* Ambient sculpted GPU particle flame sculpture */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 block h-full w-full transition-opacity duration-500 ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Soft seamless melt into the deep ink footer body */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-as-footer-bg via-as-footer-bg/55 to-transparent sm:h-14"
      />
    </div>
  );
}
