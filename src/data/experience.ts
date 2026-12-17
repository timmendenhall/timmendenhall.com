export interface Role {
    company: string;
    title: string;
    period: string;
    highlights: string[];
}

export const experience: Role[] = [
    {
        company: 'Blue Collar Customs',
        title: 'Senior Full-Stack Developer',
        period: 'Jan 2026 — Aug 2026',
        highlights: [
            'Led modernization and optimization of a Customer and Inventory Management (CIM) platform using React, TypeScript, Laravel, and MySQL.',
            'Refactored legacy systems to improve performance, maintainability, and developer productivity.',
            'Partnered directly with business stakeholders to modernize a mission-critical customer and inventory management platform supporting day-to-day operations.',
            'Leveraged GitHub Copilot to accelerate development workflows while maintaining code quality.',
        ],
    },
    {
        company: 'Indeed',
        title: 'Software Engineer II-2',
        period: 'Sep 2021 — Jul 2025',
        highlights: [
            'Led development of customer-facing features within a large-scale React, TypeScript, and GraphQL microfrontend ecosystem, collaborating across teams of 5–10 engineers, product managers, and QA partners.',
            'Owned A/B testing initiatives from planning through analysis, partnering with product managers to define success metrics, implement monitoring, and evaluate business impact.',
            'Built and maintained accessible user experiences aligned with accessibility standards and inclusive design principles.',
            'Utilized Datadog dashboards, monitoring, and logging to maintain production reliability and troubleshoot issues.',
            'Collaborated across multiple engineering teams and repositories to deliver scalable solutions while maintaining consistency across a federated architecture.',
            'Mentored engineers through code reviews and technical guidance.',
            'Leveraged Claude Code and AI-assisted development workflows to improve productivity.',
        ],
    },
    {
        company: 'Bounteous',
        title: 'Lead Developer',
        period: 'Sep 2018 — Sep 2021',
        highlights: [
            'Led architecture and development of TypeScript-based React, React Native, and React Native Web applications deployed across web, iOS, and Android.',
            'Established reusable TypeScript component systems and scalable application architectures.',
            'Worked closely with clients, experience design, QA, project management, and engineering teams to deliver complex web and mobile applications across multiple industries.',
            'Mentored developers and established engineering standards.',
        ],
    },
    {
        company: 'FlashRecruit',
        title: 'Lead Software Engineer',
        period: 'Mar 2016 — Sep 2018',
        highlights: [
            'Modernized platform architecture by building a new Node.js API server and separating web, mobile, and integrations.',
            'Rebuilt frontend systems using React and TypeScript, sharing code across web and mobile applications.',
            'Led a team through website redesign, API launch, and mobile application releases.',
            'Integrated numerous third-party recruiting platforms and services.',
        ],
    },
    {
        company: 'MeridianRx',
        title: 'Software Engineer',
        period: 'Aug 2015 — Mar 2016',
        highlights: [
            'Architected a React-based single-page application for a Pharmacy Benefit Management (PBM) platform.',
            'Developed healthcare software supporting prescription and pharmacy workflows.',
            'Built Node.js REST APIs and implemented Redux and Webpack for scalable healthcare applications.',
        ],
    },
    {
        company: 'Optum, Inc.',
        title: 'Senior Web Developer and Technical Lead',
        period: 'Jul 2013 — Aug 2015',
        highlights: [
            'Developed Node.js APIs and core components for healthcare portals used across internal work streams.',
            'Led development efforts for private health exchange initiatives.',
            'Led and coordinated a distributed team of more than 10 JavaScript developers across multiple healthcare technology initiatives.',
            'Partnered with business leaders to estimate, plan, and deliver healthcare technology solutions.',
        ],
    },
    {
        company: 'The Grand River, Inc.',
        title: 'Web Developer',
        period: 'Jun 2012 — Jul 2013',
        highlights: [
            'Built back-end e-commerce solutions for large-scale clients using PHP and the Magento framework.',
            'Created reusable Magento modules sold and used for multiple clients.',
            'Converted client websites into Magento sites through data imports and exports, custom Magento theming and module integrations to manage payments, order tracking and analytics.',
            "Developed and architected a learning management software solution using PHP, MySQL, and the Concrete5 framework, used for TGIF's internal employee training.",
        ],
    },
    {
        company: 'Applied Systems',
        title: 'Software Developer',
        period: 'Oct 2010 — Jun 2012',
        highlights: [
            'Completed new functionality features within enterprise insurance management software using Visual Basic .NET and transaction-based MS SQL.',
            'Assisted in software stabilization by fixing defects.',
            'Created client SQL scripts used for imports, exports, patches and data cleanup.',
            'Integrated MS Word dynamic documents with Visual Basic for Applications.',
            'Developed automated scripts for end-to-end testing of the software using an internally developed scripting language.',
        ],
    },
];

export const education = {
    school: 'DeVry University',
    degree: 'B.S., Game and Simulation Programming',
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
};
