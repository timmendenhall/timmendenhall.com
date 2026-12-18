'use client';

import Image from 'next/image';
import type { ProjectMedia } from '@/data/projects';
import { asset } from '@/lib/asset';

export interface MediaViewerProps {
    media: ProjectMedia[];
    index: number;
    onIndexChange: (index: number) => void;
    title: string;
}

export const MediaViewer = ({
    media,
    index,
    onIndexChange,
    title,
}: MediaViewerProps) => {
    const current = media[index];
    const many = media.length > 1;
    const go = (step: number) =>
        onIndexChange((index + step + media.length) % media.length);

    if (!current) return null;

    return (
        <div className="flex min-w-0 flex-col gap-4">
            <figure className="relative">
                <div className="relative aspect-[16/11] overflow-hidden rounded-xl bg-ink-900 ring-1 ring-white/8">
                    {current.type === 'image' ? (
                        <Image
                            key={current.src}
                            src={asset(current.src)}
                            alt={current.alt}
                            fill
                            sizes="(min-width: 1024px) 66vw, 100vw"
                            className="animate-[fade-in_500ms_ease-out] object-contain"
                        />
                    ) : (
                        <video
                            key={current.src}
                            src={asset(current.src)}
                            poster={
                                current.poster
                                    ? asset(current.poster)
                                    : undefined
                            }
                            aria-label={current.alt}
                            controls
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 h-full w-full animate-[fade-in_500ms_ease-out] object-contain"
                        />
                    )}

                    {many && (
                        <>
                            <button
                                type="button"
                                onClick={() => go(-1)}
                                aria-label="Previous media"
                                className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-ink-950/70 text-paper backdrop-blur-md transition-colors hover:bg-paper hover:text-ink-950"
                            >
                                ←
                            </button>
                            <button
                                type="button"
                                onClick={() => go(1)}
                                aria-label="Next media"
                                className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-ink-950/70 text-paper backdrop-blur-md transition-colors hover:bg-paper hover:text-ink-950"
                            >
                                →
                            </button>
                        </>
                    )}
                </div>
                <figcaption className="mt-3 flex items-center justify-between font-mono text-xs text-dim">
                    <span>{current.caption ?? current.alt}</span>
                    {many && (
                        <span>
                            {String(index + 1).padStart(2, '0')} /{' '}
                            {String(media.length).padStart(2, '0')}
                        </span>
                    )}
                </figcaption>
            </figure>

            {many && (
                <ul
                    className="flex gap-3 overflow-x-auto pb-1"
                    aria-label={`${title} media`}
                >
                    {media.map((m, i) => (
                        <li key={m.src} className="shrink-0">
                            <button
                                type="button"
                                onClick={() => onIndexChange(i)}
                                aria-label={`Show ${m.caption ?? m.alt}`}
                                aria-current={i === index}
                                className={`relative block h-16 w-24 cursor-pointer overflow-hidden rounded-md ring-1 transition-all ${
                                    i === index
                                        ? 'opacity-100 ring-accent'
                                        : 'opacity-50 ring-white/10 hover:opacity-90'
                                }`}
                            >
                                {m.type === 'image' || m.poster ? (
                                    <Image
                                        src={asset(
                                            m.type === 'image'
                                                ? m.src
                                                : m.poster!,
                                        )}
                                        alt=""
                                        fill
                                        sizes="96px"
                                        className="object-cover object-top"
                                    />
                                ) : (
                                    <span className="grid h-full place-items-center bg-ink-800 text-xs text-mist">
                                        Video
                                    </span>
                                )}
                                {m.type === 'video' && (
                                    <span className="absolute right-1 bottom-1 rounded bg-ink-950/80 px-1 text-[0.6rem] text-paper">
                                        ▶
                                    </span>
                                )}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
