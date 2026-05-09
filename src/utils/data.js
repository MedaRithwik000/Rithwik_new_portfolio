/**
 * Portfolio Data — Rithwik Meda
 * All content centralized here. Edit to personalize.
 */

export const personalInfo = {
  name: 'Rithwik Meda',
  firstName: 'Rithwik',
  lastName: 'Meda',
  title: 'Business Analyst · Data Analyst · SDE',
  tagline: 'Turning complex data into actionable insights and building intelligent, user-centric digital experiences',
  bio: `I'm a multidisciplinary professional with expertise spanning Business Analysis, Data Analytics, and Software Development. With hands-on experience at EnsuredIT, I bridge the gap between business needs and technical solutions — from stakeholder engagement and data-driven insights to full-stack automation and AI-powered applications.`,
  email: 'medarithwik2003@gmail.com',
  location: 'Hyderabad, India',
  resumeUrl: '#',
  portfolioUrl: 'https://tempo-deployment-7fc3773c-5741-4b87.vercel.app/',
};

export const socialLinks = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/meda-rithwik/', icon: 'linkedin' },
  { name: 'GitHub', url: 'https://github.com/medarithwik000', icon: 'github' },
  { name: 'Email', url: 'mailto:medarithwik2003@gmail.com', icon: 'email' },
];

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const skills = [
  {
    category: 'Programming & Web',
    icon: '◈',
    color: '#8b5cf6',
    items: [
      { name: 'Python', level: 92 },
      { name: 'JavaScript', level: 85 },
      { name: 'HTML / CSS', level: 88 },
      { name: 'SQL', level: 90 },
      { name: 'React', level: 78 },
    ],
  },
  {
    category: 'Data & Analytics',
    icon: '⬡',
    color: '#22d3ee',
    items: [
      { name: 'Pandas / NumPy', level: 92 },
      { name: 'Power BI / Tableau', level: 85 },
      { name: 'Matplotlib / Seaborn', level: 88 },
      { name: 'MySQL', level: 90 },
      { name: 'Jupyter Notebook', level: 95 },
    ],
  },
  {
    category: 'AI & Machine Learning',
    icon: '◬',
    color: '#ec4899',
    items: [
      { name: 'TensorFlow', level: 82 },
      { name: 'GPT-3/4 & Prompt Engineering', level: 88 },
      { name: 'LLM Engineering', level: 80 },
      { name: 'Collaborative Filtering', level: 78 },
      { name: 'Data Preprocessing', level: 90 },
    ],
  },
  {
    category: 'Enterprise & Testing',
    icon: '◇',
    color: '#4ade80',
    items: [
      { name: 'PEGA (CSA & CSSA)', level: 92 },
      { name: 'Talend ETL', level: 85 },
      { name: 'Cypress Automation', level: 88 },
      { name: 'Excel / Data Validation', level: 90 },
      { name: 'Stakeholder Management', level: 85 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Custom Chatbots: Token & Context Optimization',
    description: 'Built specialized chatbots using LLMs with focus on token cost optimization and context management. Developed a DSA instructor bot and a persona-based bot with shortened histories, role-level instructions, and system prompts to reduce token usage while preserving quality.',
    technologies: ['LLMs', 'Prompt Engineering', 'HTML', 'CSS', 'JavaScript'],
    category: 'AI / LLM',
    color: '#8b5cf6',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    date: 'AUG 2025',
  },
  {
    id: 2,
    title: 'AI Companies Financial Market Analysis',
    description: 'Analyzed large-scale financial dataset (2015–2024) of leading AI companies like OpenAI, Google, and Meta. Performed time-series analysis, correlation studies, and generated insights on how R&D investment impacts revenue and how product launches affect stock trends.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Data Visualization', 'Finance'],
    category: 'Data Analytics',
    color: '#22d3ee',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    date: 'DEC 2024',
  },
  {
    id: 3,
    title: 'Recommendation System (Collaborative Filtering)',
    description: 'Developed a collaborative filtering recommendation system using user–item interaction data to deliver personalized top-N movie/product recommendations. Evaluated using Precision@K, Recall@K, and RMSE metrics.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Machine Learning', 'Scikit-learn'],
    category: 'Machine Learning',
    color: '#ec4899',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    date: 'SEPT 2024',
  },
  {
    id: 4,
    title: 'Locker Management System',
    description: 'Built a full application in PEGA for locker purchasing — featuring user registration, document verification, locker selection by type, dynamic pricing display, and integrated payment processing.',
    technologies: ['PEGA', 'System Architecture', 'UI/UX', 'Workflow Design'],
    category: 'Enterprise',
    color: '#4ade80',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
    date: 'JAN 2024',
  },
];

export const experience = [
  {
    id: 1,
    role: 'Business Analyst Intern',
    company: 'EnsuredIT',
    period: 'June 2024 — July 2025',
    type: 'work',
    description: 'Collaborated with cross-functional teams to gather, analyze, and document business requirements. Directly engaged with stakeholders in the Dubai Project to understand needs and deliver actionable insights.',
    highlights: [
      'Improved project efficiency by 30% through problem-solving and product knowledge',
      'Delivered presentations to CEO, co-founder, and company members',
      'Streamlined operations and enhanced overall productivity',
    ],
  },
  {
    id: 2,
    role: 'Data Analyst Intern',
    company: 'EnsuredIT',
    period: 'June 2024 — July 2025',
    type: 'work',
    description: 'Translated complex business requirements into data-driven insights using SQL, Python (Pandas & NumPy), and Excel to clean, structure, and analyze product and user interaction data.',
    highlights: [
      'Elevated operational efficiency by 30% through actionable analytics',
      'Analyzed user interaction and behavioral patterns for product optimization',
      'Ensured data accuracy and accessibility through systematic validation',
    ],
  },
  {
    id: 3,
    role: 'SDE Intern',
    company: 'EnsuredIT',
    period: 'June 2024 — July 2025',
    type: 'work',
    description: 'Focused on frontend end-to-end automation testing using Cypress. Exclusively developed all automation test cases for two products and implemented front-end enhancements.',
    highlights: [
      'Built all automation test cases for two products end-to-end',
      'Generated comprehensive reports, screenshots, and videos for documentation',
      'Communicated test results via email highlighting success/failure metrics',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    institution: 'KL University',
    period: 'April 2020 — April 2024',
    location: 'Hyderabad, India',
    description: 'Specialized in AI, Machine Learning, and Data Analytics.',
  },
  {
    degree: 'Intermediate',
    institution: 'Sri Gayatri Junior College',
    period: 'April 2018 — April 2020',
    location: 'Hyderabad, India',
    description: '',
  },
];

export const certifications = [
  { name: 'Certified Data Science Professional', issuer: 'Professional Certification', year: 'Oct 2025' },
  { name: 'PEGA Certified Senior System Architect', issuer: 'Pegasystems', year: 'Sept 2024' },
  { name: 'TensorFlow Developer Certification', issuer: 'Google / TensorFlow', year: 'Nov 2023' },
  { name: 'PEGA System Architect', issuer: 'Pegasystems', year: 'April 2023' },
];

export const achievements = [
  { metric: '4+', label: 'Projects Delivered' },
  { metric: '4', label: 'Certifications' },
  { metric: '1+', label: 'Years Experience' },
  { metric: '15+', label: 'Technologies' },
];

export const extracurricular = [
  { activity: 'Event Coordinator — Sports Club', period: '2022–2023' },
  { activity: 'Treasurer — Sports Club', period: '2023–2024' },
  { activity: 'Basketball Player', period: '2023-2024' },
];
