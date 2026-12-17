'use client';

import { useEffect, useMemo, useRef } from 'react';
import {
    Canvas,
    useFrame,
    useThree,
    type ThreeEvent,
} from '@react-three/fiber';
import * as THREE from 'three';
import { useInView, usePrefersReducedMotion } from '@/lib/hooks';

const SPACING = 0.42;
const MAX_RIPPLES = 10;
const BG = '#09090b';

interface Ripple {
    x: number;
    z: number;
    start: number;
}

const low = new THREE.Color('#202027');
const mid = new THREE.Color('#6e6878');
const high = new THREE.Color('#f1d3a3');

const Field = ({ size, animate }: { size: number; animate: boolean }) => {
    const mesh = useRef<THREE.InstancedMesh>(null);
    const group = useRef<THREE.Group>(null);
    const clock = useRef(0);
    const ripples = useRef<Ripple[]>([]);
    const hover = useRef<THREE.Vector3 | null>(null);
    const hoverStrength = useRef(0);
    const drag = useRef({ active: false, x: 0, moved: 0, velocity: 0 });
    // When the field last got a ripple; ambient ripples fill in while idle.
    const lastRipple = useRef(-Infinity);
    const born = useRef<number | null>(null);

    const count = size * size;
    const extent = (size - 1) * SPACING;

    // Grid positions are fixed; only height and colour change per frame.
    const cells = useMemo(() => {
        const xs = new Float32Array(count);
        const zs = new Float32Array(count);
        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                const k = i * size + j;
                xs[k] = i * SPACING - extent / 2;
                zs[k] = j * SPACING - extent / 2;
            }
        }
        return { xs, zs };
    }, [count, size, extent]);

    const geometry = useMemo(() => {
        const g = new THREE.BoxGeometry(SPACING * 0.82, 1, SPACING * 0.82);
        g.translate(0, 0.5, 0); // grow up from the floor
        return g;
    }, []);

    useEffect(() => () => geometry.dispose(), [geometry]);

    const scratch = useMemo(
        () => ({ m: new THREE.Matrix4(), c: new THREE.Color() }),
        [],
    );

    useFrame((_, delta) => {
        const m = mesh.current;
        const g = group.current;
        if (!m || !g) return;
        const dt = Math.min(delta, 0.05);
        clock.current += animate ? dt : 0;
        const t = clock.current;

        // Drag to rotate, with inertia; a slow drift when idle.
        const d = drag.current;
        if (!d.active) {
            d.velocity *= 0.94;
            if (animate) g.rotation.y += dt * 0.04;
        }
        g.rotation.y += d.velocity;

        hoverStrength.current = THREE.MathUtils.lerp(
            hoverStrength.current,
            hover.current ? 1 : 0,
            0.08,
        );

        // Ripples are user-initiated, so they run even with reduced motion.
        const now = performance.now() / 1000;
        ripples.current = ripples.current.filter((r) => now - r.start < 6);

        if (born.current === null) born.current = now;
        const idleFor = now - Math.max(lastRipple.current, born.current);
        const firstRipple = lastRipple.current === -Infinity;
        if (animate && (firstRipple ? idleFor > 0.6 : idleFor > 4.5)) {
            const r = extent * 0.3;
            ripples.current.push({
                x: firstRipple ? 0 : (Math.random() - 0.5) * 2 * r,
                z: firstRipple ? 0 : (Math.random() - 0.5) * 2 * r,
                start: now,
            });
            lastRipple.current = now;
        }

        const { xs, zs } = cells;
        const { m: matrix, c: color } = scratch;
        const hx = hover.current?.x ?? 0;
        const hz = hover.current?.z ?? 0;
        const hs = hoverStrength.current;

        for (let k = 0; k < count; k++) {
            const x = xs[k];
            const z = zs[k];

            let h =
                0.55 +
                0.32 *
                    Math.sin(x * 0.42 + t * 0.7) *
                    Math.cos(z * 0.36 + t * 0.55) +
                0.18 * Math.sin((x + z) * 0.24 + t * 0.9);

            if (hs > 0.001) {
                const dx = x - hx;
                const dz = z - hz;
                h += 1.1 * hs * Math.exp(-(dx * dx + dz * dz) / 3.2);
            }

            for (const r of ripples.current) {
                const age = now - r.start;
                const dx = x - r.x;
                const dz = z - r.z;
                const dist = Math.sqrt(dx * dx + dz * dz);
                const front = dist - age * 4.2;
                h +=
                    1.3 *
                    Math.exp(-age * 0.75) *
                    Math.exp(-front * front * 0.35) *
                    Math.cos(front * 1.6);
            }

            h = Math.max(h, 0.04);
            matrix.makeScale(1, h, 1);
            matrix.setPosition(x, 0, z);
            m.setMatrixAt(k, matrix);

            const n = THREE.MathUtils.smoothstep(h, 0.25, 1.6);
            if (n < 0.5) color.copy(low).lerp(mid, n * 2);
            else color.copy(mid).lerp(high, (n - 0.5) * 2);
            m.setColorAt(k, color);
        }

        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
    });

    const onMove = (e: ThreeEvent<PointerEvent>) => {
        const local = group.current!.worldToLocal(e.point.clone());
        hover.current = local;
        const d = drag.current;
        if (d.active) {
            const dx = e.nativeEvent.clientX - d.x;
            d.x = e.nativeEvent.clientX;
            d.moved += Math.abs(dx);
            d.velocity = dx * 0.004;
        }
    };

    const onDown = (e: ThreeEvent<PointerEvent>) => {
        drag.current = {
            active: true,
            x: e.nativeEvent.clientX,
            moved: 0,
            velocity: 0,
        };
    };

    const onUp = (e: ThreeEvent<PointerEvent>) => {
        const d = drag.current;
        d.active = false;
        if (d.moved < 6) {
            const local = group.current!.worldToLocal(e.point.clone());
            ripples.current = [
                ...ripples.current.slice(-(MAX_RIPPLES - 1)),
                { x: local.x, z: local.z, start: performance.now() / 1000 },
            ];
            lastRipple.current = performance.now() / 1000;
        }
    };

    return (
        <group ref={group}>
            <instancedMesh
                ref={mesh}
                args={[geometry, undefined, count]}
                frustumCulled={false}
            >
                <meshStandardMaterial roughness={0.38} metalness={0.45} />
            </instancedMesh>
            {/* Invisible hit plane for hover, click and drag. */}
            <mesh
                rotation-x={-Math.PI / 2}
                position-y={0.6}
                onPointerMove={onMove}
                onPointerDown={onDown}
                onPointerUp={onUp}
                onPointerLeave={() => {
                    hover.current = null;
                    drag.current.active = false;
                }}
            >
                <planeGeometry args={[extent + 2, extent + 2]} />
                <meshBasicMaterial visible={false} />
            </mesh>
        </group>
    );
};

/** Frames the field for wide and tall containers. */
const CameraRig = () => {
    const { camera, size } = useThree();
    useEffect(() => {
        // Tall or square frames look further down so the field fills them.
        const tall = size.width / size.height < 1.2;
        camera.position.set(0, tall ? 13 : 11, tall ? 13 : 17);
        camera.lookAt(0, 0, 0);
    }, [camera, size.width, size.height]);
    return null;
};

export default function WaveFieldScene() {
    const wrapper = useRef<HTMLDivElement>(null);
    const reduced = usePrefersReducedMotion();
    const inView = useInView(wrapper);
    const size = useMemo(() => (window.innerWidth < 768 ? 48 : 72), []);

    return (
        <div
            ref={wrapper}
            className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
        >
            <Canvas
                camera={{ position: [0, 11, 17], fov: 38 }}
                dpr={[1, 2]}
                gl={{ antialias: true, powerPreference: 'high-performance' }}
                frameloop={inView ? 'always' : 'never'}
            >
                <color attach="background" args={[BG]} />
                <fog attach="fog" args={[BG, 16, 30]} />
                <ambientLight intensity={0.35} />
                <directionalLight
                    position={[6, 12, 4]}
                    intensity={2.2}
                    color="#fff1dc"
                />
                <directionalLight
                    position={[-8, 4, -6]}
                    intensity={0.6}
                    color="#8f8aa8"
                />
                <CameraRig />
                <Field size={size} animate={!reduced} />
            </Canvas>
        </div>
    );
}
