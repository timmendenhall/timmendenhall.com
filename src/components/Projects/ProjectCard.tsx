'use client';

import { useRef } from 'react';
import Image from 'next/image';
import type { Project } from '@/data/projects';
import { asset } from '@/lib/asset';

export interface ProjectCardProps {
    project: Project;
    index: number;
    onOpen: (project: Project) => void;
    priority?: boolean;
}

export const ProjectCover = ({
    project,
    sizes,
    priority,
}: {
    project: Project;
    sizes: string;
    priority?: boolean;
}) => {
    const { cover } = project;
    const contain = cover.fit === 'contain';
    return (
        <div
            className={`absolute inset-0 ${contain ? 'p-[14%]' : ''}`}
            style={
                contain
                    ? { background: cover.background ?? 'var(--color-paper)' }
                    : undefined
            }
        >
            <div className="relative h-full w-full">
                <Image
                    src={asset(cover.src)}
                    alt={cover.alt}
                    fill
                    sizes={sizes}
                    priority={priority}
                    className={
                        contain ? 'object-contain' : 'object-cover object-top'
                    }
                />
            </div>
        </div>
    );
};

export const ProjectCard = ({
    project,
    index,
    onOpen,
    priority,
}: ProjectCardProps) => {
    const card = useRef<HTMLButtonElement>(null);
    const video = useRef<HTMLVideoElement>(null);

    const onPointerMove = (e: React.PointerEvent) => {
        const el = card.current;
        if (!el || e.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--rx', `${(-y * 4).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(x * 5).toFixed(2)}deg`);
    };

    const onEnter = () => {
        video.current?.play().catch(() => {});
    };

    const onLeave = () => {
        card.current?.style.setProperty('--rx', '0deg');
        card.current?.style.setProperty('--ry', '0deg');
        const v = video.current;
        if (v) {
            v.pause();
            v.currentTime = 0;
        }
    };

    return (
        <button
            ref={card}
            type="button"
            onClick={() => onOpen(project)}
            onPointerMove={onPointerMove}
            onPointerEnter={onEnter}
            onPointerLeave={onLeave}
            onFocus={onEnter}
            onBlur={onLeave}
            aria-label={`Open ${project.title} for ${project.client}`}
            className="group block w-full cursor-pointer text-left [perspective:1200px]"
        >
            <div className="relative aspect-[4/3] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] overflow-hidden rounded-2xl bg-ink-800 ring-1 ring-white/8 transition-[transform,box-shadow] duration-700 ease-out-expo group-hover:shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] group-hover:ring-white/20">
                <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.04]">
                    <ProjectCover
                        project={project}
                        priority={priority}
                        sizes="(min-width: 768px) 50vw, 100vw"
                    />
                </div>

                {project.preview && (
                    <video
                        ref={video}
                        src={asset(project.preview.src)}
                        poster={
                            project.preview.poster
                                ? asset(project.preview.poster)
                                : undefined
                        }
                        muted
                        loop
                        playsInline
                        preload="none"
                        aria-hidden
                        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    />
                )}

                <div
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                        project.cover.fit === 'contain'
                            ? 'bg-ink-950/0 group-hover:bg-ink-950/10'
                            : 'bg-linear-to-t from-ink-950/80 via-ink-950/0 to-ink-950/0 opacity-70 group-hover:opacity-100'
                    }`}
                />

                <div className="absolute top-4 left-4 flex gap-1.5">
                    {project.platforms.map((p) => (
                        <span
                            key={p}
                            className="rounded-full bg-ink-950/70 px-2.5 py-1 font-mono text-[0.62rem] tracking-wider text-paper/90 uppercase backdrop-blur-md"
                        >
                            {p}
                        </span>
                    ))}
                </div>

                <span className="absolute right-5 bottom-5 flex translate-y-2 items-center gap-2 rounded-full bg-paper px-4 py-2 text-xs font-medium text-ink-950 opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    {project.preview ? 'Watch & explore' : 'View project'}
                    <span aria-hidden>↗</span>
                </span>
            </div>

            <div className="mt-6 grid grid-cols-[auto_1fr] gap-x-5">
                <span className="pt-2 font-mono text-xs text-dim">
                    {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                    <h3 className="font-serif text-3xl leading-tight transition-colors group-hover:text-accent-soft md:text-4xl">
                        {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-mist">
                        {project.client}
                        <span className="mx-2 text-dim">·</span>
                        {project.role}
                    </p>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-mist/80">
                        {project.summary}
                    </p>
                </div>
            </div>
        </button>
    );
};
