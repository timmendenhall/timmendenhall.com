/**
 * Portfolio projects shown on /work (and the featured ones on the home page).
 *
 * To add a project:
 *   1. Put its media in /public/projects/<slug>/ (png, jpg, webp, mp4, webm).
 *      Keep videos short (5–20s), muted-friendly, and ideally < 8 MB.
 *      Give every video a `poster` image so something shows before it loads.
 *   2. Add an entry below. Paths are relative to /public, starting with "/".
 *
 * `cover`   – the image on the card.
 * `preview` – optional short looping video that plays when the card is hovered.
 * `media`   – the gallery shown when the project is opened.
 */

export type ProjectMedia =
    | {
          type: 'image';
          src: string;
          alt: string;
          caption?: string;
      }
    | {
          type: 'video';
          src: string;
          poster?: string;
          alt: string;
          caption?: string;
      };

export interface ProjectCover {
    src: string;
    alt: string;
    /** 'contain' suits logos; 'cover' suits screenshots. Default: 'cover'. */
    fit?: 'cover' | 'contain';
    /** Panel colour behind a 'contain' image. Default: paper. */
    background?: string;
}

export type Platform = 'Web' | 'iOS' | 'Android' | 'Desktop';

export interface Project {
    slug: string;
    title: string;
    client: string;
    /** e.g. the agency the work was done through. */
    context?: string;
    year?: string;
    role: string;
    platforms: Platform[];
    tech: string[];
    /** One sentence for the card. */
    summary: string;
    /** Paragraphs for the detail view. */
    description: string[];
    cover: ProjectCover;
    preview?: { src: string; poster?: string };
    media: ProjectMedia[];
    links?: { label: string; href: string }[];
    featured?: boolean;
}

export const projects: Project[] = [
    {
        slug: 'ati-customer-portal',
        title: 'Customer Portal',
        client: 'ATI Physical Therapy',
        context: 'Bounteous',
        role: 'Front-end Architect',
        platforms: ['iOS', 'Android', 'Web'],
        tech: ['React Native', 'React Native Web', 'Azure B2C', 'Fastlane'],
        summary:
            'One codebase for the patient portal across iOS, Android and the web.',
        description: [
            'I set up the foundation of the project in React Native and React Native Web. That included CI/CD for native with Fastlane and AppCenter, Azure pipelines for builds and deployment, Azure B2C for user management, and more.',
            'I led a team of three front-end engineers, set the coding standards and reviewed pull requests. I worked closely with the client, design, developers, project managers and business analysts to keep the team unblocked and moving toward its goals.',
        ],
        cover: {
            src: '/projects/ati/dashboard.png',
            alt: 'ATI patient portal dashboard',
        },
        media: [
            {
                type: 'image',
                src: '/projects/ati/dashboard.png',
                alt: 'Patient dashboard',
                caption: 'Dashboard',
            },
            {
                type: 'image',
                src: '/projects/ati/home-exercise-program.png',
                alt: 'Home exercise program',
                caption: 'Home Exercise Program',
            },
            {
                type: 'image',
                src: '/projects/ati/progress.png',
                alt: 'Patient progress tracking',
                caption: 'My Progress',
            },
        ],
        featured: true,
    },
    {
        slug: 'mars-treat-town',
        title: 'Treat Town',
        client: 'Mars',
        context: 'Bounteous',
        role: 'Front-end Architect',
        platforms: ['iOS', 'Android', 'Web'],
        tech: ['React Native', 'React Native Web', 'PlayFab', 'CI/CD'],
        summary:
            'A Halloween app with mini-games, shipped to native and web on a very tight deadline.',
        description: [
            'This was my first React Native and React Native Web project. I set up the project foundation and the code sharing between the native and web apps. I helped lead developers, reviewed pull requests and worked with our experience design teams to launch on a very tight deadline.',
            'I also handled CI/CD for the web app. Working closely with Mars, I built a pipeline for code diagnostics to make sure our code met their standards. I helped triage bug fixes and security findings from penetration testing, and took ownership of much of our asset management and server-side scripts in PlayFab.',
            'I gave input on the design of some of the mini-games and led a smaller team that built them. By the end of the project I was fixing and finishing the last mini-game, Grave Escape.',
        ],
        cover: {
            src: '/projects/mars/logo.png',
            alt: 'Mars logo',
            fit: 'contain',
        },
        media: [
            {
                type: 'image',
                src: '/projects/mars/logo.png',
                alt: 'Mars logo',
            },
        ],
        featured: true,
    },
    {
        slug: 'caesars-booking-engine',
        title: 'Booking Engine',
        client: 'Caesars Entertainment',
        context: 'Bounteous',
        role: 'Front-end Developer',
        platforms: ['Web'],
        tech: ['React', 'A/B Testing'],
        summary:
            'Co-built a new Rewards experience that won its A/B test and became permanent.',
        description: [
            'The booking engine was already live and well established when I joined the team. I got up to speed quickly and worked on both bug fixes and new features.',
            'I co-developed a new look and feel for the Rewards system. It went into an A/B test, raised sales, and became permanent.',
        ],
        cover: {
            src: '/projects/caesars/logo.png',
            alt: 'Caesars Entertainment logo',
            fit: 'contain',
        },
        media: [
            {
                type: 'image',
                src: '/projects/caesars/logo.png',
                alt: 'Caesars Entertainment logo',
            },
        ],
    },
    {
        slug: 'vsp-member-portal',
        title: 'Member Portal',
        client: 'VSP Vision Care',
        context: 'Bounteous',
        role: 'Front-end Developer',
        platforms: ['Web'],
        tech: ['Angular', 'REST APIs', 'API Mocking'],
        summary:
            "Features for VSP's member portal, rebuilt from scratch in Angular.",
        description: [
            "This was my first project at Bounteous. I worked on the new Angular build of VSP's member portal, taking on features such as customer registration, editing member information, social media integration and more.",
            'One challenge was working with the back-end teams to make sure the APIs were correct and complete. We tracked API status for each feature and endpoint and worked with those teams to get them production ready. We also set up an easy way to return mock responses if critical services went down.',
        ],
        cover: {
            src: '/projects/vsp/logo.jpg',
            alt: 'VSP logo',
            fit: 'contain',
            background: '#ffffff',
        },
        media: [
            {
                type: 'image',
                src: '/projects/vsp/logo.jpg',
                alt: 'VSP logo',
            },
        ],
    },
];

export const featuredProjects = projects.filter((p) => p.featured);
