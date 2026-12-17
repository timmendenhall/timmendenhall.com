import type { Metadata } from 'next';
import { Reveal, SectionHeading, WaveField } from '@/components';

export const metadata: Metadata = {
    title: 'Lab',
    description:
        'Interactive three.js experiments by Tim Mendenhall: an instanced wave field you can play with.',
};

const notes = [
    {
        title: 'One draw call',
        body: 'About 5,000 columns rendered as a single InstancedMesh. Each frame only updates their heights and colours.',
    },
    {
        title: 'Layered motion',
        body: 'Slow sine swells underneath, a soft lift that follows the cursor, and ripples that spread out and fade.',
    },
    {
        title: 'Considerate by default',
        body: 'Rendering stops when the canvas is off-screen, and the ambient motion turns off for people who prefer reduced motion.',
    },
];

export default function LabPage() {
    return (
        <div className="mx-auto max-w-6xl px-6 pt-36 md:px-10 md:pt-48">
            <Reveal>
                <SectionHeading
                    as="h1"
                    eyebrow="Lab · Experiment 01"
                    title={
                        <>
                            Wave <em className="text-accent-soft">field</em>
                        </>
                    }
                >
                    A small playground built with three.js and React Three
                    Fiber. Move across the field, click to drop a ripple, and
                    drag to turn it.
                </SectionHeading>
            </Reveal>

            <Reveal delay={120} className="mt-14 md:mt-20">
                <WaveField />
            </Reveal>

            <div className="mt-16 grid gap-10 md:grid-cols-3">
                {notes.map((n, i) => (
                    <Reveal key={n.title} delay={i * 100}>
                        <span className="font-mono text-xs text-dim">
                            {String(i + 1).padStart(2, '0')}
                        </span>
                        <h2 className="mt-4 font-serif text-3xl leading-tight">
                            {n.title}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-mist">
                            {n.body}
                        </p>
                    </Reveal>
                ))}
            </div>
        </div>
    );
}
