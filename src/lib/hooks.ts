'use client';

import { useEffect, useState, type RefObject } from 'react';

// Only use these in components loaded with `ssr: false`:
// they read window during the first render.
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export const usePrefersReducedMotion = () => {
    const [reduced, setReduced] = useState(
        () => window.matchMedia(REDUCED_MOTION).matches,
    );
    useEffect(() => {
        const mq = window.matchMedia(REDUCED_MOTION);
        const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);
    return reduced;
};

export const useInView = (ref: RefObject<HTMLElement | null>) => {
    const [inView, setInView] = useState(true);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([entry]) =>
            setInView(entry.isIntersecting),
        );
        io.observe(el);
        return () => io.disconnect();
    }, [ref]);
    return inView;
};
