export interface Role {
    company: string;
    title: string;
    period: string;
    highlights: string[];
}

export const experience: Role[] = [
    {
        company: 'Blue Collar Customs',
        title: 'Senior Full-stack Developer',
        period: '2026 (until August)',
        highlights: [
            'React',
            'Laravel PHP',
            'MySQL',
            'Optimizing and rebuilding a Customer and Inventory Management (CIM) system',
        ],
    },
    {
        company: 'Indeed',
        title: 'Software Engineer II-2',
        period: 'Sep 2021 — Jul 2025',
        highlights: [
            'React web development',
            'Datadog logging and monitoring',
            'Figma designs',
            'GraphQL',
            'Spring Framework',
            'Mentor',
        ],
    },
    {
        company: 'Bounteous',
        title: 'Lead Developer',
        period: 'Sep 2018 — Sep 2021',
        highlights: [
            'React web development',
            'React Native app development',
            'Angular 5+',
            'Career coach',
            'Architect',
            'Leader',
        ],
    },
    {
        company: 'FlashRecruit',
        title: 'Software Development Lead',
        period: 'Mar 2016 — Sep 2018',
        highlights: [
            'Architect',
            'React web development',
            'React Native app development',
            'Node.js back end',
            'Team leader',
        ],
    },
    {
        company: 'MeridianRx',
        title: 'Senior Software Engineer',
        period: 'Aug 2015 — Mar 2016',
        highlights: ['React web development'],
    },
    {
        company: 'Optum, Inc.',
        title: 'Technical Lead',
        period: 'Jul 2013 — Aug 2015',
        highlights: [
            'Angular 1 web development',
            'AEM development',
            'Development team manager',
            'Team leader',
        ],
    },
    {
        company: 'Grand River, Inc.',
        title: 'Software Engineer',
        period: '2012 — 2013',
        highlights: ['Magento web development', 'e-Commerce'],
    },
];

export const education = {
    school: 'DeVry University',
    degree: 'BSA, Game and Simulation Programming',
    period: '2005 — 2009',
    note: 'Vice President of the Student Game Dev Group',
};

export const skills: { label: string; items: string[] }[] = [
    {
        label: 'Primary',
        items: [
            'TypeScript',
            'React',
            'React Native',
            'Node.js',
            'PHP / Laravel',
        ],
    },
    {
        label: 'Platforms & CMS',
        items: [
            'AEM',
            'Drupal',
            'WordPress',
            'Magento',
            'Magnolia',
            'Concrete5',
        ],
    },
    {
        label: 'Also worked with',
        items: [
            'C',
            'C++',
            'C#',
            'Python',
            'Rust',
            'Java',
            'VB.NET',
            'GraphQL',
            'MySQL',
        ],
    },
];

export const links = {
    github: 'https://github.com/timmendenhall',
    linkedin: 'https://www.linkedin.com/in/timmendenhall/',
    resumePdf: '/Tim_Mendenhall_Resume.pdf',
    resumeDocx: '/Tim_Mendenhall_Resume.docx',
};
