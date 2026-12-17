'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Project } from '@/data/projects';
import { Reveal } from '@/components/ui/Reveal';
import { ProjectCard } from './ProjectCard';
import { ProjectDialog } from './ProjectDialog';

type Filter = 'All' | 'Web' | 'Mobile';

const matches = (p: Project, f: Filter) =>
    f === 'All' ||
    (f === 'Web' && p.platforms.includes('Web')) ||
    (f === 'Mobile' &&
        (p.platforms.includes('iOS') || p.platforms.includes('Android')));

export interface ProjectGalleryProps {
    projects: Project[];
    filters?: boolean;
}

export const ProjectGallery = ({
    projects,
    filters = false,
}: ProjectGalleryProps) => {
    const [filter, setFilter] = useState<Filter>('All');
    const [open, setOpen] = useState<Project | null>(null);

    const visible = useMemo(
        () => projects.filter((p) => matches(p, filter)),
        [projects, filter],
    );

    const show = useCallback((p: Project | null) => {
        setOpen(p);
        const url = p
            ? `${location.pathname}#${p.slug}`
            : location.pathname + location.search;
        history.replaceState(null, '', url);
    }, []);

    // Deep link: /work#project-slug opens that project.
    useEffect(() => {
        const slug = decodeURIComponent(location.hash.slice(1));
        const match = projects.find((p) => p.slug === slug);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (match) setOpen(match);
    }, [projects]);

    const step = (dir: 1 | -1) => {
        if (!open) return;
        const list = visible.includes(open) ? visible : projects;
        const i = list.indexOf(open);
        show(list[(i + dir + list.length) % list.length]);
    };

    const counts: Record<Filter, number> = {
        All: projects.length,
        Web: projects.filter((p) => matches(p, 'Web')).length,
        Mobile: projects.filter((p) => matches(p, 'Mobile')).length,
    };

    return (
        <>
            {filters && (
                <div
                    role="group"
                    aria-label="Filter projects"
                    className="mb-12 flex flex-wrap gap-2"
                >
                    {(Object.keys(counts) as Filter[]).map((f) => (
                        <button
                            key={f}
                            type="button"
                            onClick={() => setFilter(f)}
                            aria-pressed={filter === f}
                            className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm transition-colors ${
                                filter === f
                                    ? 'border-paper bg-paper text-ink-950'
                                    : 'border-white/12 text-mist hover:border-white/30 hover:text-paper'
                            }`}
                        >
                            {f}
                            <sup className="ml-1 font-mono text-[0.6rem] opacity-60">
                                {counts[f]}
                            </sup>
                        </button>
                    ))}
                </div>
            )}

            <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-24">
                {visible.map((p, i) => (
                    <Reveal
                        as="li"
                        key={p.slug}
                        delay={(i % 2) * 120}
                        className={i % 2 === 1 ? 'md:mt-24' : undefined}
                    >
                        <ProjectCard
                            project={p}
                            index={projects.indexOf(p)}
                            onOpen={show}
                            priority={i < 2}
                        />
                    </Reveal>
                ))}
            </ul>

            <ProjectDialog
                project={open}
                onClose={() => show(null)}
                onStep={step}
            />
        </>
    );
};
