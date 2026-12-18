'use client';

import { useEffect, useRef, useState } from 'react';
import type { Project } from '@/data/projects';
import { MediaViewer } from './MediaViewer';

export interface ProjectDialogProps {
    project: Project | null;
    onClose: () => void;
    onStep: (step: 1 | -1) => void;
}

export const ProjectDialog = ({
    project,
    onClose,
    onStep,
}: ProjectDialogProps) => {
    const dialog = useRef<HTMLDialogElement>(null);
    const [mediaIndex, setMediaIndex] = useState(0);
    const [shownSlug, setShownSlug] = useState(project?.slug);

    // Reset the gallery when a different project is shown.
    if (project?.slug !== shownSlug) {
        setShownSlug(project?.slug);
        setMediaIndex(0);
    }

    useEffect(() => {
        const el = dialog.current;
        if (!el) return;
        if (project && !el.open) el.showModal();
        if (!project && el.open) el.close();
    }, [project]);

    useEffect(() => {
        if (!project) return;
        const count = project.media.length;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' && count > 1)
                setMediaIndex((i) => (i + 1) % count);
            if (e.key === 'ArrowLeft' && count > 1)
                setMediaIndex((i) => (i - 1 + count) % count);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [project]);

    return (
        <dialog
            ref={dialog}
            onClose={onClose}
            onClick={(e) => {
                if (e.target === dialog.current) onClose();
            }}
            aria-labelledby="project-dialog-title"
            className="m-auto max-h-[92svh] w-[min(1200px,94vw)] max-w-none overflow-y-auto rounded-2xl bg-ink-900 text-paper shadow-2xl ring-1 ring-white/10 backdrop:bg-transparent open:animate-[rise_600ms_var(--ease-out-expo)]"
        >
            {project && (
                <div className="relative grid gap-8 p-5 md:p-8 lg:grid-cols-[1.7fr_1fr] lg:gap-10">
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="absolute top-4 right-4 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-ink-800 text-lg text-mist transition-colors hover:bg-paper hover:text-ink-950 lg:top-6 lg:right-6"
                    >
                        ✕
                    </button>

                    <MediaViewer
                        media={project.media}
                        index={mediaIndex}
                        onIndexChange={setMediaIndex}
                        title={project.title}
                    />

                    <div className="flex min-w-0 flex-col lg:pt-10">
                        <p className="eyebrow">{project.client}</p>
                        <h2
                            id="project-dialog-title"
                            className="mt-3 font-serif text-4xl leading-tight md:text-5xl"
                        >
                            {project.title}
                        </h2>

                        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/8 py-5 text-sm">
                            <div>
                                <dt className="eyebrow text-[0.6rem]">Role</dt>
                                <dd className="mt-1">{project.role}</dd>
                            </div>
                            <div>
                                <dt className="eyebrow text-[0.6rem]">
                                    Platforms
                                </dt>
                                <dd className="mt-1">
                                    {project.platforms.join(', ')}
                                </dd>
                            </div>
                            {project.context && (
                                <div>
                                    <dt className="eyebrow text-[0.6rem]">
                                        Via
                                    </dt>
                                    <dd className="mt-1">{project.context}</dd>
                                </div>
                            )}
                            {project.year && (
                                <div>
                                    <dt className="eyebrow text-[0.6rem]">
                                        Year
                                    </dt>
                                    <dd className="mt-1">{project.year}</dd>
                                </div>
                            )}
                        </dl>

                        <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-mist">
                            {project.description.map((p, i) => (
                                <p key={i}>{p}</p>
                            ))}
                        </div>

                        <ul className="mt-6 flex flex-wrap gap-2">
                            {project.tech.map((t) => (
                                <li
                                    key={t}
                                    className="rounded-full border border-white/10 px-3 py-1 font-mono text-[0.68rem] text-mist"
                                >
                                    {t}
                                </li>
                            ))}
                        </ul>

                        {project.links && project.links.length > 0 && (
                            <div className="mt-6 flex flex-wrap gap-4">
                                {project.links.map((l) => (
                                    <a
                                        key={l.href}
                                        href={l.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-sm text-accent-soft underline-offset-4 hover:underline"
                                    >
                                        {l.label} ↗
                                    </a>
                                ))}
                            </div>
                        )}

                        <div className="mt-auto flex justify-between gap-4 pt-10 text-sm">
                            <button
                                type="button"
                                onClick={() => onStep(-1)}
                                className="cursor-pointer text-mist transition-colors hover:text-paper"
                            >
                                ← Previous project
                            </button>
                            <button
                                type="button"
                                onClick={() => onStep(1)}
                                className="cursor-pointer text-mist transition-colors hover:text-paper"
                            >
                                Next project →
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </dialog>
    );
};
