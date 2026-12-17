import type { Metadata } from 'next';
import Image from 'next/image';
import {
    FaBook,
    FaCalculator,
    FaGamepad,
    FaUserGraduate,
} from 'react-icons/fa';
import { Reveal, SectionHeading } from '@/components';
import { asset } from '@/lib/asset';

export const metadata: Metadata = {
    title: 'About',
    description: 'How Tim Mendenhall got into software, from Nintendo to now.',
};

const chapters = [
    {
        icon: FaGamepad,
        title: 'The first game',
        body: "When I was young my dad got me my very first video game, Super Mario Bros. on the original Nintendo. It sparked an interest in games that never left. I'm still a passionate gamer and make indie games in my spare time.",
    },
    {
        icon: FaBook,
        title: 'HTML for Dummies',
        body: "In middle school a friend showed me the website he'd made for a StarCraft gaming group he ran. Seeing his original art, HTML and CSS in action, I knew I had to do it too. The very next day I borrowed “HTML For Dummies” from the library, and without knowing it, started my web development career.",
    },
    {
        icon: FaCalculator,
        title: 'The TI-83',
        body: 'In high school I got a graphing calculator, the TI-83, and it changed my world. I spent all my spare time in class writing small games in BASIC on it.',
    },
    {
        icon: FaUserGraduate,
        title: 'Game & Simulation Programming',
        body: 'After high school I knew I wanted to make games, so I earned my degree in Game and Simulation Programming, learning a lot in a short time and building a few small games along the way.',
    },
];

export default function AboutPage() {
    return (
        <div className="mx-auto max-w-6xl px-6 pt-36 md:px-10 md:pt-48">
            <div className="grid gap-12 md:grid-cols-[1fr_auto] md:items-end">
                <Reveal>
                    <SectionHeading
                        as="h1"
                        eyebrow="About"
                        title={
                            <>
                                Hi, I&apos;m{' '}
                                <em className="text-accent-soft">Tim</em>.
                            </>
                        }
                    >
                        I&apos;m a full-stack developer who has spent more than
                        a decade building for the web and for mobile.
                        Here&apos;s a little about how I got here.
                    </SectionHeading>
                </Reveal>
                <Reveal delay={150}>
                    <div className="relative size-40 overflow-hidden rounded-full ring-1 ring-white/15 md:size-56">
                        <Image
                            src={asset('/img/profile.jpg')}
                            alt="Portrait of Tim Mendenhall"
                            fill
                            sizes="224px"
                            className="object-cover grayscale-[30%]"
                            priority
                        />
                    </div>
                </Reveal>
            </div>

            <ol className="mt-24 border-t border-white/8">
                {chapters.map(({ icon: Icon, title, body }, i) => (
                    <Reveal as="li" key={title}>
                        <div className="grid gap-6 border-b border-white/8 py-12 md:grid-cols-[120px_1fr_1.4fr] md:gap-10 md:py-16">
                            <div className="flex items-center gap-4 text-dim md:flex-col md:items-start">
                                <span className="font-mono text-xs">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <Icon size={22} className="text-accent" />
                            </div>
                            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
                                {title}
                            </h2>
                            <p className="leading-relaxed text-mist">{body}</p>
                        </div>
                    </Reveal>
                ))}
            </ol>
        </div>
    );
}
