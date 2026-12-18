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
        slug: 'kristen-bernadette-art',
        title: 'Kristen Bernadette Art',
        client: 'Kristen',
        role: 'Developer',
        platforms: ['Web'],
        tech: [
            'React 19',
            'TinaCMS',
            'GraphQL',
            'React Router',
            'Vite',
            'JavaScript',
            'CSS',
            'Headless CMS',
            'Responsive design',
            'GitHub Pages',
        ],
        summary:
            'A portfolio and storefront for a Michigan painter, built so she can run it herself.',
        description: [
            'A portfolio and storefront for Kristen Bernadette, a Michigan artist who paints moody landscapes and vibrant nature scenes in acrylic. Visitors can browse original paintings with live pricing and availability, see which pieces are offered as fine art prints, and request a commission. A near-black green palette, matted frames, and Fraunces headings give the site a gallery feel and keep the attention on the artwork.',
            "The main goal was a site the artist could run herself, without needing a developer for every update. I chose TinaCMS so she can add paintings, change prices, mark work as sold, and edit pages, prints, and even the commission form questions without touching code. The React front end loads that content through Tina's GraphQL API, so there is no custom server to maintain, and painting inquiries and commission requests open as pre-filled emails to keep the buying process personal.",
        ],
        cover: {
            src: '/projects/kristen-bernadette-art/cover.webp',
            alt: 'Home page with a featured oak tree painting',
        },
        preview: {
            src: '/projects/kristen-bernadette-art/preview.webm',
            poster: '/projects/kristen-bernadette-art/cover.webp',
        },
        media: [
            {
                type: 'video',
                src: '/projects/kristen-bernadette-art/demo.mp4',
                poster: '/projects/kristen-bernadette-art/home.webp',
                alt: 'Walkthrough of the site, from paintings to prints, commissions and the about page',
                caption: 'Demo',
            },
            {
                type: 'image',
                src: '/projects/kristen-bernadette-art/home.webp',
                alt: 'Home page with a featured oak tree painting',
                caption: 'Home',
            },
            {
                type: 'image',
                src: '/projects/kristen-bernadette-art/home-full-page.webp',
                alt: 'Full home page, from the featured painting to the gallery and footer',
                caption: 'Full home page',
            },
            {
                type: 'image',
                src: '/projects/kristen-bernadette-art/gallery.webp',
                alt: 'Gallery of three paintings with prices and availability',
                caption: 'Gallery',
            },
            {
                type: 'image',
                src: '/projects/kristen-bernadette-art/painting-detail.webp',
                alt: 'Detail page for the painting Evening on the Bay',
                caption: 'Painting detail',
            },
            {
                type: 'image',
                src: '/projects/kristen-bernadette-art/prints.webp',
                alt: 'Fine art prints page',
                caption: 'Prints',
            },
            {
                type: 'image',
                src: '/projects/kristen-bernadette-art/commissions.webp',
                alt: 'Commission request form',
                caption: 'Commissions',
            },
            {
                type: 'image',
                src: '/projects/kristen-bernadette-art/about.webp',
                alt: 'About page with a portrait of the artist',
                caption: 'About the artist',
            },
            {
                type: 'image',
                src: '/projects/kristen-bernadette-art/mobile-home.webp',
                alt: 'Home page on a phone',
                caption: 'Home on a phone',
            },
            {
                type: 'image',
                src: '/projects/kristen-bernadette-art/mobile-painting.webp',
                alt: 'Painting detail page on a phone',
                caption: 'Painting on a phone',
            },
        ],
        links: [
            {
                label: 'Live site',
                href: 'https://www.kristenbernadetteart.com/',
            },
        ],
        featured: true,
    },
    {
        slug: 'fixedstep',
        title: 'Fixedstep',
        client: 'Personal project',
        role: 'Creator & Developer',
        platforms: ['Web'],
        tech: [
            'TypeScript',
            'React',
            'Vite',
            'TanStack Router',
            'TanStack Query',
            'CodeMirror',
            'HTML Canvas',
            'Web Workers',
            'Node.js',
            'Hono',
            'Better Auth',
            'PostgreSQL',
            'Drizzle ORM',
            'Zod',
            'QuickJS',
            'WebAssembly',
            'Docker',
            'Pulumi',
            'Google Cloud Run',
            'AWS ECS Fargate',
            'Polar',
            'Vitest',
            'Playwright',
            'pnpm Monorepo',
        ],
        summary:
            'An interactive platform for learning game development by building games right in the browser.',
        description: [
            'Fixedstep is an interactive platform for learning game development by building games right in the browser. Each lesson mixes short readings, quizzes, and hands-on coding: learners write TypeScript in a CodeMirror editor, watch their game run live on an HTML canvas, and get instant feedback from unit tests that run in a Web Worker. "Sim" lessons go further: the learner\'s init / update / render game loop is graded on its simulated state, not on pixels. Progress, XP, streaks and course ratings turn it into a guided path, and a Pro tier unlocks paid lessons.',
            "Under the hood it's a TypeScript pnpm monorepo: a React + Vite SPA, a Hono API on Node with Better Auth, and PostgreSQL through Drizzle ORM, with Zod schemas as the shared contract. On submit, a separate, isolated grader service re-runs the visible and hidden tests in a QuickJS WebAssembly sandbox, and XP is only awarded after that server-side check, so solutions and hidden tests never reach the browser. Course content lives in its own repo and is published through a CLI. The app itself is cloud-neutral and containerized; Pulumi deploys it to GCP (Cloud Run, Cloud SQL) or AWS (ECS Fargate, RDS). Billing goes through Polar, and Vitest plus Playwright cover it end to end.",
        ],
        cover: {
            src: '/projects/fixedstep/cover.webp',
            alt: 'Fixedstep landing page',
        },
        preview: {
            src: '/projects/fixedstep/preview.webm',
            poster: '/projects/fixedstep/cover.webp',
        },
        media: [
            {
                type: 'video',
                src: '/projects/fixedstep/demo.webm',
                poster: '/projects/fixedstep/landing.webp',
                alt: 'Walkthrough of Fixedstep from landing page to finished course',
                caption: 'Demo',
            },
            {
                type: 'image',
                src: '/projects/fixedstep/landing.webp',
                alt: 'Fixedstep landing page with a live wireframe cube demo',
                caption: 'Landing page',
            },
            {
                type: 'image',
                src: '/projects/fixedstep/reading-lesson.webp',
                alt: 'Reading lesson explaining the game loop with code samples',
                caption: 'Reading lesson',
            },
            {
                type: 'image',
                src: '/projects/fixedstep/try-it-playground.webp',
                alt: 'Editable code playground beside a running canvas',
                caption: 'Try it playground',
            },
            {
                type: 'image',
                src: '/projects/fixedstep/tests-failing.webp',
                alt: 'Coding lesson with failing local tests and a hint',
                caption: 'Instant test feedback',
            },
            {
                type: 'image',
                src: '/projects/fixedstep/tests-passing.webp',
                alt: 'Coding lesson with all local tests passing',
                caption: 'Local tests passing',
            },
            {
                type: 'image',
                src: '/projects/fixedstep/submitted-xp.webp',
                alt: 'Lesson passed on the server with XP awarded',
                caption: 'Server-graded submit',
            },
            {
                type: 'image',
                src: '/projects/fixedstep/sim-lesson.webp',
                alt: 'Bouncing ball sim lesson with instructions and editor',
                caption: 'Sim lesson',
            },
            {
                type: 'image',
                src: '/projects/fixedstep/sim-bouncing.webp',
                alt: 'Bouncing ball game running on the canvas',
                caption: 'Game running live',
            },
            {
                type: 'image',
                src: '/projects/fixedstep/sim-submitted.webp',
                alt: 'Bouncing ball game passing the server check',
                caption: 'Sim graded on state',
            },
            {
                type: 'image',
                src: '/projects/fixedstep/quiz.webp',
                alt: 'Completed quiz on variable and fixed timesteps',
                caption: 'Quiz',
            },
            {
                type: 'image',
                src: '/projects/fixedstep/dashboard.webp',
                alt: 'Learner dashboard with streak, XP and course progress',
                caption: 'Dashboard',
            },
        ],
        featured: true,
    },
    {
        slug: 'whiteboard',
        title: 'Whiteboard',
        client: 'Personal project',
        role: 'Creator & Developer',
        platforms: ['Web'],
        tech: [
            'Python',
            'FastAPI',
            'htmx',
            'Jinja2',
            'Server-Sent Events',
            'PostgreSQL',
            'SQLAlchemy',
            'Alembic',
            'PWA',
            'Service Worker',
            'Vanilla JS',
            'CSS',
            'Docker',
            'Docker Compose',
            'Raspberry Pi',
            'pytest',
            'Self-hosted',
        ],
        summary:
            "A small, private web app for a household's daily chores, running on a Raspberry Pi at home.",
        description: [
            'Whiteboard is a small, private web app for a household\'s daily chores. It runs on a Raspberry Pi at home. Tasks are grouped into color-coded categories and appear on a shared daily board based on flexible schedules: daily, certain weekdays, every few days, weeks or months, or one-offs added on the fly. Tap a task and everyone sees who did it and when, instantly. A live connection refreshes every open screen and shows a toast to the other person. Optional "side quests", a Stats page with XP by category and most-skipped chores, and a Rewards system make it a light game: XP turns into gold, which you spend on rewards, pool toward shared co-op goals, or bet on a spin-the-wheel.',
            "It's built to be simple to run and quick on a phone. Pages are rendered on the server with Jinja and htmx, so there's no JavaScript build step. FastAPI and Server-Sent Events handle live updates, and PostgreSQL with SQLAlchemy and Alembic migrations stores the data. It installs to the home screen as a PWA with a service worker that prompts for reloads after a deploy, supports light and dark mode, and ships with Docker Compose, a dev container, a pytest suite and Make targets for deploys and nightly backups.",
        ],
        cover: {
            src: '/projects/whiteboard/cover.webp',
            alt: 'Whiteboard stats, daily board and rewards screens on three phones',
        },
        preview: {
            src: '/projects/whiteboard/preview.webm',
            poster: '/projects/whiteboard/cover.webp',
        },
        media: [
            {
                type: 'video',
                src: '/projects/whiteboard/demo.mp4',
                poster: '/projects/whiteboard/demo-poster.webp',
                alt: 'Walkthrough of Whiteboard on a phone',
                caption: 'Demo',
            },
            {
                type: 'image',
                src: '/projects/whiteboard/hero.webp',
                alt: 'Whiteboard stats, daily board and rewards screens on three phones',
                caption: 'Overview',
            },
            {
                type: 'image',
                src: '/projects/whiteboard/board.webp',
                alt: 'Shared daily board in light and dark mode',
                caption: 'Daily board',
            },
            {
                type: 'image',
                src: '/projects/whiteboard/board-add-sheet.webp',
                alt: 'Sheet for adding a one-off task, in light and dark mode',
                caption: 'Quick add',
            },
            {
                type: 'image',
                src: '/projects/whiteboard/stats.webp',
                alt: 'Stats page with XP by category, in light and dark mode',
                caption: 'Stats',
            },
            {
                type: 'image',
                src: '/projects/whiteboard/rewards.webp',
                alt: 'Rewards page with gold balance and rewards, in light and dark mode',
                caption: 'Rewards',
            },
            {
                type: 'image',
                src: '/projects/whiteboard/rewards-wheel.webp',
                alt: 'Spin-the-wheel game and co-op goal, in light and dark mode',
                caption: 'Spin the wheel',
            },
            {
                type: 'image',
                src: '/projects/whiteboard/settings-tasks.webp',
                alt: 'Task schedule settings in light and dark mode',
                caption: 'Task settings',
            },
            {
                type: 'image',
                src: '/projects/whiteboard/login.webp',
                alt: 'Sign-in screen in light and dark mode',
                caption: 'Sign in',
            },
        ],
        featured: true,
    },
    {
        slug: 'wardfire',
        title: 'Wardfire',
        client: 'Personal project',
        role: 'Creator & Developer',
        platforms: ['Web'],
        tech: [
            'Rust',
            'Tokio',
            'Axum',
            'Bevy ECS',
            'PostgreSQL',
            'SQLx',
            'WebSockets',
            'MessagePack',
            'TypeScript',
            'Three.js',
            'WebGL',
            'Preact',
            'Vite',
            'PWA',
            'Luau',
            'YAML',
            'Playwright',
            'Vitest',
            'Docker',
            'OpenTofu',
            'Caddy',
            'Game Development',
            'Multiplayer',
            'Mobile-first',
        ],
        summary:
            'A browser-based fantasy MMO with a Rust server and a low-poly 3D world, playable on desktop or phone.',
        description: [
            "Wardfire is a browser-based fantasy MMO that runs in a tab on desktop or phone, with no install. It's a skilling game with a deliberate, tick-based rhythm. Players train 18 skills, including woodcutting, mining, smithing, fletching, magic and construction, which feed into each other: gathering supplies crafting, crafting supplies combat, and combat opens new areas. Progress is horizontal, so levels unlock new resources, recipes, regions and quests rather than inflating stats. The low-poly 3D world has its own setting and lore. It opens on an animated night scene with a hilltop wardfire, where distant ward-lights ignite one by one as you sign in.",
            "Under the hood, a Rust server runs an authoritative 600 ms game tick on a bevy_ecs simulation, serves players over WebSockets with a MessagePack protocol, and stores state in PostgreSQL. Wire types are generated into TypeScript straight from the Rust definitions. Content (items, NPCs, drop tables, recipes, spawns) is data-driven YAML, and quests are scripted in Luau. The client is TypeScript, Three.js and Preact, built with Vite and shipped as an installable PWA. It interpolates between server ticks, scales its rendering to fit a phone's budget, and treats phones and desktop as equal targets. Every client change is verified by Playwright end-to-end tests against a real throwaway server, and its hosting is defined as code with OpenTofu, Docker and Caddy.",
        ],
        cover: {
            src: '/projects/wardfire/cover.webp',
            alt: 'Wardfire title screen with a burning hilltop wardfire at night',
        },
        preview: {
            src: '/projects/wardfire/preview.webm',
            poster: '/projects/wardfire/cover.webp',
        },
        media: [
            {
                type: 'video',
                src: '/projects/wardfire/demo.mp4',
                poster: '/projects/wardfire/title-screen.webp',
                alt: 'Wardfire gameplay, from signing in to woodcutting and combat',
                caption: 'Demo',
            },
            {
                type: 'image',
                src: '/projects/wardfire/title-screen.webp',
                alt: 'Wardfire title screen with a burning hilltop wardfire at night',
                caption: 'Title screen',
            },
            {
                type: 'image',
                src: '/projects/wardfire/character-creation.webp',
                alt: 'Character creator with body, hair and clothing options',
                caption: 'Character creation',
            },
            {
                type: 'image',
                src: '/projects/wardfire/town-skills.webp',
                alt: 'Town square with the skills panel open',
                caption: 'Town and skills',
            },
            {
                type: 'image',
                src: '/projects/wardfire/woodcutting.webp',
                alt: 'Player chopping trees beside the inventory panel',
                caption: 'Woodcutting',
            },
            {
                type: 'image',
                src: '/projects/wardfire/combat.webp',
                alt: 'Player fighting in a dirt clearing with the combat panel open',
                caption: 'Combat',
            },
            {
                type: 'image',
                src: '/projects/wardfire/thornhollow-overview.webp',
                alt: 'Wide view over the town of Thornhollow',
                caption: 'Thornhollow',
            },
            {
                type: 'image',
                src: '/projects/wardfire/phone-title.webp',
                alt: 'Title screen on a phone',
                caption: 'Title screen on a phone',
            },
            {
                type: 'image',
                src: '/projects/wardfire/phone-world.webp',
                alt: 'Game world with touch controls on a phone',
                caption: 'Playing on a phone',
            },
        ],
    },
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
