'use client';

import dynamic from 'next/dynamic';
import { SceneBoundary } from '@/components/ui/SceneBoundary';

const WaveFieldScene = dynamic(() => import('./WaveFieldScene'), {
    ssr: false,
    loading: () => null,
});

export const WaveField = () => (
    <div className="relative aspect-square overflow-hidden rounded-2xl bg-ink-950 ring-1 ring-white/8 sm:aspect-[16/10]">
        <SceneBoundary>
            <WaveFieldScene />
        </SceneBoundary>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between gap-4 p-5 font-mono text-[0.68rem] tracking-wider text-mist uppercase">
            <span>Click to send a ripple</span>
            <span className="hidden sm:inline">Drag to rotate</span>
        </div>
    </div>
);
