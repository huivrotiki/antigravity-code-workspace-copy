"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Colors } from "@/lib/types";
import { DEFAULT_COLORS, DEFAULT_NOISE } from "@/lib/constants";

// ── GLSL Shaders (ported 1:1 from _old/main.js L744-844) ──

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2  uRes;
  uniform vec2  uMouse;
  uniform float uNoiseVal;
  uniform vec3  uBgColor;
  uniform vec3  uLightColor;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.7928429140016 - 0.8537347209531 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.xxx * 2.0;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0/7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 105.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  float fbm(vec3 p) {
    return snoise(p) * 0.52
      + snoise(p * 2.03 + vec3(3.1, 0.4, 1.7)) * 0.26
      + snoise(p * 4.15 - vec3(0.3, 2.1, 0.8)) * 0.13
      + snoise(p * 8.2 + vec3(1.4, 3.2, 0.5)) * 0.06;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= uRes.x / uRes.y;

    vec2 m = uMouse * 2.0 - 1.0;
    m.x *= uRes.x / uRes.y;
    float md = length(p - m);
    vec2 mdir = md > 0.0 ? normalize(p - m) : vec2(0.0);
    float pull = exp(-md * 1.7) * 0.30;
    p -= mdir * pull;

    float t = uTime * 0.10;
    vec2 q = p - vec2(0.02, 0.02);
    float a = atan(q.y, q.x);
    float r = length(q);
    float n = fbm(vec3(q * 1.15, t));

    float contour = 0.55
      + sin(a + 0.55) * 0.11
      + cos(a * 2.25 - 0.8) * 0.08
      + sin(a * 4.8 + t * 0.35) * 0.04
      + n * 0.25;

    float mask = smoothstep(contour + 0.22, contour - 0.015, r);
    float halo = smoothstep(contour + 0.52, contour + 0.02, r) * 0.45;

    vec3 bg    = uBgColor;
    vec3 light = uLightColor;
    vec3 silver = light * 1.2;
    vec3 dark   = mix(bg, light, 0.15);
    vec3 shadow = mix(bg, light, 0.1);

    float topGlow = smoothstep(0.72, -0.76, q.y + q.x * 0.25 + n * 0.35);
    float sideMix = smoothstep(-0.9, 0.9, q.x + n * 0.22);
    float lowShad = smoothstep(-0.15, 1.05, -q.x * 0.48 + q.y * 0.82 + n * 0.25);

    vec3 orb = mix(dark, silver, sideMix);
    orb = mix(orb, light, topGlow * 0.95);
    orb = mix(orb, shadow, lowShad * 0.48);

    // Bright core
    float core = smoothstep(0.4, 0.0, r);
    orb += vec3(0.5) * core;

    // Deep vortex at mouse
    float vortex = smoothstep(0.01, 0.25, md);
    orb = mix(vec3(0.0), orb, vortex * 0.9 + 0.1);

    vec3 final_color = mix(bg, orb, mask);
    final_color += vec3(0.22) * halo;

    // Film grain
    float grain = fract(sin(dot(uv + fract(uTime * 0.55), vec2(127.1, 311.7))) * 43758.5453);
    final_color += (grain - 0.5) * uNoiseVal;

    gl_FragColor = vec4(clamp(final_color, 0.0, 1.0), 1.0);
  }
`;

// ── OrbMesh: The fullscreen quad with shader material ──

interface OrbMeshProps {
  bgColor: string;
  orbColor: string;
  noise: number;
}

function OrbMesh({ bgColor, orbColor, noise }: OrbMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();

  // Target mouse (lerped in useFrame)
  const targetMouse = useRef(new THREE.Vector2(0.5, 0.5));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uNoiseVal: { value: noise },
      uBgColor: { value: new THREE.Color(bgColor) },
      uLightColor: { value: new THREE.Color(orbColor) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [], // Intentionally empty — we update uniforms imperatively
  );

  // Update reactive uniforms when props change (admin color picker)
  useEffect(() => {
    uniforms.uBgColor.value.set(bgColor);
  }, [bgColor, uniforms]);

  useEffect(() => {
    uniforms.uLightColor.value.set(orbColor);
  }, [orbColor, uniforms]);

  useEffect(() => {
    uniforms.uNoiseVal.value = noise;
  }, [noise, uniforms]);

  useEffect(() => {
    uniforms.uRes.value.set(size.width, size.height);
  }, [size, uniforms]);

  // Mouse tracking
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      targetMouse.current.set(
        e.clientX / window.innerWidth,
        1 - e.clientY / window.innerHeight,
      );
    };
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) {
        targetMouse.current.set(
          e.touches[0].clientX / window.innerWidth,
          1 - e.touches[0].clientY / window.innerHeight,
        );
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  // Animation loop — runs every frame via R3F
  useFrame((state) => {
    uniforms.uTime.value = state.clock.getElapsedTime();
    // Smooth mouse lerp (0.07 = same feel as original)
    uniforms.uMouse.value.lerp(targetMouse.current, 0.07);
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

// ── OrbCanvas: R3F Canvas with orthographic camera ──

interface OrbCanvasProps {
  colors?: Colors;
  noise?: number;
}

function OrbCanvas({ colors, noise }: OrbCanvasProps) {
  const bgColor = colors?.bg || DEFAULT_COLORS.bg;
  const orbColor = colors?.orb || DEFAULT_COLORS.orb;
  const noiseVal = noise ?? DEFAULT_NOISE;

  return (
    <Canvas
      orthographic
      camera={{ left: -1, right: 1, top: 1, bottom: -1, near: 0, far: 1 }}
      gl={{
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      }}
      dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 1.5)}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <OrbMesh bgColor={bgColor} orbColor={orbColor} noise={noiseVal} />
    </Canvas>
  );
}

export default OrbCanvas;
