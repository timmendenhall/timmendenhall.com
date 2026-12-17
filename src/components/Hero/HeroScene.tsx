'use client';

import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* Ashima Arts 3D simplex noise (MIT). */
const noise = /* glsl */ `
vec3 mod289(vec3 x){return x - floor(x * (1.0 / 289.0)) * 289.0;}
vec4 mod289(vec4 x){return x - floor(x * (1.0 / 289.0)) * 289.0;}
vec4 permute(vec4 x){return mod289(((x * 34.0) + 1.0) * x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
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
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

const vertexShader = /* glsl */ `
uniform float uTime;
uniform vec2 uPointer;
uniform float uPixelRatio;
uniform float uSize;
attribute float aRandom;
varying float vNoise;
varying float vFacing;
${noise}
void main() {
  vec3 dir = normalize(position);
  float n1 = snoise(dir * 1.3 + vec3(uTime * 0.11));
  float n2 = snoise(dir * 3.4 - vec3(uTime * 0.07));
  float disp = n1 * 0.26 + n2 * 0.07;

  // Direction in world space, so the pointer bulge stays put while the sphere turns.
  vec3 worldDir = normalize((modelMatrix * vec4(dir, 0.0)).xyz);
  vec3 target = normalize(vec3(uPointer * 1.1, 1.0));
  float pull = smoothstep(0.85, 0.0, distance(worldDir, target));

  vec3 pos = dir * (1.0 + disp + pull * 0.18 + aRandom * 0.015);
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixelRatio * (0.55 + aRandom * 0.9) / -mv.z;

  vNoise = disp + pull * 0.25;
  vFacing = smoothstep(-1.0, 1.0, worldDir.z);
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
varying float vNoise;
varying float vFacing;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float alpha = smoothstep(0.5, 0.05, d);
  vec3 color = mix(uColorA, uColorB, smoothstep(-0.2, 0.35, vNoise));
  gl_FragColor = vec4(color, alpha * (0.18 + 0.82 * vFacing));
}
`;

const fibonacciSphere = (count: number) => {
    const positions = new Float32Array(count * 3);
    const random = new Float32Array(count);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const theta = golden * i;
        positions[i * 3] = Math.cos(theta) * r;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = Math.sin(theta) * r;
        random[i] = Math.random();
    }
    return { positions, random };
};

const Orb = ({ count, animate }: { count: number; animate: boolean }) => {
    const points = useRef<THREE.Points>(null);
    const core = useRef<THREE.LineSegments>(null);
    const material = useRef<THREE.ShaderMaterial>(null);

    const geometry = useMemo(() => {
        const { positions, random } = fibonacciSphere(count);
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        g.setAttribute('aRandom', new THREE.BufferAttribute(random, 1));
        return g;
    }, [count]);

    const coreGeometry = useMemo(
        () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.52, 1)),
        [],
    );

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uPointer: { value: new THREE.Vector2() },
            uPixelRatio: { value: 1 },
            uSize: { value: 34 },
            uColorA: { value: new THREE.Color('#6f6a78') },
            uColorB: { value: new THREE.Color('#f1d3a3') },
        }),
        [],
    );

    useEffect(
        () => () => {
            geometry.dispose();
            coreGeometry.dispose();
        },
        [geometry, coreGeometry],
    );

    useFrame((state, delta) => {
        const dt = Math.min(delta, 0.05);
        const u = material.current?.uniforms;
        if (u) {
            u.uPixelRatio.value = state.viewport.dpr;
            if (animate) u.uTime.value += dt;
            (u.uPointer.value as THREE.Vector2).lerp(state.pointer, 0.04);
        }

        const p = points.current;
        if (p) {
            if (animate) p.rotation.y += dt * 0.06;
            p.rotation.x = THREE.MathUtils.lerp(
                p.rotation.x,
                -state.pointer.y * 0.25,
                0.03,
            );
        }
        const c = core.current;
        if (c) {
            if (animate) {
                c.rotation.y -= dt * 0.12;
                c.rotation.z += dt * 0.05;
            }
        }
    });

    return (
        <group>
            <points ref={points} geometry={geometry}>
                <shaderMaterial
                    ref={material}
                    uniforms={uniforms}
                    vertexShader={vertexShader}
                    fragmentShader={fragmentShader}
                    transparent
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </points>
            <lineSegments ref={core} geometry={coreGeometry}>
                <lineBasicMaterial
                    color="#d8b07a"
                    transparent
                    opacity={0.16}
                    depthWrite={false}
                />
            </lineSegments>
        </group>
    );
};

// This module only ever renders on the client (loaded with ssr: false),
// so reading window during the first render is safe.
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

const usePrefersReducedMotion = () => {
    const [reduced, setReduced] = useState(
        () => window.matchMedia(REDUCED_MOTION).matches,
    );
    useEffect(() => {
        const mq = window.matchMedia(REDUCED_MOTION);
        const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);
    return reduced;
};

const useInView = (ref: RefObject<HTMLElement | null>) => {
    const [inView, setInView] = useState(true);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([entry]) =>
            setInView(entry.isIntersecting),
        );
        io.observe(el);
        return () => io.disconnect();
    }, [ref]);
    return inView;
};

export interface HeroSceneProps {
    /** Element that receives pointer events (so text over the canvas still moves the orb). */
    eventSource: RefObject<HTMLElement | null>;
}

export default function HeroScene({ eventSource }: HeroSceneProps) {
    const wrapper = useRef<HTMLDivElement>(null);
    const reduced = usePrefersReducedMotion();
    const inView = useInView(wrapper);
    // Lighter on small screens.
    const [count] = useState(() => (window.innerWidth < 768 ? 5000 : 9000));

    return (
        <div ref={wrapper} className="absolute inset-0">
            <Canvas
                camera={{ position: [0, 0, 3.4], fov: 45 }}
                dpr={[1, 2]}
                gl={{
                    antialias: false,
                    alpha: true,
                    powerPreference: 'high-performance',
                }}
                eventSource={eventSource as RefObject<HTMLElement>}
                eventPrefix="client"
                frameloop={!inView ? 'never' : reduced ? 'demand' : 'always'}
            >
                <Orb count={count} animate={!reduced} />
            </Canvas>
        </div>
    );
}
