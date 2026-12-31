export const PROFILE = {
  name: 'MADHUMITHA M',
  title: 'B.Tech CSE Graduate · UI/UX Design & Web Development',
  tagline: 'UI/UX Designer | Web Developer | Classical Dancer',
  summary:
    'Computer Science and Engineering graduate with a foundation in UI/UX design and responsive web development. Completed a UI/UX Design internship at Tarcin Robotics, Madurai, in February 2025. Interested in creating clear, user-friendly digital experiences and applying design principles alongside web technologies. Along with my technical journey, I have dedicated several years to Classical Bharatanatyam and successfully completed my Arangetram in 2018.',
  profileImage: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.39.59_PM_466f141c.jpeg',
  resumeUrl: '/assets/aistudio/Madhumitha_M_UI___UX_Resume_dbf2be63.pdf',
  resumeFileName: 'Madhumitha_M_UI_UX_Resume.pdf',
  generalResumeUrl: '/assets/aistudio/MADHUMITHA_M_RESUME_f1fde696.pdf',
  generalResumeFileName: 'Madhumitha_M_CSE_Resume.pdf',
  contact: {
    phone: '+91 9791048337',
    phoneHref: 'tel:+919791048337',
    email: 'madhumukundan2003@gmail.com',
    emailHref: 'mailto:madhumukundan2003@gmail.com',
    location: 'Chennai, Tamil Nadu',
    area: 'Velachery, Chennai, Tamil Nadu',
    linkedinUrl: 'https://www.linkedin.com/in/madhumitha-mukundan-95a685290/',
    githubUrl: 'https://github.com/MadhumithaMukundan',
    behanceUrl: 'https://www.behance.net/madhum29',
  },
};

export interface InternshipItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  focusAreas: string[];
}

export const INTERNSHIPS: InternshipItem[] = [
  {
    role: 'UI/UX Design Intern',
    company: 'Tarcin Robotics',
    location: 'Madurai',
    period: 'February 2025',
    highlights: [
      'Participated in UI/UX design activities during the internship.',
      'Gained practical exposure to user interface design and usability considerations.',
    ],
    focusAreas: ['UI/UX Design', 'User Flows', 'Usability Considerations', 'Responsive Layouts'],
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  location: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech Computer Science and Engineering',
    institution: 'Periyar Maniammai Institute of Science and Technology',
    period: '2021–2025',
    scoreLabel: 'CGPA',
    scoreValue: '8.32',
    location: 'Thanjavur, Tamil Nadu',
  },
  {
    degree: 'Higher Secondary (HSC)',
    institution: 'Vana Vani Higher Secondary School',
    period: '2020–2021',
    scoreLabel: 'Percentage',
    scoreValue: '80%',
    location: 'Chennai, Tamil Nadu',
  },
  {
    degree: 'Higher Secondary (HSC)',
    institution: 'Bethel Matriculation Higher Secondary School',
    period: '2020–2021',
    scoreLabel: 'Percentage',
    scoreValue: '80%',
    location: 'Chennai, Tamil Nadu',
  },
];

export interface SkillItem {
  name: string;
  discipline: string;
  focus: string;
  iconKey:
    | 'code'
    | 'palette'
    | 'python'
    | 'server'
    | 'database'
    | 'coffee'
    | 'chart'
    | 'pie'
    | 'layers'
    | 'monitor';
}

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    name: 'UI/UX Design',
    discipline: 'Design · Experience',
    focus: 'Intuitive user flows, visual consistency, and human-centered interfaces',
    iconKey: 'layers',
  },
  {
    name: 'Responsive Web Design',
    discipline: 'Frontend · Multi-Device',
    focus: 'Adaptive layouts crafted seamlessly across mobile, tablet, and desktop',
    iconKey: 'monitor',
  },
  {
    name: 'HTML5',
    discipline: 'Frontend · Semantic Markup',
    focus: 'Accessible structure and standards-compliant web architecture',
    iconKey: 'code',
  },
  {
    name: 'CSS3',
    discipline: 'Frontend · Visual Styling',
    focus: 'Modern layouts, Flexbox, Grid, and fluid motion transitions',
    iconKey: 'palette',
  },
  {
    name: 'Python',
    discipline: 'Programming · Scripting',
    focus: 'Algorithmic problem solving, automation, and analytics workflows',
    iconKey: 'python',
  },
  {
    name: 'Data Analytics',
    discipline: 'Analytics · Insights',
    focus: 'Exploratory analysis and extracting patterns from structured datasets',
    iconKey: 'chart',
  },
  {
    name: 'Data Visualization',
    discipline: 'Analytics · Storytelling',
    focus: 'Translating quantitative metrics into clear visual narratives',
    iconKey: 'pie',
  },
  {
    name: 'PHP',
    discipline: 'Backend · Web Logic',
    focus: 'Server-side request handling, form processing, and dynamic views',
    iconKey: 'server',
  },
  {
    name: 'MySQL',
    discipline: 'Database · Relational Data',
    focus: 'Schema design, structured queries, and normalized CRUD operations',
    iconKey: 'database',
  },
  {
    name: 'Java Fundamentals',
    discipline: 'Programming · OOP',
    focus: 'Object-oriented design and application logic for enterprise systems',
    iconKey: 'coffee',
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  architectureNote: string;
  outcome: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'responsive-website-development',
    index: '01',
    title: 'Responsive Website Development',
    category: 'Full-Stack Web · UI/UX Design',
    summary:
      'Built responsive, user-friendly websites using HTML, CSS, PHP, and MySQL with a strong focus on intuitive UI/UX design and smooth user journeys.',
    highlights: [
      'Built responsive websites using HTML, CSS, PHP, and MySQL.',
      'Focused on UI/UX design and user experience with consistent visual hierarchy.',
      'Structured server-side PHP templates connected to normalized MySQL tables.',
    ],
    stack: ['HTML5', 'CSS3', 'PHP', 'MySQL', 'UI/UX Design'],
    architectureNote:
      'Designed mobile-first responsive grids paired with clean PHP backend handlers and MySQL persistence so content scales gracefully across viewports.',
    outcome:
      'Delivered cohesive, fast-loading web interfaces prioritizing accessibility, visual clarity, and effortless navigation.',
  },
  {
    id: 'student-management-system',
    index: '02',
    title: 'Student Management System',
    category: 'Java Application · Database Engineering',
    summary:
      'Developed a Java-based internet application for managing student records with reliable database operations for storing, retrieving, and updating academic profiles.',
    highlights: [
      'Developed a Java-based application with structured object-oriented architecture.',
      'Implemented database operations for storing, retrieving, and managing student records efficiently.',
      'Streamlined academic record lookup and administrative data updates.',
    ],
    stack: ['Java Fundamentals', 'Database Operations', 'MySQL', 'Backend Logic'],
    architectureNote:
      'Built modular Java classes handling validation and CRUD database transactions to ensure data integrity across student enrollment and academic records.',
    outcome:
      'Replaced manual record lookups with fast, consistent, and searchable database-backed student administration.',
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  domain: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Academy Cloud Foundations',
    issuer: 'Amazon Web Services',
    domain: 'Cloud Computing',
  },
  {
    title: 'AWS Academy Graduate',
    issuer: 'Amazon Web Services',
    domain: 'Cloud Architecture',
  },
  {
    title: 'Introduction to MongoDB',
    issuer: 'ICT Academy',
    domain: 'NoSQL Databases',
  },
  {
    title: 'ICT Academy Python Programming',
    issuer: 'ICT Academy',
    domain: 'Programming',
  },
  {
    title: 'DBMS Design and Development',
    issuer: 'Ulektz',
    domain: 'Database Systems',
  },
  {
    title: 'The Joy of Computing Using Python',
    issuer: 'NPTEL',
    domain: 'Computer Science',
  },
];

export const STRENGTHS = [
  {
    title: 'Leadership',
    description: 'Guiding collaborative teams with calm clarity, initiative, and accountability.',
  },
  {
    title: 'Decision Making',
    description: 'Evaluating trade-offs thoughtfully to move projects forward with confidence.',
  },
  {
    title: 'Problem Solving',
    description: 'Breaking down technical and creative challenges into structured, workable solutions.',
  },
  {
    title: 'Teamwork',
    description: 'Partnering smoothly across disciplines to deliver shared engineering and cultural goals.',
  },
];

export const LANGUAGES = [
  {
    name: 'English',
    proficiency: 'Professional Working Fluency',
  },
  {
    name: 'Tamil',
    proficiency: 'Native Proficiency',
  },
];

export const DANCE_HIGHLIGHTS = [
  'Trained Classical Bharatanatyam Dancer',
  'Successfully completed Arangetram in 2018',
  'Participated in cultural performances and stage events',
  'Developed discipline, confidence, stage presence, and artistic expression',
];

export interface DanceTimelineStage {
  step: string;
  title: string;
  period: string;
  description: string;
}

export const DANCE_TIMELINE: DanceTimelineStage[] = [
  {
    step: '01',
    title: 'Dance Training',
    period: 'Foundational Years',
    description:
      'Dedicated rigorous training in traditional Bharatanatyam adavus, tala (rhythm), hasta mudras, and classical abhinaya.',
  },
  {
    step: '02',
    title: 'Stage Performances',
    period: 'Sabha & Cultural Events',
    description:
      'Performed across cultural festivals and stage recitals, cultivating poise, musicality, and audience connection.',
  },
  {
    step: '03',
    title: 'Arangetram 2018',
    period: 'Milestone Debut · 2018',
    description:
      'Completed solo Bharatanatyam Arangetram recital, presenting the traditional margam repertoire before gurus and patrons.',
  },
  {
    step: '04',
    title: 'Continued Cultural Participation',
    period: '2018 – Present',
    description:
      'Sustained artistic expression through thematic recitals and institutional events alongside Computer Science studies.',
  },
];

export type DancePhotoCategory =
  | 'Arangetram'
  | 'Dance Performance'
  | 'Traditional Costume'
  | 'Stage Highlights';

export interface DancePhoto {
  id: string;
  src: string;
  title: string;
  category: DancePhotoCategory;
  caption: string;
  year: string;
  isArangetramFeatured?: boolean;
}

export const ARANGETRAM_GALLERY: DancePhoto[] = [
  {
    id: 'arangetram-felicitation',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.40.00_PM_217b79b9.jpeg',
    title: 'Arangetram Felicitation & Nataraja Blessing',
    category: 'Arangetram',
    caption:
      'Receiving the sacred Nataraja memento on stage after completing the solo Bharatanatyam Arangetram in 2018.',
    year: '2018',
    isArangetramFeatured: true,
  },
  {
    id: 'arangetram-garland-balance',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.40.02_PM__1__47c78abf.jpeg',
    title: 'Margam Finale — Ekapaada Grace',
    category: 'Arangetram',
    caption:
      'Poised single-leg balance framed by traditional marigold garlands during the Arangetram stage presentation.',
    year: '2018',
    isArangetramFeatured: true,
  },
  {
    id: 'arangetram-dynamic-arch',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.40.01_PM__3__217f71c5.jpeg',
    title: 'Rhythmic Alarippu & Jathi Execution',
    category: 'Arangetram',
    caption:
      'Dynamic geometric alignment and ghungroo rhythm captured mid-performance during the Arangetram recital.',
    year: '2018',
    isArangetramFeatured: true,
  },
  {
    id: 'arangetram-abhinaya-garland',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.40.02_PM_60be2bf1.jpeg',
    title: 'Navarasa Expression in Orange & Olive Silk',
    category: 'Arangetram',
    caption:
      'Vivid facial storytelling (abhinaya) and intricate mudra posture in classic temple silk attire.',
    year: '2018',
    isArangetramFeatured: true,
  },
];

export const DANCE_MASONRY_GALLERY: DancePhoto[] = [
  ...ARANGETRAM_GALLERY,
  {
    id: 'perf-krishna-flute',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.40.01_PM__2__1b3940c1.jpeg',
    title: 'Murali Mudra — Devotional Storytelling',
    category: 'Dance Performance',
    caption:
      'Depicting Krishna with the flute mudra and expressive gaze during a classical thematic recital.',
    year: 'Stage Recital',
  },
  {
    id: 'highlight-spotlight-recline',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.40.01_PM__1__a4ec528d.jpeg',
    title: 'Warm Spotlight — Serene Stage Pose',
    category: 'Stage Highlights',
    caption:
      'Intimate low-key stage lighting highlighting a sculptural classical floor posture and temple jewellery.',
    year: 'Stage Highlight',
  },
  {
    id: 'costume-pink-blue-studio',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.40.00_PM__1__9886c2a2.jpeg',
    title: 'Magenta & Cobalt Zari Aharya',
    category: 'Traditional Costume',
    caption:
      'Studio portrait showcasing traditional pleated fan-front Bharatanatyam costume, salangai, and Kemp ornaments.',
    year: 'Traditional Costume',
  },
  {
    id: 'costume-violet-gold-stage',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.40.00_PM__2__15c15f7e.jpeg',
    title: 'Royal Violet & Gold Silk Ensemble',
    category: 'Traditional Costume',
    caption:
      'Full-length stage stance in rich violet, blue, and gold silk with jasmine-adorned kondai and netti chutti.',
    year: 'Traditional Costume',
  },
  {
    id: 'perf-seated-abhinaya',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_4.40.01_PM_a987b39e.jpeg',
    title: 'Seated Padam & Emotive Grace',
    category: 'Dance Performance',
    caption:
      'Expressive seated abhinaya sequence bathed in stage illumination, reflecting years of classical discipline.',
    year: 'Dance Performance',
  },
];
