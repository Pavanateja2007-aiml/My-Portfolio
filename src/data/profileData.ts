import type {
  CertificateItem,
  EducationItem,
  ExperienceItem,
  PhotoItem,
  ProjectItem,
  SkillCategory,
} from '../utils/portfolioLogic';

export const PROFILE = {
  fullName: 'Vemuri Venkata Satya Markandeya Pavanateja',
  displayName: 'Pavanateja Vemuri',
  heroKicker: 'AI/ML Engineer · Research-Driven Builder · Scientific Thinker',
  location: 'Rajahmundry, Andhra Pradesh, India',
  heroHeadline:
    "I don't just build intelligent systems. I investigate the intelligence behind them.",
  heroParagraphs: [
    'Final-year B.Sc. (Honours) Artificial Intelligence student at Government College (Autonomous), Rajahmundry.',
    'Driven by scientific curiosity and engineering discipline, I explore how algorithms learn, why models behave the way they do, where they fail, and how intelligent systems can be engineered to perform beyond experimentation.',
    'From machine learning research and deep learning architectures to conversational AI, agentic automation, and full-stack deployments — I turn questions into experiments, experiments into systems, and systems into practical solutions.',
  ],
  heroClosingStatement:
    "Studying artificial intelligence isn't just my degree — it's the blueprint for what I am building and what's next.",
  connectClosingMessage:
    'I welcome conversations around AI/ML engineering roles, research internships, collaborative experiments, and thoughtfully engineered intelligent systems.',
  email: 'pavanatejavemuri2007@gmail.com',
  github: 'https://github.com/Pavanateja2007-aiml',
  linkedin: 'https://www.linkedin.com/in/vvsmpt-aiml',
  photographyRepo:
    'https://github.com/Pavanateja2007-aiml/Certifications/tree/main/Interests/Photo%20Graphs',
  resumePdf: '/assets/aistudio/Profile__4__d7c43cfc.pdf',
  portraits: {
    heroColor: {
      src: '/assets/aistudio/Studio_Portrait_of_a_Young_Man_c63ed830.png',
      alt: 'Studio portrait of Pavanateja Vemuri',
    },
    connectMonochrome: {
      src: '/assets/aistudio/Gemini_Generated_Image_5zx2rq5zx2rq5zx2__1__a88bc4d2.png',
      alt: 'Black-and-white formal portrait of Pavanateja Vemuri',
    },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'conversational-ivr',
    title: 'Conversational IVR Modernization Framework',
    subtitle: 'Infosys Springboard 6.0 · Voice AI Middleware',
    summary:
      'Adds a middleware layer so legacy VoiceXML telephone systems can adopt conversational AI (ACS/BAP) without being rebuilt from scratch. Delivered in four milestones over 8 weeks with unit, integration, performance, and end-to-end tests.',
    highlights: [
      'Architected a non-invasive middleware layer connecting legacy VoiceXML phone systems with conversational AI (ACS/BAP).',
      'Delivered across four structured milestones over 8 weeks with full unit, integration, performance, and end-to-end test suites.',
      'Prototyped conversational speech interaction for railway passenger support workflows and deployed live.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'VoiceXML',
      'Twilio',
      'NLU',
      'Speech Recognition',
      'Text-to-Speech',
      'pytest',
      'Postman',
    ],
    status: 'Deployed Live',
    timeline: '8 Weeks',
    githubUrl: 'https://github.com/Pavanateja2007-aiml/IRCTC_IVR',
    liveUrl: 'https://irctc-ivr.vercel.app',
  },
  {
    id: 'forecastinq',
    title: 'ForecastinQ: Inventory and Sales Forecasting',
    subtitle: 'Flask & SQLite Full-Stack Forecasting System',
    summary:
      'Complete inventory management system covering products, stock, sales, customers, suppliers, CSV reports, notifications, and role-based access with moving average, exponential smoothing, and linear regression forecasting.',
    highlights: [
      'Implements moving average, exponential smoothing, and linear regression forecasting with confidence scoring.',
      'Ported cleanly from PHP and MySQL to Python, Flask, and SQLite.',
      'Includes Chart.js reporting dashboards, role-based access control, stock notifications, and CSV export.',
    ],
    stack: ['Python', 'Flask', 'SQLite', 'Jinja2', 'Bootstrap 5', 'Chart.js'],
    status: 'Production Ready',
    timeline: '2026',
    githubUrl: 'https://github.com/Pavanateja2007-aiml/ForecastIQ',
  },
  {
    id: 'daily-job-aggregator',
    title: 'Daily Job Aggregator Agent',
    subtitle: 'Concurrent Multi-Source Scraping & Digest Pipeline',
    summary:
      'Scrapes LinkedIn, Naukri, and Glassdoor concurrently (with an optional API backup), keeps only postings from the last 24 hours, removes duplicates, and emails a formatted HTML digest.',
    highlights: [
      'Runs sources concurrently via Python asyncio so a single blocked site never halts the remaining scrapers.',
      'Validates records with Pydantic schemas, filters to the last 24 hours, and deduplicates with Pandas.',
      'Generates clean HTML digests with Jinja2 and dispatches daily emails via SMTP.',
    ],
    stack: ['Python', 'asyncio', 'Playwright', 'Pandas', 'Pydantic', 'Jinja2', 'SMTP'],
    status: 'Deployed Live',
    timeline: '2026',
    githubUrl: 'https://github.com/Pavanateja2007-aiml/daily_job_aggregator_agent',
    liveUrl: 'https://daily-job-aggregator-version-1.onrender.com',
  },
  {
    id: 'ecoaction-ai',
    title: 'EcoAction AI: Climate Action Planner',
    subtitle: '1M1B Sustainability · UN SDG 13 Initiative',
    summary:
      'Estimates carbon emissions from travel, energy, diet, and waste, and uses the Google Gemini API to generate personalized climate recommendations supporting UN SDG 13.',
    highlights: [
      'Built full-stack with React 19, TypeScript, Tailwind CSS v4, Node.js, Express, and Vite.',
      'Integrates the Google Gemini API for tailored sustainability recommendations across four daily pillars.',
      'Developed during the 1M1B AI & Sustainability Internship with a live interactive demo.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Node.js',
      'Express',
      'Vite',
      'Gemini API',
    ],
    status: 'Live Demo',
    timeline: 'May–June 2026',
    githubUrl: 'https://github.com/Pavanateja2007-aiml',
  },
  {
    id: 'clearair',
    title: 'ClearAir: Urban Air Quality Assistant',
    subtitle: 'Hack2skill Challenge · GenAI Environmental Assistant',
    summary:
      'A GenAI assistant built for the Hack2skill challenge that turns urban air-quality conditions into personalized daily routines, indoor air tips, and greener travel alternatives.',
    highlights: [
      'Translates urban air-quality conditions into actionable health routines and indoor air guidance.',
      'Recommends greener commuting and lower-exposure daily alternatives.',
      'Deployed publicly on Vercel.',
    ],
    stack: ['Generative AI', 'TypeScript', 'React', 'Environmental Data', 'Vercel'],
    status: 'Deployed on Vercel',
    timeline: '2026',
    githubUrl: 'https://github.com/Pavanateja2007-aiml/Urban-Air-Quality-Assistant',
    liveUrl: 'https://urban-air-quality-assistant-wine-delta.vercel.app',
  },
  {
    id: 'ai-verse-3d',
    title: 'AI-Verse 3D Explorer',
    subtitle: 'Modular Browser-Based 3D Exploration Interface',
    summary:
      'An interactive, browser-based 3D exploration interface engineered with a modular structure for integrating custom 3D models and AI interfaces.',
    highlights: [
      'Built with a composable modular structure for plugging in custom 3D models or AI interfaces.',
      'Interactive camera exploration running directly inside the web browser.',
      'Deployed live on Render.',
    ],
    stack: ['WebGL', '3D Interface', 'Modular Architecture', 'JavaScript', 'Render'],
    status: 'Deployed Live',
    timeline: '2026',
    githubUrl: 'https://github.com/Pavanateja2007-aiml/ai-verse-3d-explorer',
    liveUrl: 'https://ai-verse-3d-explorer.onrender.com',
  },
  {
    id: 'lecta-voice',
    title: 'Lecta-Voice (Online-Competitions)',
    subtitle: 'Online Competitions · Documentation In Progress',
    summary:
      'Competition entry built under the Online-Competitions track. Technical documentation and full project write-up are currently being finalized.',
    highlights: [
      'Built and submitted under the Online-Competitions engineering track.',
      'Detailed architectural documentation and write-up in progress.',
    ],
    stack: ['Voice Interface', 'Online Competitions'],
    status: 'Documentation Pending',
    timeline: '2026',
    githubUrl: 'https://github.com/Pavanateja2007-aiml',
  },
  {
    id: 'r-ml-suite',
    title: 'Five End-to-End R Machine Learning Projects',
    subtitle: 'Amaravathi Software Innovations · Statistical ML Suite',
    summary:
      'Five complete machine learning pipelines in R covering spam classification, house price analysis, Titanic survival prediction, movie recommendation, and breast cancer classification.',
    highlights: [
      'Applied Naive Bayes, Random Forest, Linear Regression, K-Means, and recommendation algorithms.',
      'Built using caret, randomForest, e1071, recosystem, and ggplot2 from preprocessing through visualization.',
      'Documented complete workflows and reproducible scripts on GitHub.',
    ],
    stack: ['R', 'caret', 'randomForest', 'e1071', 'recosystem', 'ggplot2'],
    status: 'Five Projects Completed',
    timeline: 'May–June 2026',
    githubUrl: 'https://github.com/Pavanateja2007-aiml/Programming-With-R',
  },
  {
    id: 'servicenow-workflows',
    title: 'ServiceNow Enterprise & Agentic Workflows',
    subtitle: 'ServiceNow AI Internship · ITSM & Automation',
    summary:
      'Automated enterprise workflows built with Flow Designer, paired with ITSM operations, dashboards, automated testing, and agentic AI applied to enterprise work.',
    highlights: [
      'Constructed automated enterprise workflows with Flow Designer and explored automated testing and validation.',
      'Studied ITSM architecture, operational dashboards, and enterprise platform patterns.',
      'Investigated how agentic AI applies to structured enterprise service workflows.',
    ],
    stack: ['ServiceNow', 'Flow Designer', 'ITSM', 'Automated Testing', 'Agentic AI'],
    status: 'Enterprise Suite',
    timeline: 'February–March 2026',
    githubUrl: 'https://github.com/Pavanateja2007-aiml',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'gcr-bsc-ai',
    institution: 'Government College (Autonomous), Rajahmundry',
    period: 'June 2024 – April 2027',
    degree: 'Bachelor of Science (Honours), Artificial Intelligence',
    scoreLabel: 'CGPA',
    scoreValue: '9.35 / 10',
    featured: true,
  },
  {
    id: 'pragati-mpc',
    institution: 'Pragati Junior College',
    period: 'June 2022 – March 2024',
    degree: 'Intermediate · Mathematics, Physics & Chemistry (M.P.C)',
    secondaryDetail: 'Institution: Pragati Junior College, Rajahmundry',
    scoreLabel: 'Marks',
    scoreValue: '946 / 1000',
  },
  {
    id: 'bvm-school',
    institution: 'Bala Vignana Mandir (E.M) School, Rajahmundry',
    period: 'June 2012 – April 2022',
    degree: 'Secondary School Education',
    secondaryDetail: 'Location: Rajahmundry, Andhra Pradesh',
    scoreLabel: 'Marks',
    scoreValue: '504 / 600',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-languages',
    category: 'Programming Languages',
    skills: ['Python', 'R', 'SQL'],
  },
  {
    id: 'ai-ml-dl',
    category: 'AI, Machine Learning & Deep Learning',
    skills: [
      'Scikit-learn',
      'TensorFlow',
      'Keras',
      'PyTorch',
      'XGBoost',
      'LightGBM',
      'OpenCV',
      'NumPy',
      'Pandas',
      'SciPy',
    ],
  },
  {
    id: 'genai-llm',
    category: 'Generative AI & LLM Engineering',
    skills: [
      'Generative AI',
      'LLMs',
      'Google Gemini API',
      'OpenAI API',
      'Hugging Face',
      'LangChain',
      'RAG',
      'Vector Embeddings',
      'Prompt Engineering',
      'AI Agents',
      'Agentic AI',
      'MCP',
    ],
  },
  {
    id: 'backend-apis',
    category: 'Backend Development & APIs',
    skills: ['FastAPI', 'Flask', 'Uvicorn', 'Twilio API', 'Webhooks'],
  },
  {
    id: 'databases-data',
    category: 'Databases & Data Engineering',
    skills: [
      'MySQL',
      'SQLite',
      'MongoDB',
      'PostgreSQL',
      'Data Preprocessing',
      'ETL',
      'Data Analysis',
    ],
  },
  {
    id: 'cloud-devops',
    category: 'Cloud, DevOps & Deployment',
    skills: [
      'AWS',
      'Google Cloud Platform',
      'Microsoft Azure',
      'Docker',
      'Kubernetes',
      'Git',
      'GitHub',
      'Vercel',
      'CI/CD',
    ],
  },
  {
    id: 'data-viz',
    category: 'Data Visualization & Analytics',
    skills: [
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'ggplot2',
      'Power BI',
      'Statistical Analysis',
      'Exploratory Data Analysis',
    ],
  },
  {
    id: 'dev-tools',
    category: 'Development Tools',
    skills: [
      'VS Code',
      'Jupyter Notebook',
      'Google Colab',
      'Kaggle',
      'Postman',
      'Linux',
      'Windows',
      'JupyterLab',
    ],
  },
  {
    id: 'swe-mlops',
    category: 'Software Engineering & MLOps',
    skills: [
      'OOP',
      'DSA',
      'Model Evaluation',
      'Hyperparameter Tuning',
      'Model Optimization',
      'Unit Testing',
      'API Testing',
      'ML Pipelines',
      'Model Deployment',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infosys-ds',
    organization: 'Infosys Springboard',
    role: 'AI & Data Science Intern',
    period: 'September 2026 – October 2026',
    duration: '2 months',
    points: [
      'Worked on AI and data science tasks using Python, applying machine learning concepts to practical problem statements.',
      'Performed data preprocessing, exploratory data analysis, and structured model evaluation.',
      'Documented methodology and findings in clear technical project reports.',
    ],
  },
  {
    id: 'amaravathi-r',
    organization: 'Amaravathi Software Innovations Pvt. Ltd.',
    role: 'R Programming Language Intern',
    period: 'May 2026 – June 2026',
    duration: '2 months',
    points: [
      'Developed five end-to-end machine learning projects in R covering classification, regression, clustering, and recommendation systems.',
      'Applied Naive Bayes, Random Forest, Linear Regression, K-Means, and recommendation algorithms with caret, randomForest, e1071, and recosystem.',
      'Handled preprocessing, exploratory analysis, training, evaluation, and ggplot2 visualizations documented on GitHub.',
    ],
  },
  {
    id: '1m1b-sustainability',
    organization: '1M1B (1 Million for 1 Billion)',
    role: 'AI & Sustainability Intern',
    period: 'May 2026 – June 2026',
    duration: '6 weeks',
    points: [
      'Built EcoAction AI, a full-stack climate action planning application using React, TypeScript, Node.js, and Express.',
      'Integrated the Google Gemini API to generate personalized sustainability recommendations across transport, energy, nutrition, and waste.',
      'Gained production experience in generative AI orchestration, API design, and sustainability-focused software.',
    ],
  },
  {
    id: 'edunet-ai',
    organization: 'Edunet Foundation',
    role: 'Artificial Intelligence Intern',
    period: 'May 2026 – June 2026',
    duration: '6 weeks',
    points: [
      'Completed project-based training in machine learning, Python engineering, and statistical data analysis.',
      'Applied foundational AI concepts to structured real-world problem-solving exercises.',
    ],
  },
  {
    id: 'edunet-cyber',
    organization: 'Edunet Foundation',
    role: 'Cyber Security Intern',
    period: 'March 2026',
    duration: '1 month',
    points: [
      'Explored AI-driven threat detection and security anomaly analysis.',
      'Built foundational cybersecurity literacy through hands-on project-based modules.',
    ],
  },
  {
    id: 'servicenow-ai',
    organization: 'ServiceNow',
    role: 'Artificial Intelligence Intern',
    period: 'February 2026 – March 2026',
    duration: '6 weeks',
    points: [
      'Built automated enterprise workflows using Flow Designer and explored automated testing and validation.',
      'Studied ITSM architecture, operational dashboards, and enterprise platform patterns.',
      'Explored how agentic AI systems apply to enterprise service workflows.',
    ],
  },
  {
    id: 'infosys-ai',
    organization: 'Infosys Springboard',
    role: 'Artificial Intelligence Intern',
    period: 'February 2026 – March 2026',
    duration: '2 months',
    points: [
      'Prototyped a conversational AI and voice-driven assistant for railway passenger support.',
      'Contributed across the full lifecycle: problem analysis, solution design, implementation, testing, and iterative refinement.',
      'Explored speech-based interaction, workflow design, and AI-powered automation.',
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'google-ai',
    title: 'Google AI',
    issuer: 'Google',
    pdfUrl:
      'https://github.com/Pavanateja2007-aiml/Certifications/blob/main/Professional%20Certificates/GOOGLE/Google%20AI.pdf',
    previewSrc: '/assets/certificates/google-ai.jpg',
  },
  {
    id: 'ibm-data-science',
    title: 'IBM Data Science',
    issuer: 'IBM',
    pdfUrl:
      'https://github.com/Pavanateja2007-aiml/Certifications/blob/main/Professional%20Certificates/IBM%20DATA%20SCIENCE/IBM%20Data%20Science.pdf',
    previewSrc: '/assets/certificates/ibm-data-science.jpg',
  },
  {
    id: 'ibm-rag-agentic',
    title: 'IBM RAG and Agentic AI',
    issuer: 'IBM',
    pdfUrl:
      'https://github.com/Pavanateja2007-aiml/Certifications/blob/main/Professional%20Certificates/IBM%20RAG%20AND%20AGENTIC%20AI/IBM%20RAG%20and%20Agentic%20AI.pdf',
    previewSrc: '/assets/certificates/ibm-rag-agentic.jpg',
  },
  {
    id: 'microsoft-aiml',
    title: 'Microsoft AI & ML Engineering',
    issuer: 'Microsoft',
    pdfUrl:
      'https://github.com/Pavanateja2007-aiml/Certifications/blob/main/Professional%20Certificates/MICROSOFT%20AI%26ML%20ENGINEER/Microsoft%20AI%20%26%20ML%20Engineering.pdf',
    previewSrc: '/assets/certificates/microsoft-aiml.jpg',
  },
  {
    id: 'nvidia-ai-infra',
    title: 'AI Infrastructure and Operations Fundamentals',
    issuer: 'NVIDIA',
    pdfUrl:
      'https://github.com/Pavanateja2007-aiml/Certifications/blob/main/Professional%20Certificates/NVIDIA/AI%20Infrastructure%20and%20Operations%20Fundamentals.pdf',
    previewSrc: '/assets/certificates/nvidia-ai-infra.jpg',
  },
  {
    id: 'oxford-genai',
    title: 'Generative and Agentic AI',
    issuer: 'University of Oxford',
    pdfUrl:
      'https://github.com/Pavanateja2007-aiml/Certifications/blob/main/Professional%20Certificates/OXFORD/Generative%20and%20Agentic%20AI.pdf',
    previewSrc: '/assets/certificates/oxford-genai.jpg',
  },
  {
    id: 'vanderbilt-prompt',
    title: 'Prompt Engineering',
    issuer: 'Vanderbilt University',
    pdfUrl:
      'https://github.com/Pavanateja2007-aiml/Certifications/blob/main/Professional%20Certificates/Prompt%20Engineering%20Vanderbilt%20University/Prompt%20Engineering.pdf',
    previewSrc: '/assets/certificates/vanderbilt-prompt.jpg',
  },
];

export const HONORS = [
  {
    title: 'Hack The Matrix — Vibe Coding Hackathon',
    context: 'Honors & Awards · Rapid AI Prototyping',
  },
];

// Exactly six unique existing photographs (excluding hero and connect portraits)
export const PHOTOGRAPHS: PhotoItem[] = [
  {
    id: 'nature-2',
    title: 'Godavari Arch Bridge at Sunset',
    location: 'Andhra Pradesh · Nature Series',
    src: '/assets/photography/nature/nature-2.jpg',
    caption: 'Warm twilight reflections across the river arches captured in natural dusk light.',
  },
  {
    id: 'arunachalam-2',
    title: 'Arunachalam Temple Sanctuary',
    location: 'Arunachalam · Temple Series',
    src: '/assets/photography/temple/arunachalam-2.jpg',
    caption: 'Sculpted temple gopuram framed beneath overcast southern skies.',
  },
  {
    id: 'tirupathi-6',
    title: 'Seshachalam Hills Vista',
    location: 'Tirupathi · Temple Series',
    src: '/assets/photography/temple/tirupathi-6.jpg',
    caption: 'Red stone ridges and forested slopes photographed along the Tirupathi hills.',
  },
  {
    id: 'city-4',
    title: 'Rajahmundry Urban Panorama',
    location: 'City Series · Urban Observation',
    src: '/assets/photography/city/city-4.jpg',
    caption: 'Elevated view across city streets meeting the river horizon.',
  },
  {
    id: 'city-1',
    title: 'Twin Bridges at Golden Hour',
    location: 'City Series · Twilight Study',
    src: '/assets/photography/city/city-1.jpg',
    caption: 'Evening symmetry between historic steel spans and sunlit water.',
  },
  {
    id: 'nature-6',
    title: 'Green Canopy & Cloudscape',
    location: 'Nature Series',
    src: '/assets/photography/nature/nature-6.jpg',
    caption: 'Quiet layered hillside foliage beneath crisp afternoon clouds.',
  },
];
