'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '/resume', label: 'Résumé' },
];

export const NavBar = () => {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
                scrolled
                    ? 'border-b border-white/6 bg-ink-950/70 backdrop-blur-xl'
                    : 'border-b border-transparent'
            }`}
        >
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
                <Link
                    href="/"
                    className="group flex items-baseline gap-2"
                    aria-label="Tim Mendenhall, home"
                >
                    <span className="font-serif text-2xl leading-none italic">
                        Tim
                    </span>
                    <span className="hidden font-serif text-2xl leading-none sm:inline">
                        Mendenhall
                    </span>
                    <span className="ml-0.5 size-1.5 rounded-full bg-accent transition-transform duration-500 group-hover:scale-150" />
                </Link>

                <ul className="flex items-center gap-1 sm:gap-2">
                    {items.map((item) => {
                        const active = pathname.startsWith(item.href);
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    aria-current={active ? 'page' : undefined}
                                    className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${
                                        active
                                            ? 'text-paper'
                                            : 'text-mist hover:text-paper'
                                    }`}
                                >
                                    {item.label}
                                    <span
                                        className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ease-out-expo ${
                                            active ? 'scale-x-100' : 'scale-x-0'
                                        }`}
                                    />
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </header>
    );
};
