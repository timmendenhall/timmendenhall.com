import type { Metadata, Viewport } from 'next';
import { mono, sans, serif } from '@/font';
import { Footer, NavBar } from '@/components';
import './globals.css';

export const metadata: Metadata = {
    title: {
        default: 'Tim Mendenhall — Full-stack Developer',
        template: '%s — Tim Mendenhall',
    },
    description:
        'Portfolio of Tim Mendenhall, a full-stack developer building web and mobile products with React, React Native, Node and PHP.',
    metadataBase: new URL('https://timmendenhall.com'),
    openGraph: {
        title: 'Tim Mendenhall — Full-stack Developer',
        description:
            'Selected work, experience and background of Tim Mendenhall.',
        url: 'https://timmendenhall.com',
        siteName: 'Tim Mendenhall',
        type: 'website',
    },
};

export const viewport: Viewport = {
    themeColor: '#09090b',
    width: 'device-width',
    initialScale: 1,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${sans.variable} ${serif.variable} ${mono.variable} scroll-smooth`}
        >
            <head>
                <script
                    // Lets CSS hide reveal-on-scroll content only when JS can show it again.
                    dangerouslySetInnerHTML={{
                        __html: "document.documentElement.classList.add('js')",
                    }}
                />
            </head>
            <body className="grain flex min-h-svh flex-col overflow-x-clip">
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink-950"
                >
                    Skip to content
                </a>
                <NavBar />
                <main id="main" className="flex-1">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
