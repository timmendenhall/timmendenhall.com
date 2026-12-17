'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export interface RevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
    as?: 'div' | 'li' | 'section' | 'article';
}

/** Fades and lifts its children in the first time they scroll into view. */
export const Reveal = ({
    children,
    delay = 0,
    className,
    as: Tag = 'div',
}: RevealProps) => {
    const ref = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    io.disconnect();
                }
            },
            { rootMargin: '0px 0px -10% 0px' },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <Tag
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ref={ref as any}
            className={`reveal ${className ?? ''}`}
            data-visible={visible}
            style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
        >
            {children}
        </Tag>
    );
};
