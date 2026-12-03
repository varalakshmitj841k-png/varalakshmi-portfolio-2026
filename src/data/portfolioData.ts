export type ProjectCategory = 'All' | 'AI & ML' | 'Web App';
export type SkillCategory = 'All' | 'Languages' | 'Web & UI' | 'Data & Tools';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  description: string;
  approach: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  fallbackGradient: string;
}

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  focus: string;
}

export const PROFILE = {
  name: 'Varalakshmi T J',
  role: 'AI & ML Engineering Student',
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  university: 'REVA University',
  email: 'varalakshmitj841k@gmail.com',
  githubUrl: 'https://github.com/varalakshmitj',
  linkedinUrl: 'https://www.linkedin.com/in/varalakshmitj',
  resumePath: '/Varalakshmi_TJ_Resume.pdf',
  heroImage: '/src/assets/images/hero_aiml_abstract_1796273158371.jpg',
  heroIntro:
    'Undergraduate engineering student at REVA University exploring machine learning systems, structured programming, and clean web applications.',
  aboutParagraphs: [
    'I am a B.Tech student specializing in Artificial Intelligence and Machine Learning at REVA University. My work sits at the intersection of applied machine learning, core software engineering, and modern full-stack web interfaces.',
    'From building AI-assisted assessment and agricultural early-warning concepts to designing responsive React applications backed by relational databases, I enjoy turning complex problem statements into clear, reliable software.'
  ],
};

export const HERO_SUMMARY_STRIP = [
  {
    label: 'Academic Track',
    value: 'B.Tech AI & ML',
  },
  {
    label: 'Institution',
    value: 'REVA University',
  },
  {
    label: 'Primary Focus',
    value: 'AI Systems & Web Engineering',
  },
  {
    label: 'Core Technologies',
    value: 'Python · React · Next.js · SQL',
  },
];

export const EDUCATION_DETAILS = {
  degree: 'Bachelor of Technology (B.Tech)',
  specialization: 'Artificial Intelligence and Machine Learning',
  institution: 'REVA University',
  focusAreas: [
    'Machine Learning & Pattern Recognition',
    'Data Structures & Algorithmic Problem Solving',
    'Database Management & SQL Modeling',
    'Full-Stack Web Application Development',
  ],
};

export const SKILLS: SkillItem[] = [
  {
    name: 'C',
    category: 'Languages',
    focus: 'Structured programming, memory fundamentals, and algorithmic logic',
  },
  {
    name: 'Python',
    category: 'Languages',
    focus: 'AI/ML workflows, data preprocessing, and model experimentation',
  },
  {
    name: 'JavaScript',
    category: 'Languages',
    focus: 'Interactive browser logic, asynchronous APIs, and DOM engineering',
  },
  {
    name: 'HTML',
    category: 'Web & UI',
    focus: 'Semantic document architecture and accessible markup structure',
  },
  {
    name: 'CSS',
    category: 'Web & UI',
    focus: 'Responsive layouts, typography hierarchy, and modern styling systems',
  },
  {
    name: 'React',
    category: 'Web & UI',
    focus: 'Component-driven user interfaces, hooks, and stateful client apps',
  },
  {
    name: 'Next.js',
    category: 'Web & UI',
    focus: 'Structured React routing, SSR concepts, and full-stack web patterns',
  },
  {
    name: 'SQL',
    category: 'Data & Tools',
    focus: 'Relational schema design, structured queries, and data integrity',
  },
  {
    name: 'Git',
    category: 'Data & Tools',
    focus: 'Branching workflows, commit history management, and version control',
  },
  {
    name: 'GitHub',
    category: 'Data & Tools',
    focus: 'Repository collaboration, code review, and project documentation',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sahara',
    index: '01',
    title: 'SAHARA',
    subtitle: 'AI-Based Stress and Trauma Assessment System',
    category: 'AI & ML',
    summary:
      'An AI-driven assessment system designed to evaluate stress and trauma indicators through structured analysis and supportive digital workflows.',
    description:
      'SAHARA is an artificial intelligence system focused on early stress and trauma screening. It combines structured questionnaire indicators with intelligent pattern evaluation to organize risk signals clearly and responsibly for timely support.',
    approach: [
      'Structured multi-factor stress and trauma indicator scoring pipeline',
      'AI-assisted pattern classification to highlight elevated distress markers',
      'Calm, accessible interface focused on clarity and privacy-aware presentation',
    ],
    stack: ['Python', 'Machine Learning', 'AI Assessment', 'Web Interface'],
    image: '/src/assets/images/project_sahara_ai_1796273159980.jpg',
    imageAlt: 'Translucent glass layers and calm resonance waves representing the SAHARA AI assessment system',
    fallbackGradient: 'from-[#16123B] via-[#1E1B4B] to-[#0B1026]',
  },
  {
    id: 'cropshield-ai',
    index: '02',
    title: 'CropShield AI',
    subtitle: 'AI-Based Crop Disease Early Warning System',
    category: 'AI & ML',
    summary:
      'An intelligent early warning system built to help identify crop disease patterns early and reduce agricultural yield loss.',
    description:
      'CropShield AI applies machine learning analysis to detect signs of plant stress and crop disease at an early stage, helping surface actionable warnings before symptoms spread across fields.',
    approach: [
      'Automated symptom and visual pattern analysis for early anomaly detection',
      'Structured risk categorization to prioritize timely preventive action',
      'Clean diagnostic summary view tailored for rapid decision-making',
    ],
    stack: ['Python', 'Artificial Intelligence', 'Predictive Modeling', 'Web UI'],
    image: '/src/assets/images/project_cropshield_ai_1796273160902.jpg',
    imageAlt: 'Botanical leaf under precision optical diagnostic grid representing CropShield AI',
    fallbackGradient: 'from-[#0D1E2E] via-[#14193D] to-[#080D1F]',
  },
  {
    id: 'library-management-system',
    index: '03',
    title: 'Library Management System',
    subtitle: 'React and Supabase Full-Stack Application',
    category: 'Web App',
    summary:
      'A modern web application built with React and Supabase to manage book catalogs, member records, and borrowing workflows.',
    description:
      'A responsive Library Management System combining a modular React frontend with a Supabase relational backend to streamline catalog search, availability tracking, and lending operations.',
    approach: [
      'Component-based React UI for searching, filtering, and managing catalog entries',
      'Supabase PostgreSQL integration for structured book and circulation records',
      'Clean validation and state updates across issue and return workflows',
    ],
    stack: ['React', 'JavaScript', 'Supabase', 'SQL', 'CSS'],
    image: '/src/assets/images/project_library_system_1796273161330.jpg',
    imageAlt: 'Modern architectural dark library shelving representing the Library Management System',
    fallbackGradient: 'from-[#141738] via-[#1D163B] to-[#0A0E22]',
  },
];
