import { PortfolioData, SkillCategory, ProjectCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming Languages',
  'Frontend Development',
  'Backend Development',
  'Tools & Technologies',
  'Other Skills',
];

export const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Web Development',
  'UI/UX',
  'Mobile App',
  'Other',
];

export const defaultPortfolioData: PortfolioData = {
  personal: {
    name: 'Fatih Abiyyi Arfat',
    heroGreeting: "Hey, I'm Fatih Abiyyi Arfat!",
    heroSubtitle: 'Semester 5 Informatics Student & Creative Developer',
    heroDescription:
      'I sketch ideas on grid paper and turn them into practical, clean, and reliable web applications. Currently studying Informatics at UIN Sunan Kalijaga Yogyakarta—building full-stack projects with Laravel, PHP, TypeScript, and React.',
    heroSketchNote: 'Sketchbook Vol. 05 · Open for 2026 Internships!',
    heroImage: '',
    location: 'Yogyakarta, Indonesia',
    availability: 'Available for Software Engineering & Web Dev Internships',
    stats: [
      { id: 'stat-1', value: '3.89 / 4.0', label: 'Current GPA · Semester 5' },
      { id: 'stat-2', value: '30+', label: 'GitHub Repositories' },
      { id: 'stat-3', value: 'PHP & Laravel', label: 'Primary Backend Stack' },
      { id: 'stat-4', value: 'UIN SUKA', label: 'Yogyakarta, Indonesia' },
    ],
    footerNote: 'Made with curiosity & coffee.',
  },
  about: {
    profileImage: '',
    headline: 'A curious Informatics builder from Yogyakarta who starts every system on grid paper.',
    bio: [
      'I am a Semester 5 Informatics undergraduate at UIN Sunan Kalijaga Yogyakarta passionate about bridging reliable backend architecture—especially with PHP and Laravel—with clean, responsive interfaces. Before opening my code editor, I usually map database schemas and user flows in a physical dot-grid notebook.',
      'Across my coursework and personal builds on GitHub (fatiharfat04), I focus on turning real campus and everyday needs—like event management, clinic queue booking, personal cash flow tracking, and SQL-to-Python compilation—into working software.',
    ],
    university: 'UIN Sunan Kalijaga Yogyakarta',
    degree: 'S1 Informatika (Informatics Engineering)',
    studyPeriod: '2024 – 2028 (Semester 5)',
    gpa: '3.89 / 4.00',
    interests: [
      'Laravel & PHP Full-Stack Web Architecture',
      'React, TypeScript & Modern UI Craft',
      'Database Design & RESTful API Engineering',
      'Python Tooling & Compiler Fundamentals',
    ],
    funFacts: [
      'Starts most coding sprints with a cup of Jogja black coffee and a grid notebook.',
      'Enjoys turning messy ideas into structured Laravel MVC modules.',
      'Maintains 30+ open-source experiments and course projects on GitHub.',
      'Loves exploring compilers, C/C++ algorithms, and clean web interfaces.',
    ],
  },
  skills: [
    // Programming Languages
    { id: 'sk-1', name: 'PHP', category: 'Programming Languages', icon: 'FileCode2', level: 'Advanced' },
    { id: 'sk-2', name: 'TypeScript', category: 'Programming Languages', icon: 'Braces', level: 'Proficient' },
    { id: 'sk-3', name: 'JavaScript', category: 'Programming Languages', icon: 'Code2', level: 'Proficient' },
    { id: 'sk-4', name: 'Python', category: 'Programming Languages', icon: 'Terminal', level: 'Proficient' },
    { id: 'sk-5', name: 'C / C++', category: 'Programming Languages', icon: 'Cpu', level: 'Intermediate' },
    { id: 'sk-6', name: 'SQL', category: 'Programming Languages', icon: 'Database', level: 'Proficient' },

    // Frontend Development
    { id: 'sk-7', name: 'Blade Templates', category: 'Frontend Development', icon: 'Layout', level: 'Advanced' },
    { id: 'sk-8', name: 'React', category: 'Frontend Development', icon: 'Atom', level: 'Proficient' },
    { id: 'sk-9', name: 'Tailwind CSS', category: 'Frontend Development', icon: 'Palette', level: 'Advanced' },
    { id: 'sk-10', name: 'HTML5 & CSS3', category: 'Frontend Development', icon: 'Globe', level: 'Advanced' },

    // Backend Development
    { id: 'sk-11', name: 'Laravel', category: 'Backend Development', icon: 'Server', level: 'Advanced' },
    { id: 'sk-12', name: 'MySQL & PostgreSQL', category: 'Backend Development', icon: 'HardDrive', level: 'Proficient' },
    { id: 'sk-13', name: 'REST APIs', category: 'Backend Development', icon: 'Webhook', level: 'Advanced' },
    { id: 'sk-14', name: 'Node.js', category: 'Backend Development', icon: 'Layers', level: 'Intermediate' },

    // Tools & Technologies
    { id: 'sk-15', name: 'Git & GitHub', category: 'Tools & Technologies', icon: 'GitBranch', level: 'Advanced' },
    { id: 'sk-16', name: 'Composer & Vite', category: 'Tools & Technologies', icon: 'Zap', level: 'Proficient' },
    { id: 'sk-17', name: 'Figma', category: 'Tools & Technologies', icon: 'PenTool', level: 'Proficient' },
    { id: 'sk-18', name: 'Docker', category: 'Tools & Technologies', icon: 'Box', level: 'Intermediate' },

    // Other Skills
    { id: 'sk-19', name: 'UI/UX Wireframing', category: 'Other Skills', icon: 'Compass', level: 'Proficient' },
    { id: 'sk-20', name: 'Database Modeling', category: 'Other Skills', icon: 'BookOpen', level: 'Proficient' },
    { id: 'sk-21', name: 'Agile Teamwork', category: 'Other Skills', icon: 'Users', level: 'Proficient' },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Eventify — Event Management System',
      shortDescription:
        'A full-featured event management web application built with Laravel and Blade templates for organizing campus & community events.',
      fullDescription:
        'Eventify streamlines event creation, participant registration, ticket tracking, and schedule management inside a structured Laravel MVC architecture with clean Blade views.',
      highlights: [
        'Engineered full CRUD event workflows, participant management, and authentication in Laravel.',
        'Built responsive Blade templates backed by relational MySQL tables.',
        'Hosted open-source on GitHub (fatiharfat04/eventify).',
      ],
      techStack: ['Laravel', 'PHP', 'Blade', 'MySQL'],
      category: 'Web Development',
      thumbnail: '/src/assets/images/project_campus_notes_1795356597384.jpg',
      year: '2026',
      githubUrl: 'https://github.com/fatiharfat04/eventify',
      liveUrl: 'https://github.com/fatiharfat04/eventify',
    },
    {
      id: 'proj-2',
      title: 'Hyfee SIMRS — Hospital Queue Booking',
      shortDescription:
        'A PHP-based hospital management & outpatient queue booking system designed to simplify clinic registration and patient scheduling.',
      fullDescription:
        'Hyfee SIMRS tackles crowded clinic waiting rooms by giving patients an online queue booking flow while helping hospital staff manage doctor schedules and queue numbers.',
      highlights: [
        'Implemented patient queue ticketing and polyclinic schedule workflows in PHP.',
        'Designed clear database relations for doctors, patients, and active queue slots.',
        'Published open-source at github.com/fatiharfat04/hyfee-simrs.',
      ],
      techStack: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
      category: 'Web Development',
      thumbnail: '/src/assets/images/project_karya_ui_1795356597634.jpg',
      year: '2026',
      githubUrl: 'https://github.com/fatiharfat04/hyfee-simrs',
      liveUrl: 'https://github.com/fatiharfat04/hyfee-simrs',
    },
    {
      id: 'proj-3',
      title: 'Cash Flow App — Finance Tracker',
      shortDescription:
        'A clean PHP financial tracking app for logging daily income, expenses, and cash balance summaries for students and small teams.',
      fullDescription:
        'Built to make personal budgeting straightforward, Cash Flow App records categorized transactions, computes running balances, and presents clear monthly cash flow summaries.',
      highlights: [
        'Server-side PHP transaction processing with structured income and expense categories.',
        'Instant balance calculation and clean tabular financial reporting.',
        'Open-source repository available at github.com/fatiharfat04/cash-flow-app.',
      ],
      techStack: ['PHP', 'MySQL', 'JavaScript', 'CSS3'],
      category: 'Web Development',
      thumbnail: '/src/assets/images/project_eco_tracker_1795356598747.jpg',
      year: '2026',
      githubUrl: 'https://github.com/fatiharfat04/cash-flow-app',
      liveUrl: 'https://github.com/fatiharfat04/cash-flow-app',
    },
    {
      id: 'proj-4',
      title: 'SQL-to-Python (Pandas) Compiler',
      shortDescription:
        'A Python compiler tool that parses SQL queries and translates them into equivalent executable Python Pandas operations.',
      fullDescription:
        'Created as an exploration of lexical analysis, parsing, and code generation, this compiler bridges declarative SQL query syntax with imperative Python Pandas DataFrame transformations.',
      highlights: [
        'Parses SQL SELECT, WHERE, and aggregation clauses into Python Pandas syntax.',
        'Demonstrates compiler pipeline stages from tokenization to target code output.',
        'Available at github.com/fatiharfat04/sql_to_python-compiler.',
      ],
      techStack: ['Python', 'Pandas', 'Compiler Design', 'SQL'],
      category: 'Other',
      thumbnail: '/src/assets/images/project_algo_canvas_1795356598316.jpg',
      year: '2026',
      githubUrl: 'https://github.com/fatiharfat04/sql_to_python-compiler',
      liveUrl: 'https://github.com/fatiharfat04/sql_to_python-compiler',
    },
    {
      id: 'proj-5',
      title: 'Laravel + React Full-Stack Lab',
      shortDescription:
        'An integration project combining a Laravel PHP backend API with a modern React single-page frontend.',
      fullDescription:
        'Built to practice decoupling a Laravel REST API backend from an interactive React client, focusing on clean API endpoints, state management, and fast frontend rendering.',
      highlights: [
        'Connected Laravel JSON API routes with React client components.',
        'Tested full CRUD lifecycle across PHP backend and JavaScript frontend.',
        'Source code at github.com/fatiharfat04/laract9-yt.',
      ],
      techStack: ['Laravel', 'PHP', 'React', 'REST API'],
      category: 'UI/UX',
      thumbnail: '/src/assets/images/project_campus_notes_1795356597384.jpg',
      year: '2026',
      githubUrl: 'https://github.com/fatiharfat04/laract9-yt',
      liveUrl: 'https://github.com/fatiharfat04/laract9-yt',
    },
    {
      id: 'proj-6',
      title: 'Portfolio Fateeh (TypeScript Edition)',
      shortDescription:
        'A responsive TypeScript web portfolio deployed on Vercel showcasing early frontend engineering and component architecture.',
      fullDescription:
        'An iterative personal web engineering project built in TypeScript and deployed on Vercel to experiment with modern layouts, navigation, and live production deployments.',
      highlights: [
        'Written in TypeScript with modular section components.',
        'Deployed live on Vercel with linked GitHub CI workflow.',
        'Repository at github.com/fatiharfat04/portfolio-fateeh.',
      ],
      techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
      category: 'UI/UX',
      thumbnail: '/src/assets/images/project_karya_ui_1795356597634.jpg',
      year: '2026',
      githubUrl: 'https://github.com/fatiharfat04/portfolio-fateeh',
      liveUrl: 'https://portfolio-fateeh.vercel.app',
    },
  ],
  timeline: [
    {
      id: 'tl-1',
      type: 'experience',
      roleOrMajor: 'Full-Stack Laravel & PHP Developer',
      organization: 'Personal & Academic Projects · Yogyakarta',
      period: '2025 – Present',
      description:
        'Built multiple end-to-end web systems including Eventify (Laravel), Hyfee SIMRS hospital queue booking, and Cash Flow App using PHP, Laravel, Blade, MySQL, and React.',
    },
    {
      id: 'tl-2',
      type: 'experience',
      roleOrMajor: 'Web Programming Practicum & Lab Projects',
      organization: 'Program Studi Informatika · UIN Sunan Kalijaga Yogyakarta',
      period: '2025 – Present',
      description:
        'Developed structured PHP web modules (siNilai, matkul-php, CRUD pages) and Python desktop/compiler applications while collaborating with peers on GitHub.',
    },
    {
      id: 'tl-3',
      type: 'education',
      roleOrMajor: 'S1 Informatika (Semester 5)',
      organization: 'UIN Sunan Kalijaga Yogyakarta',
      period: '2024 – Present',
      description:
        'Focusing on Software Engineering, Web Engineering (PHP/Laravel), Database Systems, Compiler Concepts, and Data Structures & Algorithms.',
    },
    {
      id: 'tl-4',
      type: 'education',
      roleOrMajor: 'Early Algorithms & Programming Foundations',
      organization: 'Independent Study & GitHub Open Source',
      period: '2024 – 2025',
      description:
        'Completed foundational algorithm and OOP projects in C, C++, Python, and JavaScript, documented across public repositories on github.com/fatiharfat04.',
    },
  ],
  certificates: [
    {
      id: 'cert-1',
      name: 'Laravel & Full-Stack Web Engineering Specialization',
      issuer: 'Dicoding Indonesia',
      date: 'January 2026',
      image: '/src/assets/images/cert_badge_illustration_1795356597781.jpg',
      credentialUrl: 'https://github.com/fatiharfat04/eventify',
    },
    {
      id: 'cert-2',
      name: 'Generative AI for Beginners',
      issuer: 'Microsoft Open Curriculum',
      date: 'July 2025',
      image: '/src/assets/images/cert_badge_illustration_1795356597781.jpg',
      credentialUrl: 'https://github.com/fatiharfat04/generative-ai-for-beginners',
    },
    {
      id: 'cert-3',
      name: 'Google UX Design Foundations Certificate',
      issuer: 'Coursera / Google Career Certificates',
      date: 'July 2025',
      image: '/src/assets/images/cert_badge_illustration_1795356597781.jpg',
      credentialUrl: 'https://github.com/fatiharfat04',
    },
  ],
  socials: {
    email: 'fatih.arfat@example.com',
    github: 'https://github.com/fatiharfat04',
    linkedin: 'https://linkedin.com/in/fatiharfat',
    instagram: 'https://instagram.com/fatiharfat.dev',
  },
};
