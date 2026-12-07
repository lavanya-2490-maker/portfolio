import profilePhoto from '../assets/profile-portrait.jpg';

/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION & DATA
 * ----------------------------------------------------------------------------
 * Beginner-friendly single source of truth!
 * Update your photo, resume link, project GitHub URLs, certificate links,
 * or add new skills/projects right here without touching component code.
 * ============================================================================
 */

export const personalInfo = {
  name: 'Lavanya Rachabattuni',
  shortName: 'Lavanya',
  monogram: 'LR',
  greeting: "Hello, I'm",
  headline: 'Aspiring Software Developer | Python Programmer | Problem Solver',
  roles: [
    'Aspiring Software Developer',
    'Python Programmer',
    'Problem Solver',
    'Computer Science Student',
  ],
  heroIntro:
    'A Computer Science Engineering student passionate about building practical software applications, writing clean Python & web code, and solving real-world problems.',
  fullIntro:
    'I am a Computer Science Engineering student passionate about programming, software development, and building practical applications. I enjoy learning new technologies, solving coding problems, and developing projects that solve real-world problems. I am currently preparing for software development opportunities and looking forward to starting my professional career.',
  degree: 'B.Tech in Computer Science and Engineering',
  college: 'R.V.R. & J.C. College of Engineering',
  graduationYear: '2027',
  location: 'Guntur, Andhra Pradesh, India',
  availability: 'Open to 2027 Placements & Software Internships',

  // To replace your profile photo later:
  // 1. Save your new photo inside src/assets/ (e.g., my-photo.jpg)
  // 2. Update the import at the top of this file!
  profilePhoto,

  // To connect your Resume PDF:
  // Place your PDF at: public/resume/Lavanya_Rachabattuni_Resume.pdf
  resumeUrl: '/resume/Lavanya_Rachabattuni_Resume.pdf',
  resumeFileName: 'Lavanya_Rachabattuni_Resume.pdf',
};

export const socialLinks = {
  linkedin: 'https://linkedin.com/in/rlavanya2005',
  github: 'https://github.com/lavanya-2490-maker',
  email: 'rachabattunilavanya2005@gmail.com',
};

export const aboutContent = {
  paragraphs: [
    'I am currently pursuing my Bachelor of Technology in Computer Science and Engineering (2024–2027) at R.V.R. & J.C. College of Engineering, Guntur. Entering college with a State Rank of 800 in AP ECET sparked my drive to turn strong engineering fundamentals into real, working software.',
    'My programming journey began with Python and core problem solving, and quickly grew into full-stack web fundamentals, relational databases, and machine learning. During my Web Development Internship at SkillDzire, I collaborated on responsive interfaces and improved page load performance through cleaner front-end asset loading.',
    'I love breaking complex problems down into clean, maintainable logic—whether it is building an explainable churn prediction pipeline, automating library records in Python, or optimizing SQL queries. My goal is to launch my career as a Software Developer where I can keep learning and build impactful products.',
  ],
  highlights: [
    { label: 'Education', value: 'B.Tech CSE (2024–2027)' },
    { label: 'Internship', value: 'Web Dev Intern @ SkillDzire' },
    { label: 'AP ECET', value: 'State Rank 800' },
    { label: 'Community', value: 'Active NSS Volunteer' },
  ],
};

/**
 * SKILLS
 * Easy to expand: add any string inside `items` or add a new category object.
 * No fake proficiency percentages—just clear, honest technical areas.
 */
export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'Code2',
    accent: 'purple',
    description: 'Writing clean, readable code for applications and problem solving.',
    items: [
      { name: 'Python', iconName: 'Terminal' },
      { name: 'Java', iconName: 'Coffee' },
    ],
  },
  {
    id: 'database',
    title: 'Database Systems',
    iconName: 'Database',
    accent: 'blue',
    description: 'Designing relational schemas, queries, and data retrieval workflows.',
    items: [
      { name: 'MySQL', iconName: 'Server' },
      { name: 'SQL', iconName: 'Table2' },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    iconName: 'Globe',
    accent: 'pink',
    description: 'Building responsive, accessible, modern user interfaces.',
    items: [
      { name: 'HTML', iconName: 'FileCode2' },
      { name: 'CSS', iconName: 'Palette' },
      { name: 'JavaScript', iconName: 'Braces' },
    ],
  },
  {
    id: 'cs-core',
    title: 'Core Computer Science',
    iconName: 'Cpu',
    accent: 'cyan',
    description: 'Strong academic foundations powering efficient software engineering.',
    items: [
      { name: 'Data Structures', iconName: 'Network' },
      { name: 'Object-Oriented Programming', iconName: 'Boxes' },
      { name: 'DBMS', iconName: 'HardDrive' },
      { name: 'Problem Solving', iconName: 'Lightbulb' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    iconName: 'Wrench',
    accent: 'purple',
    description: 'Daily workflow tools for version control, debugging, and collaboration.',
    items: [
      { name: 'Git', iconName: 'GitBranch' },
      { name: 'GitHub', iconName: 'Github' },
      { name: 'VS Code', iconName: 'Laptop' },
    ],
  },
];

/**
 * PROJECTS
 * Editable placeholders:
 * Replace `githubUrl: null` with your actual repository link when published,
 * e.g., 'https://github.com/lavanya-2490-maker/customer-churn-xai'
 * Replace `liveUrl: null` with a deployed demo link if available.
 */
export const projects = [
  {
    id: 'customer-churn-prediction',
    title: 'Customer Churn Prediction',
    category: 'Machine Learning & Explainable AI',
    status: 'Completed • On GitHub',
    isCompleted: true,
    shortDescription:
      'A machine learning project that predicts customer churn and uses Explainable AI techniques (SHAP & DiCE) with a Streamlit interface to explain predictions.',
    fullDescription:
      'Built an end-to-end Telco Customer Churn prediction pipeline and interactive Streamlit application (app.py) trained on WA_Fn-UseC_-Telco-Customer-Churn.csv. Combines Scikit-learn & LightGBM models with SHAP feature explanations and DiCE counterfactuals to explain why customers churn and what changes reduce churn risk.',
    highlights: [
      'Preprocessed Telco customer dataset and engineered features using Pandas, NumPy & SciPy.',
      'Trained and serialized churn models using Scikit-learn, LightGBM, and Joblib.',
      'Integrated SHAP & DiCE-ML Explainable AI inside a Streamlit web app (app.py).',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'SHAP', 'Streamlit'],
    visualTheme: 'churn',
    githubUrl: 'https://github.com/lavanya-2490-maker/telco-churn-kcem',
    liveUrl: null,
  },
  {
    id: 'library-management-system',
    title: 'Library Management System',
    category: 'Python Core Application',
    status: 'In Progress • Local Build',
    isCompleted: false,
    shortDescription:
      'A Python application designed to manage library books and related records.',
    fullDescription:
      'Engineered a structured Python application to automate library inventory and member record management. Uses CSV file persistence and built-in Python data structures to perform fast search, issue/return tracking, and full CRUD operations.',
    highlights: [
      'Implemented persistent CSV file handling for book catalogs and member records.',
      'Automated Create, Read, Update, and Delete (CRUD) operations with clean validation.',
      'Optimized record lookup using structured Python dictionaries and list indexing.',
    ],
    technologies: ['Python'],
    visualTheme: 'library',
    githubUrl: null, // Paste your GitHub repository URL once uploaded
    liveUrl: null,
  },
  {
    id: 'language-translator-app',
    title: 'Language Translator Application',
    category: 'Python Utility Application',
    status: 'In Progress • Local Build',
    isCompleted: false,
    shortDescription:
      'An application designed to translate text between different languages.',
    fullDescription:
      'Developed a Python-based language translation utility designed for quick, clear cross-language communication. Built with modular input handling and clean translation workflows so users can translate phrases across multiple target languages effortlessly.',
    highlights: [
      'Supports multi-language text input and target language selection.',
      'Modular Python architecture for clean error handling and future UI/API upgrades.',
      'Designed with a focus on usability and reliable text encoding.',
    ],
    technologies: ['Python'],
    visualTheme: 'translator',
    githubUrl: null, // Paste your GitHub repository URL once uploaded
    liveUrl: null,
  },
  {
    id: 'sql-advanced-analytics',
    title: 'SQL Advanced Data Analytics Project',
    category: 'Database & Business Analytics',
    status: 'In Progress • Local Build',
    isCompleted: false,
    shortDescription:
      'Diagnosed key business drivers impacting revenue by analyzing customer behavior, product performance, and sales metrics using advanced SQL.',
    fullDescription:
      'Designed analytical SQL queries in MySQL to evaluate sales trends, customer retention patterns, and product contribution. Restructured complex joins and aggregations to streamline reporting performance.',
    highlights: [
      'Diagnosed 5 key business drivers impacting revenue across sales and customer metrics.',
      'Streamlined complex SQL queries, decreasing data retrieval time by 30%.',
      'Quantified sales initiatives to uncover insights supporting a 10% uplift in targeted sales.',
    ],
    technologies: ['SQL', 'MySQL'],
    visualTheme: 'analytics',
    githubUrl: null, // Paste your GitHub repository URL once uploaded
    liveUrl: null,
  },
];

/**
 * CERTIFICATIONS & ACHIEVEMENTS
 * Replace `verificationUrl: null` and `imageUrl: null` once you upload
 * certificate images or copy your official verification links.
 */
export const certifications = [
  {
    id: 'hackerrank-sql',
    title: 'HackerRank SQL Certification',
    subtitle: 'SQL (Intermediate) Verification',
    issuer: 'HackerRank',
    date: 'May 2026',
    badge: 'Verified Skill',
    description:
      'Validated intermediate relational database querying, complex joins, subqueries, and aggregations.',
    imageUrl: null,
    verificationUrl: null,
  },
  {
    id: 'nptel-wildlife',
    title: 'NPTEL Wildlife Ecology',
    subtitle: 'Elite + Gold Score — 94%',
    issuer: 'NPTEL',
    date: '94% Score',
    badge: 'Top Score 94%',
    description:
      'Completed intensive NPTEL coursework with a 94% final score, demonstrating academic discipline and analytical rigor.',
    imageUrl: null,
    verificationUrl: null,
  },
  {
    id: 'nptel-python',
    title: 'Joy of Computing Using Python',
    subtitle: 'Python Programming & Computational Thinking',
    issuer: 'NPTEL | IIT Madras',
    date: 'May 2026',
    badge: 'IIT Madras',
    description:
      'Hands-on Python programming fundamentals, algorithmic thinking, data structures, and problem solving.',
    imageUrl: null,
    verificationUrl: null,
  },
  {
    id: 'nptel-software-testing',
    title: 'NPTEL Software Testing',
    subtitle: 'Quality Assurance & Testing Methodologies',
    issuer: 'NPTEL',
    date: 'Course Certification',
    badge: 'Core Engineering',
    description:
      'Covered test case design, structural and functional testing techniques, and software quality assurance.',
    imageUrl: null,
    verificationUrl: null,
  },
  {
    id: 'hackerrank-python-java',
    title: 'HackerRank Python & Java Achievements',
    subtitle: 'Problem Solving & Language Proficiency',
    issuer: 'HackerRank',
    date: 'Ongoing Practice',
    badge: 'Coding Track',
    description:
      'Consistent problem-solving practice and coding badges earned across Python and Java programming tracks.',
    imageUrl: null,
    verificationUrl: null,
  },
  {
    id: 'eduskills-java-fullstack',
    title: 'Java Full Stack Developer',
    subtitle: 'EduSkills Virtual Internship',
    issuer: 'EduSkills',
    date: 'Jul 2025 – Dec 2025',
    badge: 'Virtual Internship',
    description:
      'Completed structured full-stack Java training covering backend foundations, web integration, and application design.',
    imageUrl: null,
    verificationUrl: null,
  },
];

export const achievements = [
  {
    title: 'AP ECET State Rank 800',
    detail:
      'Achieved State Rank 800 in AP ECET, securing merit-based admission into R.V.R. & J.C. College of Engineering.',
  },
  {
    title: 'AINCAT 2026 All India Rank',
    detail:
      'Secured an All India Rank in the All India Naukri Campus Aptitude Test evaluating analytical and technical aptitude.',
  },
  {
    title: '50+ Hours Technical Workshops & NSS Volunteer',
    detail:
      'Completed 50+ hours of technical workshops while actively contributing to rural literacy and digital awareness via NSS.',
  },
];

/**
 * EDUCATION & JOURNEY TIMELINE
 */
export const timelineItems = [
  {
    id: 'btech-cse',
    type: 'Education',
    title: 'B.Tech – Computer Science and Engineering',
    organization: 'R.V.R. & J.C. College of Engineering',
    location: 'Guntur, Andhra Pradesh',
    period: '2024 – 2027',
    highlights: [
      'Pursuing Bachelor of Technology in Computer Science and Engineering (Graduating 2027).',
      'Core coursework in Data Structures, Object-Oriented Programming, DBMS, and Software Engineering.',
      'Merit-based admission achieved via AP ECET State Rank 800.',
    ],
  },
  {
    id: 'skilldzire-intern',
    type: 'Internship',
    title: 'Web Development Intern',
    organization: 'SkillDzire',
    location: 'Remote / Virtual',
    period: 'Internship Experience',
    highlights: [
      'Developed and deployed 5+ responsive web pages using HTML5, CSS3, and JavaScript.',
      'Collaborated with teammates to translate UI/UX wireframes into clean, accessible code.',
      'Streamlined asset loading and front-end structure, reducing overall page load times by 15%.',
    ],
  },
];

/**
 * CONTACT FORM CONFIGURATION
 * By default, if `formspreeEndpoint` is null, submitting the form validates all fields,
 * shows a confirmation state, and lets you send directly via your email client (mailto).
 * To receive messages directly in your inbox with zero backend code:
 * 1. Create a free form at https://formspree.io (or https://web3forms.com)
 * 2. Paste your endpoint URL below, e.g. 'https://formspree.io/f/yourFormId'
 */
export const contactConfig = {
  formspreeEndpoint: null,
};
