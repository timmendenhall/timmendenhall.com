import type { Metadata } from 'next';
import { ProjectGallery, Reveal, SectionHeading } from '@/components';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
    title: 'Work',
    description:
        'Selected projects by Tim Mendenhall across web and mobile, with screenshots and video.',
};

export default function WorkPage() {
    return (
        <div className="mx-auto max-w-6xl px-6 pt-36 md:px-10 md:pt-48">
            <Reveal>
                <SectionHeading
                    as="h1"
                    eyebrow={`Work · ${projects.length} projects`}
                    title={
                        <>
                            Selected <em className="text-accent-soft">work</em>
                        </>
                    }
                >
                    Personal projects I&apos;ve designed and built from scratch,
                    and products I&apos;ve helped ship for clients. Open a
                    project for screenshots, video and the story behind it.
                </SectionHeading>
            </Reveal>
            <div className="mt-16 md:mt-20">
                <ProjectGallery projects={projects} filters />
            </div>
        </div>
    );
}
