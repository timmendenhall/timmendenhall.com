import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';

export const sans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

export const mono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const serif = Instrument_Serif({
    variable: '--font-instrument-serif',
    subsets: ['latin'],
    weight: '400',
    style: ['normal', 'italic'],
});
