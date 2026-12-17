'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
    { href: '/work', label: 'Work' },
    { href: '/lab', label: 'Lab' },
    { href: '/about', label: 'About' },
    { href: '/resume', label: 'Résumé' },
];

export const NavBar = () => {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setMenuOpen(false);
        };
        document.documentElement.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.documentElement.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [menuOpen]);

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
                    scrolled || menuOpen
                        ? 'border-b border-white/6 bg-ink-950/70 backdrop-blur-xl'
                        : 'border-b border-transparent'
                }`}
            >
                <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
                    <Link
                        href="/"
                        className="group flex items-baseline gap-1.5"
                        aria-label="Tim Mendenhall, home"
                        onClick={() => setMenuOpen(false)}
                    >
                        <span className="font-serif text-xl leading-none whitespace-nowrap sm:text-2xl">
                            Tim Mendenhall
                        </span>
                        <span className="ml-0.5 size-1.5 rounded-full bg-accent transition-transform duration-500 group-hover:scale-150" />
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMenuOpen((o) => !o)}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        className="flex cursor-pointer items-center gap-2 text-sm text-mist transition-colors hover:text-paper sm:hidden"
                    >
                        {menuOpen ? 'Close' : 'Menu'}
                        <span aria-hidden className="relative block h-2.5 w-4">
                            <span
                                className={`absolute inset-x-0 h-px bg-current transition-transform duration-500 ease-out-expo ${
                                    menuOpen ? 'top-1/2 rotate-45' : 'top-0'
                                }`}
                            />
                            <span
                                className={`absolute inset-x-0 h-px bg-current transition-transform duration-500 ease-out-expo ${
                                    menuOpen ? 'top-1/2 -rotate-45' : 'bottom-0'
                                }`}
                            />
                        </span>
                    </button>

                    <ul className="hidden items-center gap-2 sm:flex">
                        {items.map((item) => {
                            const active = pathname.startsWith(item.href);
                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        aria-current={
                                            active ? 'page' : undefined
                                        }
                                        className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${
                                            active
                                                ? 'text-paper'
                                                : 'text-mist hover:text-paper'
                                        }`}
                                    >
                                        {item.label}
                                        <span
                                            className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ease-out-expo ${
                                                active
                                                    ? 'scale-x-100'
                                                    : 'scale-x-0'
                                            }`}
                                        />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </header>
            {menuOpen && (
                <div
                    id="mobile-menu"
                    className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-ink-950 sm:hidden"
                >
                    <ul className="flex flex-col px-6 pt-10">
                        {items.map((item, i) => {
                            const active = pathname.startsWith(item.href);
                            return (
                                <li
                                    key={item.href}
                                    className="animate-[rise_700ms_var(--ease-out-expo)_both] border-b border-white/8"
                                    style={{ animationDelay: `${i * 60}ms` }}
                                >
                                    <Link
                                        href={item.href}
                                        onClick={() => setMenuOpen(false)}
                                        aria-current={
                                            active ? 'page' : undefined
                                        }
                                        className={`flex items-baseline justify-between py-5 font-serif text-5xl ${
                                            active
                                                ? 'text-accent-soft'
                                                : 'text-paper'
                                        }`}
                                    >
                                        {item.label}
                                        <span className="font-mono text-xs text-dim">
                                            {String(i + 1).padStart(2, '0')}
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </>
    );
};
