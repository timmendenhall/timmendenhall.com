import type { ReactNode } from 'react';

export interface SectionHeadingProps {
    eyebrow: string;
    title: ReactNode;
    children?: ReactNode;
    as?: 'h1' | 'h2';
}

export const SectionHeading = ({
    eyebrow,
    title,
    children,
    as: Tag = 'h2',
}: SectionHeadingProps) => (
    <header className="max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <Tag className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight text-balance md:text-7xl">
            {title}
        </Tag>
        {children && (
            <div className="mt-6 max-w-2xl text-base leading-relaxed text-mist md:text-lg">
                {children}
            </div>
        )}
    </header>
);
