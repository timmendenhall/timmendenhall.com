import Link from 'next/link';
import { Hero, ProjectGallery, Reveal, SectionHeading } from '@/components';
import { featuredProjects } from '@/data/projects';
import { experience } from '@/data/experience';

const strengths = [
    {
        title: 'Front-end architecture',
        body: 'Setting up foundations, standards and pipelines that let teams move quickly without making a mess.',
    },
    {
        title: 'Cross-platform apps',
        body: 'One codebase for iOS, Android and the web with React Native and React Native Web.',
    },
    {
        title: 'Full-stack delivery',
        body: 'From React interfaces to Node and Laravel back ends, monitoring and the data underneath.',
    },
];

export default function Home() {
    return (
        <>
            <Hero />

            <section className="mx-auto max-w-6xl px-6 pt-16 md:px-10 md:pt-24">
                <Reveal>
                    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                        <SectionHeading
                            eyebrow="Selected work"
                            title={
                                <>
                                    Projects I&apos;ve{' '}
                                    <em className="text-accent-soft">shaped</em>
                                </>
                            }
                        />
                        <Link
                            href="/work"
                            className="shrink-0 text-sm text-mist underline-offset-4 transition-colors hover:text-paper hover:underline"
                        >
                            All projects →
                        </Link>
                    </div>
                </Reveal>
                <div className="mt-16 md:mt-20">
                    <ProjectGallery projects={featuredProjects} />
                </div>
            </section>

            <section className="mx-auto mt-32 max-w-6xl px-6 md:mt-48 md:px-10">
                <Reveal>
                    <SectionHeading
                        eyebrow="What I do"
                        title="Engineering with care for the details."
                    />
                </Reveal>
                <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-white/6 md:grid-cols-3">
                    {strengths.map((s, i) => (
                        <Reveal
                            key={s.title}
                            delay={i * 120}
                            className="bg-ink-950 p-8 md:p-10"
                        >
                            <span className="font-mono text-xs text-dim">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <h3 className="mt-8 font-serif text-3xl leading-tight">
                                {s.title}
                            </h3>
                            <p className="mt-4 text-sm leading-relaxed text-mist">
                                {s.body}
                            </p>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="mx-auto mt-32 max-w-6xl px-6 md:mt-48 md:px-10">
                <Reveal>
                    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                        <SectionHeading
                            eyebrow="Experience"
                            title="Where I've worked"
                        />
                        <Link
                            href="/resume"
                            className="shrink-0 text-sm text-mist underline-offset-4 transition-colors hover:text-paper hover:underline"
                        >
                            Full résumé →
                        </Link>
                    </div>
                </Reveal>
                <ul className="mt-14 border-t border-white/8">
                    {experience.slice(0, 4).map((role, i) => (
                        <Reveal as="li" key={role.company} delay={i * 80}>
                            <div className="grid grid-cols-1 gap-1 border-b border-white/8 py-6 md:grid-cols-[1fr_1fr_auto] md:items-baseline md:gap-6">
                                <span className="font-serif text-2xl md:text-3xl">
                                    {role.company}
                                </span>
                                <span className="text-sm text-mist">
                                    {role.title}
                                </span>
                                <span className="font-mono text-xs text-dim">
                                    {role.period}
                                </span>
                            </div>
                        </Reveal>
                    ))}
                </ul>
            </section>
        </>
    );
}
