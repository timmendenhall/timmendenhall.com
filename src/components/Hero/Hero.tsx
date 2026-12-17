'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { links } from '@/data/experience';
import { SceneBoundary } from '@/components/ui/SceneBoundary';

const HeroScene = dynamic(() => import('./HeroScene'), {
    ssr: false,
    loading: () => null,
});

export const Hero = () => {
    const section = useRef<HTMLElement>(null);

    return (
        <section
            ref={section}
            className="relative isolate flex min-h-svh items-center overflow-hidden"
        >
            {/* Soft glow behind the orb */}
            <div
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-[-10%] -z-10 aspect-square w-[min(110vw,900px)] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,176,122,0.12),transparent_60%)] md:right-[-5%]"
            />
            <div
                aria-hidden
                className="absolute inset-y-0 right-[-35%] -z-10 w-[170%] animate-[fade-in_2.4s_ease-out_both] opacity-35 md:right-[-10%] md:w-[64%] md:[mask-image:linear-gradient(to_right,transparent,black_28%)] md:opacity-100"
            >
                <SceneBoundary>
                    <HeroScene eventSource={section} />
                </SceneBoundary>
            </div>

            <div className="mx-auto w-full max-w-6xl px-6 pt-24 pb-16 md:px-10">
                <div className="max-w-2xl">
                    <p className="animate-[rise_1.2s_var(--ease-out-expo)_both] eyebrow">
                        Tim Mendenhall — Full-stack Developer
                    </p>
                    <h1 className="mt-6 animate-[rise_1.2s_var(--ease-out-expo)_120ms_both] font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-7xl md:text-8xl">
                        Thoughtful software,{' '}
                        <em className="text-accent-soft">carefully</em> made.
                    </h1>
                    <p className="mt-8 max-w-xl animate-[rise_1.2s_var(--ease-out-expo)_240ms_both] text-base leading-relaxed text-mist sm:text-lg">
                        I&apos;ve spent more than a decade building web and
                        mobile products with React, React Native, Node and PHP,
                        and leading the teams that ship them.
                    </p>
                    <div className="mt-10 flex animate-[rise_1.2s_var(--ease-out-expo)_360ms_both] flex-wrap items-center gap-x-8 gap-y-4">
                        <Link
                            href="/work"
                            className="group inline-flex items-center gap-3 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-soft"
                        >
                            View selected work
                            <span
                                aria-hidden
                                className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
                            >
                                →
                            </span>
                        </Link>
                        <div className="flex items-center gap-5 text-mist">
                            <a
                                href={links.github}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                                className="transition-colors hover:text-paper"
                            >
                                <FaGithub size={20} />
                            </a>
                            <a
                                href={links.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="transition-colors hover:text-paper"
                            >
                                <FaLinkedin size={20} />
                            </a>
                            <Link
                                href="/resume"
                                className="text-sm underline-offset-4 transition-colors hover:text-paper hover:underline"
                            >
                                Résumé
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div
                aria-hidden
                className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
            >
                <span className="eyebrow text-[0.6rem]">Scroll</span>
                <span className="h-10 w-px animate-[scroll-line_2.4s_ease-in-out_infinite] bg-linear-to-b from-mist to-transparent" />
            </div>
        </section>
    );
};
