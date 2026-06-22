import { Project, Skill, JourneyStep, Certification } from './types';

export const portfolioOwner = {
  name: 'Abilesh.L',
  role: 'Aspiring Data Analyst | Computer Science Engineering Student | Data & AI Enthusiast',
  tagline: 'Exploring data, discovering insights, and turning information into meaningful decisions.',
  headline: 'Transforming complexity into visual discovery.',
  email: 'abilesh.cs24@avsenggcollege.ac.in',
  linkedin: 'https://www.linkedin.com/in/abilesh-l-data-analyst', // standard descriptive placeholder
  github: 'https://github.com/Abilesh-cs',
  institution: 'AVS Engineering College',
  degree: 'Bachelor of Engineering in Computer Science and Engineering',
  currentYear: 'Third Year Student',
  message: "I am always eager to learn, collaborate, and explore opportunities in Data Analytics and technology. Let's connect and build something impactful together.",
  aboutStory: [
    'I am a third-year B.E Computer Science and Engineering student at AVS Engineering College with a growing passion for Data Analytics, Artificial Intelligence, and technology.',
    'My interest in data comes from the ability to transform raw information into meaningful insights. I enjoy exploring datasets, identifying patterns, and discovering knowledge that can support better decision-making.',
    'I am continuously improving my technical skills and building practical experience in databases, data analysis, and AI technologies.'
  ]
};

export const relevantCoursework = [
  { title: 'Database Management Systems', iconName: 'Database' },
  { title: 'Data Structures & Algorithms', iconName: 'Cpu' },
  { title: 'Artificial Intelligence', iconName: 'Brain' },
  { title: 'Machine Learning Fundamentals', iconName: 'Compass' },
  { title: 'Software Engineering', iconName: 'Code' },
  { title: 'Statistics Fundamentals', iconName: 'Sigma' },
  { title: 'Programming Concepts', iconName: 'Terminal' }
];

export const skillsData: Skill[] = [
  // Databases
  { name: 'SQL (Learning)', level: 60, category: 'Database', description: 'Query operations, joins, aggregations' },
  { name: 'Database Querying', level: 55, category: 'Database', description: 'Structured filtering and data retrieval' },
  { name: 'Database Design Concepts', level: 50, category: 'Database', description: 'ER Diagrams, normalization basics' },
  
  // Data Analytics
  { name: 'Data Cleaning Concepts', level: 75, category: 'Data Analytics', description: 'Handling missing values, outlier detection' },
  { name: 'Data Exploration', level: 65, category: 'Data Analytics', description: 'Summary statistics, distribution plotting' },
  { name: 'Data Visualization Fundamentals', level: 60, category: 'Data Analytics', description: 'Creating effective graphs and storytelling charts' },
  { name: 'Analytical Thinking', level: 85, category: 'Data Analytics', description: 'Deconstructing real-world business challenges' },
  
  // Programming
  { name: 'Python for Data Analysis (Learning)', level: 50, category: 'Programming', description: 'Pandas, NumPy, and Matplotlib libraries' },
  
  // AI Tools
  { name: 'Google AI Studio', level: 75, category: 'AI Tools', description: 'Prompt framing, API parameters & prototyping' },
  { name: 'ChatGPT', level: 85, category: 'AI Tools', description: 'Automating tasks, code debugging assistance' },
  { name: 'AI-assisted productivity tools', level: 80, category: 'AI Tools', description: 'Copilot, v0, and high efficiency ideation' },
  
  // Soft Skills
  { name: 'Communication', level: 85, category: 'Soft Skills' },
  { name: 'Team Collaboration', level: 80, category: 'Soft Skills' },
  { name: 'Problem Solving', level: 80, category: 'Soft Skills' },
  { name: 'Critical Thinking', level: 75, category: 'Soft Skills' },
  { name: 'Adaptability', level: 85, category: 'Soft Skills' },
  { name: 'Continuous Learning', level: 95, category: 'Soft Skills' }
];

export const journeySteps: JourneyStep[] = [
  {
    phase: '01',
    title: 'Collect Data',
    description: 'Acquiring datasets from databases, files (CSV/JSON), and APIs, recognizing relevant parameters.',
    iconName: 'DatabaseBackup',
    color: 'from-blue-500 to-cyan-400',
    sampleAction: 'FETCH dataset FROM sales_records_2026'
  },
  {
    phase: '02',
    title: 'Clean Data',
    description: 'Replacing null elements, formatting string cases, normalizing units, and preparing clean tables.',
    iconName: 'Eraser',
    color: 'from-cyan-400 to-purple-500',
    sampleAction: 'df.dropna(subset=["revenue"])'
  },
  {
    phase: '03',
    title: 'Analyze Data',
    description: 'Running aggregations, segmentation, cohort metrics, and locating seasonal trends.',
    iconName: 'Search',
    color: 'from-purple-500 to-indigo-500',
    sampleAction: 'SELECT category, SUM(sales) GROUP BY category'
  },
  {
    phase: '04',
    title: 'Visualize Insights',
    description: 'Drawing high-impact charts, maps, cluster boards or interactive filters for stakeholders.',
    iconName: 'BarChart3',
    color: 'from-indigo-500 to-pink-500',
    sampleAction: 'plt.plot(sales_months) | PowerBI rendering rgb'
  },
  {
    phase: '05',
    title: 'Generate Meaningful Decisions',
    description: 'Translating visual trends into clear corporate goals, cost reductions, and structural expansions.',
    iconName: 'Lightbulb',
    color: 'from-pink-500 to-emerald-400',
    sampleAction: '"Boost inventory on Category A based on +34% YoY growth"'
  }
];

export const projectsData: Project[] = [
  {
    id: 'sales-dashboard',
    title: 'Sales Data Analysis Dashboard',
    description: 'Analyzing business sales data to identify trends, product performance, and revenue insights.',
    tools: ['Excel', 'SQL', 'Power BI'],
    expectedOutcomes: [
      'Sales trend analysis across 4 global regions',
      'Identification of top-performing products with >30% margin',
      'Actionable recommendations for inventory restructuring'
    ],
    status: 'In Progress',
    category: 'Sales & Revenue Analytics',
    mockDataSummary: 'Interactive sales dataset simulator (10,000 corporate logs across electronics, home goods, and apparel categories).'
  },
  {
    id: 'student-performance',
    title: 'Student Performance Analysis',
    description: 'Analyzing academic datasets to identify key societal and academic patterns affecting student performance grades.',
    tools: ['Python', 'Pandas', 'Data Visualization', 'Seaborn'],
    expectedOutcomes: [
      'Identification of correlation between study hours, sleep quality, and exam averages',
      'Automated distribution plots showing student outcome groups',
      'Proposing tailored study intervention trigger guidelines'
    ],
    status: 'In Progress',
    category: 'Academic Analytics',
    mockDataSummary: 'Simulated cohort statistics representing 500 undergraduate tracking profiles with metrics.'
  },
  {
    id: 'customer-segmentation',
    title: 'Customer Segmentation Analysis',
    description: 'Performing customer behavior analysis and clusters to identify distinct demographic groupings and spending trends.',
    tools: ['Python', 'Data Visualization', 'Machine Learning Fundamentals'],
    expectedOutcomes: [
      'RFM (Recency, Frequency, Monetary) scores calculated per profile',
      'Grouping of customer personas into VIPs, Loyalists, Occasional, and Churn-Risk',
      'Optimized targeting guidelines for email discount campaigns'
    ],
    status: 'Upcoming',
    category: 'Marketing Analytics',
    mockDataSummary: 'Transactional clustering pipeline using high-efficiency heuristics.'
  }
];

export const futureRoadmap = [
  {
    period: 'Q3 - Q4 2026',
    milestones: [
      'Master SQL and advanced complex querying concepts (Subqueries, Window functions, CTEs)',
      'Develop strong, clean Python scripting for data wrangling'
    ]
  },
  {
    period: 'Q1 - Q2 2027',
    milestones: [
      'Build fully-interactive and dynamic Power BI / Tableau dashboards',
      'Solve multiple public datasets on Kaggle to practice real-world analytical case studies'
    ]
  },
  {
    period: 'Q2 2027 onwards',
    milestones: [
      'Secure a Summer / Fall Data Analyst Internship to gain active industry experience',
      'Contribute to open-source data analytics and intelligence communities'
    ]
  }
];

export const certificationsRoadmap: Certification[] = [
  { name: 'SQL for Data Analytics', provider: 'HackerRank & Coursera', status: 'In Progress', iconName: 'Database' },
  { name: 'Python for Data Analysis', provider: 'Kaggle & freeCodeCamp', status: 'In Progress', iconName: 'Code2' },
  { name: 'Microsoft Excel Skills for Business', provider: 'Macquarie University', status: 'Upcoming', iconName: 'Sheet' },
  { name: 'Power BI Data Analyst Associate', provider: 'Microsoft PL-300 Coursework', status: 'Upcoming', iconName: 'BarChart' },
  { name: 'Data Visualization and Storytelling', provider: 'Google Career Certificates', status: 'Upcoming', iconName: 'Presentation' }
];
