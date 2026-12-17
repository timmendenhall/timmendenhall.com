import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { links } from '@/data/experience';
import { asset } from '@/lib/asset';

export const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer className="relative mt-32 border-t border-white/6">
            <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
                <p className="eyebrow">Get in touch</p>
                <a
                    href={links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-6 inline-flex items-baseline gap-4 font-serif text-5xl leading-none tracking-tight md:text-8xl"
                >
                    Let&apos;s build{' '}
                    <em className="text-accent-soft">something</em>
                    <span
                        aria-hidden
                        className="text-3xl text-mist transition-transform duration-700 ease-out-expo group-hover:translate-x-2 group-hover:-translate-y-2 md:text-5xl"
                    >
                        ↗
                    </span>
                </a>

                <div className="mt-20 flex flex-col gap-6 text-sm text-mist md:flex-row md:items-center md:justify-between">
                    <span>© {year} Tim Mendenhall</span>
                    <div className="flex items-center gap-6">
                        <Link href="/work" className="hover:text-paper">
                            Work
                        </Link>
                        <Link href="/about" className="hover:text-paper">
                            About
                        </Link>
                        <a
                            href={asset(links.resumePdf)}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-paper"
                        >
                            Résumé PDF
                        </a>
                        <a
                            href={links.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className="hover:text-paper"
                        >
                            <FaGithub size={18} />
                        </a>
                        <a
                            href={links.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className="hover:text-paper"
                        >
                            <FaLinkedin size={18} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
