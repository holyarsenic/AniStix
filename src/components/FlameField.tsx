"use client";

import { useEffect, useRef } from "react";

type FlameVariant = "hero" | "footer";

const FLAME_SRC = "/footer-anistix-fire.webp";
const SOURCE_W = 2172;
const SOURCE_CROP_H = 276;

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

  vec2 curlFlow(vec2 p, float t) {
    float a = sin(p.x * 11.0 + t * 1.15) * cos(p.y * 9.0 - t * 1.2);
    float b = cos(p.x * 9.5 - t * 0.95) * sin(p.y * 11.0 + t * 1.35);
    float c = sin(p.x * 19.0 - p.y * 13.0 + t * 1.9) * 0.35;
    float d = cos(p.x * 17.0 + p.y * 15.0 - t * 1.65) * 0.35;
    return vec2(a + c, b + d);
  }

  void main() {
    float phase = aSeed.x * 6.28318;
    float depth = aSeed.y;
    float isEmber = step(2.0, aSeed.z);
    float sizeMul = isEmber > 0.5 ? (aSeed.z - 2.0) : aSeed.z;

    vec2 uv = aHome;

    float heightNorm = clamp(1.0 - uv.y, 0.0, 1.0);
    float flameWave = pow(heightNorm, 1.25);

    vec2 flow = curlFlow(uv * 1.6 + vec2(phase * 0.04, -uTime * 0.09), uTime + phase * 0.14);
    uv.x += flow.x * (0.002 + flameWave * 0.011) * (0.6 + depth * 0.55);
    uv.y += flow.y * (0.002 + flameWave * 0.013) * (0.6 + depth * 0.55);
    uv.y -= flameWave * (0.006 + 0.014 * (0.5 + 0.5 * sin(uTime * 2.1 + uv.x * 12.0 + phase * 0.4)));

    float emberLife = fract(uTime * (0.15 + 0.12 * aSeed.x) + aSeed.y);
    if (isEmber > 0.5) {
      uv.y -= emberLife * 0.22;
      uv.x += sin(uTime * 1.7 + phase + emberLife * 5.0) * 0.014;
    }

    vec2 clip = vec2(uv.x * 2.0 - 1.0, (1.0 - uv.y) * 2.0 - 1.0);
    gl_Position = vec4(clip, (depth - 0.5) * 0.2, 1.0);

    float basePx = clamp(uRes.x / 310.0, 2.4, 4.9) * uDpr;
    float emberShrink = isEmber > 0.5 ? (1.0 - emberLife * 0.55) : 1.0;
    gl_PointSize = basePx * (0.7 + 0.58 * depth) * sizeMul * emberShrink;

    float luma = dot(aColor, vec3(0.299, 0.587, 0.114));
    vec3 boosted = pow(max(aColor, vec3(0.0)), vec3(0.92)) * (0.78 + 0.55 * depth);
    vColor = mix(boosted, vec3(1.0, 0.98, 0.96), clamp(flameWave * 0.14 * smoothstep(0.35, 0.9, luma), 0.0, 0.85));
    vCoreBoost = smoothstep(0.3, 0.95, luma);

    float innerFade = smoothstep(0.42, 0.24, aHome.x) + smoothstep(0.58, 0.76, aHome.x);
    float bottomFade = smoothstep(1.0, 0.82, aHome.y);
    float emberAlpha = isEmber > 0.5 ? sin(emberLife * 3.14159) * 0.75 : 1.0;
    vAlpha = (0.48 + 0.42 * depth) * clamp(innerFade, 0.0, 1.0) * bottomFade * emberAlpha;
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
    float nucleus = smoothstep(0.26, 0.0, d) * (0.22 + vCoreBoost * 0.3);

    vec3 col = vColor + vec3(nucleus * 0.52);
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

export function FlameField({ variant }: { variant: FlameVariant }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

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

    const isHero = variant === "hero";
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
      const rect = parent!.getBoundingClientRect();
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

      const sampleW = isHero ? 165 : 135;
      const sampleH = isHero ? 62 : 52;
      const srcSliceW = Math.floor(SOURCE_W * 0.28);

      const off = document.createElement("canvas");
      off.width = sampleW;
      off.height = sampleH;
      const octx = off.getContext("2d");
      if (!octx) return;

      const positions: number[] = [];
      const colors: number[] = [];
      const seeds: number[] = [];

      const sides: Array<{ side: "left" | "right"; srcX: number }> = [
        { side: "left", srcX: 0 },
        { side: "right", srcX: SOURCE_W - srcSliceW },
      ];

      for (const { side, srcX } of sides) {
        octx.clearRect(0, 0, sampleW, sampleH);
        octx.drawImage(img, srcX, 0, srcSliceW, SOURCE_CROP_H, 0, 0, sampleW, sampleH);
        const data = octx.getImageData(0, 0, sampleW, sampleH).data;

        for (let y = 0; y < sampleH; y++) {
          for (let x = 0; x < sampleW; x++) {
            const idx = (y * sampleW + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const a = data[idx + 3];

            if (a < 95) continue;

            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            const saturation = maxC > 0 ? (maxC - minC) / maxC : 0;
            const brightness = maxC / 255;

            if (brightness < 0.22) continue;
            const isWhiteOutline = saturation < 0.16 && brightness > 0.7;
            if (isWhiteOutline && Math.random() > 0.22) continue;

            const localX = (x + (Math.random() - 0.5) * 0.75) / sampleW;
            const localY = (y + (Math.random() - 0.5) * 0.75) / sampleH;

            const spanX = isHero ? 0.31 : 0.3;
            const spanY = isHero ? 0.44 : 0.64;
            const u = side === "left" ? localX * spanX : 1 - spanX + localX * spanX;
            const v = 1 - spanY + localY * spanY;

            let cr: number;
            let cg: number;
            let cb: number;
            const shade = 0.58 + brightness * 0.55;
            if (side === "left") {
              cr = Math.min(1, 0.96 * shade + (isWhiteOutline ? 0.04 : 0));
              cg = Math.min(1, (isWhiteOutline ? 0.72 : 0.18 + brightness * 0.22) * shade);
              cb = Math.min(1, (isWhiteOutline ? 0.76 : 0.16) * shade);
            } else {
              cr = Math.min(1, (isWhiteOutline ? 0.7 : 0.1) * shade);
              cg = Math.min(1, (isWhiteOutline ? 0.88 : 0.42 + brightness * 0.32) * shade);
              cb = Math.min(1, 1.0 * shade);
            }

            positions.push(u, v);
            colors.push(cr, cg, cb);
            seeds.push(
              Math.random(),
              Math.random(),
              isWhiteOutline ? 0.48 + Math.random() * 0.32 : 0.72 + Math.random() * 0.55
            );

            if (!isWhiteOutline && y < sampleH * 0.58 && Math.random() < 0.08 && saturation > 0.35) {
              positions.push(u, v);
              colors.push(Math.min(1, cr + 0.14), Math.min(1, cg + 0.14), Math.min(1, cb + 0.14));
              seeds.push(Math.random(), Math.random(), 2.0 + 0.4 + Math.random() * 0.4);
            }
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
      startLoop();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);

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
    intersectionObserver.observe(parent);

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
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] hidden h-full w-full sm:block"
    />
  );
}
