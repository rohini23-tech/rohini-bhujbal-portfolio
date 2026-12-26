
/**
 * ROHINI BHUJBAL - PERSONAL PORTFOLIO
 * Central Portfolio Configuration
 */

export const PROFILE = {
  firstName: 'Rohini',
  lastName: 'Bhujbal',
  fullName: 'Rohini Bhujbal',
  monogram: 'RB',

  role: 'AI & Data Science Engineering Student',
  year: 'Third Year',
  location: 'Maharashtra, India',
  availability: 'Open to Internship Opportunities',

  avatarImage: '/images/profile-avatar.jpeg',
  avatarIsPlaceholder:false ,

  rotatingRoles: [
    'AI & DS Engineering Student',
    'Python Developer',
    'Aspiring Software Engineer',
    'Machine Learning Enthusiast',
  ],

  heroIntro:
    'I am a third-year Artificial Intelligence and Data Science engineering student passionate about Python, Machine Learning, and Web Development. I enjoy building practical projects and continuously improving my technical skills.',

  aboutParagraphs: [
    "Hello! I am Rohini Bhujbal, a third-year B.E. student specializing in Artificial Intelligence and Data Science. I am interested in software development, Python programming, and emerging AI technologies.",

    'I enjoy learning new technologies and applying my knowledge through practical projects. My goal is to become a skilled software engineer and contribute to meaningful real-world applications.',
  ],

  focusPillars: [
    {
      id: 'python',
      title: 'Python Development',
      description:
        'Building practical applications and developing programming skills using Python.',
      accent: 'purple',
    },
    {
      id: 'ai',
      title: 'Artificial Intelligence',
      description:
        'Exploring Machine Learning, NLP, data processing, and intelligent applications.',
      accent: 'blue',
    },
    {
      id: 'web',
      title: 'Web Development',
      description:
        'Learning modern web technologies and creating interactive user interfaces.',
      accent: 'cyan',
    },
  ],

  quickFacts: [
    { label: 'Location', value: 'Maharashtra, India' },
    { label: 'Degree', value: 'B.E. AI & Data Science' },
    { label: 'Academic Year', value: 'Third Year' },
    { label: 'Status', value: 'Open to Internships' },
  ],

  socials: {
    github: {
      label: 'GitHub',
      handle: 'github.com/rohini23-tech',
      url: 'https://github.com/rohini23-tech',
      configured: true,
    },

    linkedin: {
     label: 'LinkedIn',
     handle: 'Rohini Bhujbal',
     url: 'https://www.linkedin.com/in/rohini-bhujbal-2896b134b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
     configured: true,
   },

    email: {
      label: 'Email',
      address: 'bhujbalrohini5@gmail.com',
      configured: true,
    },
  },
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Journey' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'ai-ds', label: 'AI & Data Science' },
  { id: 'web-tools', label: 'Web & Tools' },
];

export const SKILLS = [
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    categoryLabel: 'Programming Language',
    focus: 'Learning & Projects',
    level: 70,
    accent: 'cyan',
    summary: 'Python programming, scripting, and practical application development.',
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    category: 'ai-ds',
    categoryLabel: 'AI & ML',
    focus: 'Learning',
    level: 55,
    accent: 'purple',
    summary: 'Understanding ML concepts, classification, and model training.',
  },
  {
    id: 'scikit-learn',
    name: 'Scikit-learn',
    category: 'ai-ds',
    categoryLabel: 'ML Library',
    focus: 'Project Experience',
    level: 60,
    accent: 'blue',
    summary: 'TF-IDF, Logistic Regression, and basic model evaluation.',
  },
  {
    id: 'pandas',
    name: 'Pandas',
    category: 'ai-ds',
    categoryLabel: 'Data Analysis',
    focus: 'Learning & Projects',
    level: 65,
    accent: 'cyan',
    summary: 'DataFrames, data cleaning, and CSV file operations.',
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'ai-ds',
    categoryLabel: 'Scientific Computing',
    focus: 'Learning',
    level: 55,
    accent: 'blue',
    summary: 'Arrays and basic numerical operations.',
  },
  {
    id: 'streamlit',
    name: 'Streamlit',
    category: 'web-tools',
    categoryLabel: 'App Framework',
    focus: 'Project Experience',
    level: 65,
    accent: 'purple',
    summary: 'Creating interactive Python-based applications and dashboards.',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'languages',
    categoryLabel: 'Query Language',
    focus: 'Learning',
    level: 55,
    accent: 'cyan',
    summary: 'Basic SQL queries, filtering, and database operations.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'languages',
    categoryLabel: 'Programming Language',
    focus: 'Learning',
    level: 50,
    accent: 'purple',
    summary: 'JavaScript fundamentals and interactive web development.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'web-tools',
    categoryLabel: 'Web Technology',
    focus: 'Learning',
    level: 65,
    accent: 'blue',
    summary: 'Creating structured web pages using HTML.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'web-tools',
    categoryLabel: 'Styling',
    focus: 'Learning',
    level: 60,
    accent: 'cyan',
    summary: 'Styling responsive web pages and layouts.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'web-tools',
    categoryLabel: 'Version Control',
    focus: 'Project Experience',
    level: 60,
    accent: 'purple',
    summary: 'Managing repositories and uploading projects.',
  },
];

export const PROJECTS = [
  {
    id: 'sentiment-analysis-dashboard',
    featured: true,
    badge: 'Featured Project',
    index: '01',

    title: 'AI Sentiment Analysis Dashboard',

    subtitle:
      'Machine Learning based text sentiment classification application',

    description:
      'An interactive Machine Learning application that classifies text sentiment using TF-IDF feature extraction and Logistic Regression. Built using Python and Streamlit, the application provides sentiment predictions and maintains prediction history through CSV files.',

    highlights: [
      'Text preprocessing and TF-IDF vectorization',
      'Logistic Regression classification model',
      'Interactive Streamlit dashboard',
      'CSV-based prediction history',
      'Python and Scikit-learn integration',
    ],

    tags: [
      'Python',
      'Machine Learning',
      'TF-IDF',
      'Logistic Regression',
      'Streamlit',
      'Pandas',
    ],

    image: '/images/sentiment-dashboard.jpg',

    imageAlt: 'AI Sentiment Analysis Dashboard',

    githubUrl:
      'https://github.com/rohini23-tech/AI-Sentiment-Analysis',

    githubConfigured: true,

    liveDemoUrl: '',

    liveDemoConfigured: false,

    hasInteractivePreview: true,
  },
];

export const UPCOMING_PROJECT_SLOTS = [
  {
    index: '02',
    label: 'Coming Soon',
    title: 'Upcoming Python Project',
    description:
      'A new Python development project will be added here.',
    tags: ['Python', 'Development'],
  },
  {
    index: '03',
    label: 'Coming Soon',
    title: 'Upcoming Web Project',
    description:
      'An upcoming web development project will be showcased here.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
];

export const EXPERIENCE_SECTION = {
  currentStatus: {
    label: 'Current Status',
    title: 'Open to Internship Opportunities',
    period: '2026',
    organization: 'India - Remote & On-site',
    description:
      'Currently looking for internship opportunities where I can apply my programming knowledge, improve my technical skills, and gain practical industry experience.',
    tags: [
      'Python',
      'AI & ML',
      'Frontend Development',
      'Software Development',
    ],
  },

  learningTracks: [
    {
      id: 'track-python',
      period: 'Ongoing',
      title: 'Python & Machine Learning',
      description:
        'Practicing Python programming, data preprocessing, Machine Learning concepts, and practical projects.',
      skills: ['Python', 'Pandas', 'Scikit-learn'],
    },
    {
      id: 'track-web',
      period: 'Ongoing',
      title: 'Frontend Development',
      description:
        'Learning web development fundamentals and building responsive user interfaces.',
      skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
  ],

  entries: [],
};

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering',
    field: 'Artificial Intelligence and Data Science',
    institution: 'Dr. D. Y. Patil Technical Campus',
    location: 'Varale, Talegaon, Maharashtra',
    startYear: '2024',
    endYear: '2028',
    status: 'Currently Pursuing',
    description:
      'Third-year engineering student focused on Artificial Intelligence, Data Science, Python, and software development.',
  },
];

// Add real certificates here when available.
export const CERTIFICATIONS = [];
