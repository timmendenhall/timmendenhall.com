import type { Metadata } from 'next';
import { FaFilePdf, FaFileWord } from 'react-icons/fa';
import { Reveal, SectionHeading } from '@/components';
import { education, experience, links, skills } from '@/data/experience';
import { asset } from '@/lib/asset';

export const metadata: Metadata = {
    title: 'Résumé',
    description:
        "Tim Mendenhall's experience, skills and education. Download as PDF or Word.",
};

export default function ResumePage() {
    return (
        <div className="mx-auto max-w-6xl px-6 pt-36 md:px-10 md:pt-48">
            <Reveal>
                <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
                    <SectionHeading
                        as="h1"
                        eyebrow="Résumé"
                        title="Experience"
                    />
                    <div className="flex gap-3">
                        <a
                            href={asset(links.resumePdf)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-soft"
                        >
                            <FaFilePdf /> PDF
                        </a>
                        <a
                            href={asset(links.resumeDocx)}
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-paper transition-colors hover:border-white/40"
                        >
                            <FaFileWord /> Word
                        </a>
                    </div>
                </div>
            </Reveal>

            <ol className="mt-20 border-t border-white/8">
                {experience.map((role) => (
                    <Reveal as="li" key={role.company}>
                        <div className="grid gap-4 border-b border-white/8 py-10 md:grid-cols-[160px_1fr_1.2fr] md:gap-10">
                            <span className="font-mono text-xs text-dim md:pt-3">
                                {role.period}
                            </span>
                            <div>
                                <h2 className="font-serif text-3xl leading-tight md:text-4xl">
                                    {role.company}
                                </h2>
                                <p className="mt-1 text-sm text-mist">
                                    {role.title}
                                </p>
                            </div>
                            <ul className="flex flex-wrap content-start gap-2 md:pt-2">
                                {role.highlights.map((h) => (
                                    <li
                                        key={h}
                                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-mist"
                                    >
                                        {h}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                ))}
            </ol>

            <section className="mt-32">
                <Reveal>
                    <SectionHeading eyebrow="Toolkit" title="Skills" />
                </Reveal>
                <div className="mt-14 grid gap-10 md:grid-cols-3">
                    {skills.map((group, i) => (
                        <Reveal key={group.label} delay={i * 100}>
                            <h3 className="eyebrow">{group.label}</h3>
                            <ul className="mt-5 space-y-2 font-serif text-2xl">
                                {group.items.map((s) => (
                                    <li key={s}>{s}</li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </div>
                <Reveal>
                    <p className="mt-14 max-w-2xl leading-relaxed text-mist">
                        I&apos;ve shipped several apps to iOS and Android: two
                        React Native apps, a game on a custom C engine (using
                        SDL, also released on Windows and Mac), and a C++ game
                        built with Cocos2d-x.
                    </p>
                </Reveal>
            </section>

            <section className="mt-32">
                <Reveal>
                    <SectionHeading
                        eyebrow="Education"
                        title={education.school}
                    />
                    <div className="mt-6 flex flex-col gap-1 text-mist md:flex-row md:gap-6">
                        <span>{education.degree}</span>
                        <span className="font-mono text-xs text-dim md:pt-1">
                            {education.period}
                        </span>
                    </div>
                    <p className="mt-2 text-sm text-dim">{education.note}</p>
                </Reveal>
            </section>
        </div>
    );
}
