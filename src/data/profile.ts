export type ProjectCategory = 'AI & ML' | 'Web & PWA' | 'Games';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory[];
  problem: string;
  built: string;
  flowSteps?: string[];
  techStack: string[];
  image: string;
  imageAlt: string;
  isDeviceFramed?: boolean;
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  id: 'programming' | 'aiml' | 'web' | 'cloud' | 'tools';
  label: string;
  ringIndex: number;
  accentColor: string;
  description: string;
  skills: string[];
}

export interface RoadmapStage {
  id: string;
  stageNumber: string;
  title: string;
  status: 'Done' | 'In Progress' | 'Next';
  skills: string[];
  proofProject: string;
  summary: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  meta?: string;
  category: 'AI & ML' | 'Cloud & Data' | 'Programming' | 'Web & Platform';
  pdfPath?: string;
}

export interface CodingProfile {
  platform: 'LeetCode' | 'CodeChef';
  url: string;
  handle: string;
  streakNote: string;
}

export interface CodingAchievement {
  title: string;
  detail: string;
  linkLabel?: string;
  linkUrl?: string;
}

/**
 * Marked Placeholders — fill these in when ready.
 * Never fabricate URLs.
 */
export const PLACEHOLDERS = {
  // Drop your resume PDF into public/ (e.g. public/Harsha_Vardhan_Maradana_Resume.pdf)
  // and set this to './Harsha_Vardhan_Maradana_Resume.pdf'
  RESUME_PDF_URL: './Harsha_Vardhan_Maradana_Resume.pdf',
  EDU2EMPLOY_LIVE_URL: '',
  EDU2EMPLOY_REPO_URL: '',
  PIMS_LIVE_URL: 'https://public-issue-management-system.pages.dev/',
  PIMS_REPO_URL: 'https://github.com/harshavardhanm08/PIMS-Public-Issue-Management-System',
  FITLIFE_LIVE_URL: 'https://fitlife-pro-web.netlify.app/',
  FITLIFE_REPO_URL: '',
  AI_RESUME_LIVE_URL: '',
  AI_RESUME_REPO_URL: '',
  SALES_FORECAST_LIVE_URL: '',
  SALES_FORECAST_REPO_URL: '',
  HARXORA_LIVE_URL: 'https://harxora-vibez.harshas.workers.dev/',
  HARXORA_REPO_URL: 'https://github.com/harshavardhanm08/harxora-vibez',
  STUDYAI_LIVE_URL: 'https://harxora-studyai.onrender.com',
  STUDYAI_REPO_URL: 'https://github.com/harshavardhanm08/harxora-studyai',
  WEATHER_LIVE_URL: 'https://harxora-weather.harshas.workers.dev',
  WEATHER_REPO_URL: 'https://github.com/harshavardhanm08/harxora-weather',
  JALA_SARATHI_LIVE_URL: 'https://jala-sarathi.vercel.app/',
  JALA_SARATHI_REPO_URL: 'https://github.com/harshavardhanm08/jala-sarathi',
} as const;

export const profile = {
  name: 'Harsha Vardhan Maradana',
  shortName: 'Harsha Vardhan',
  headline: 'AI / ML Engineer · Full-Stack Developer',
  degree: 'B.Tech CSE (Artificial Intelligence)',
  semester: 'Third Year · Semester 6 (3.2) · Expected 2028',
  college: "Vignan's Institute of Information Technology (VIIT), Visakhapatnam",
  location: 'Visakhapatnam, Andhra Pradesh, India',
  statusPill: 'Open to AI/ML & SDE internships',
  heroShortAbout:
    'Third-year CSE–AI student building intelligent, real-world software — from ML dashboards and LLM-powered apps to full-stack platforms that connect students, institutions and industry.',
  avatarImage: './assets/images/me.png',
  links: {
    linkedin: 'https://www.linkedin.com/in/harshavardhan-maradana',
    github: 'https://github.com/harshavardhanm08',
    leetcode: 'https://leetcode.com/u/C8Pj37jMGX/',
    codechef: 'https://www.codechef.com/users/harsha_812',
    email: 'harshavardhan.maradana08@gmail.com',
    legacyPortfolio: 'https://harshavardhanm08.github.io/harsha_portfolio/',
    resumePdf: PLACEHOLDERS.RESUME_PDF_URL,
  },
  about: {
    text: "I'm Harsha Vardhan Maradana, a third-year B.Tech student in Computer Science & Engineering (Artificial Intelligence) at Vignan's Institute of Information Technology, Visakhapatnam. I don't just study AI — I build with it. From Semester 5, I've been shipping real-world systems: Jala Sarathi, a voice-first companion for Andhra Pradesh fisherfolk; Edu2Employ, a placement platform connecting students, faculty mentors, my institution and industries; PIMS, a civic platform for reporting and tracking public issues; and FitLife Pro, an AI-powered fitness and diet coach. Across 12 projects — full-stack apps, offline-first PWAs, ML/NLP dashboards and forecasting systems — I've learned to take an idea from a blank editor to a deployed product. Behind the projects is discipline: I've maintained an ongoing daily problem-solving streak on LeetCode and CodeChef since April, because strong DSA is the foundation every AI engineer stands on. Now I'm on a focused path to becoming an AI engineer — mastering Python backends, machine learning, LLM applications, RAG systems and AI agents, one shipped project at a time. My goal is simple: build intelligent software that solves real problems for real people.",
    stats: [
      { label: 'Projects', value: 10, suffix: '+' },
      { label: 'Ongoing Coding Streak', value: 9, suffix: '+ mo' },
      { label: 'Certifications', value: 10, suffix: '+' },
      { label: 'B.Tech CSE–AI', value: 6, prefix: 'Sem ', suffix: '' },
    ],
    orbitBadges: ['Python', 'Next.js', 'RAG & LLMs', 'DSA'],
  },
  skillGroups: [
    {
      id: 'programming',
      label: 'Programming',
      ringIndex: 0,
      accentColor: '#22d3ee',
      description: 'Core languages for AI engineering, full-stack systems, and daily DSA.',
      skills: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      id: 'aiml',
      label: 'AI / ML / Data',
      ringIndex: 1,
      accentColor: '#8b5cf6',
      description: 'Applied machine learning, NLP pipelines, forecasting, and prompt engineering.',
      skills: [
        'Scikit-learn',
        'NLTK',
        'Pandas',
        'NumPy',
        'Matplotlib',
        'Plotly',
        'Chart.js',
        'TF-IDF',
        'Cosine Similarity',
        'Logistic & Linear Regression',
        'Time-Series Forecasting',
        'Feature Engineering',
        'Prompt Engineering',
      ],
    },
    {
      id: 'web',
      label: 'Web & Full-Stack',
      ringIndex: 2,
      accentColor: '#38bdf8',
      description: 'Modern full-stack frameworks, offline-first PWAs, and REST integrations.',
      skills: [
        'Next.js',
        'Node.js',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'REST APIs',
        'Prisma ORM',
        'IndexedDB',
        'Web Audio API',
        'Responsive UI',
      ],
    },
    {
      id: 'cloud',
      label: 'Databases & Cloud',
      ringIndex: 3,
      accentColor: '#a78bfa',
      description: 'Relational & NoSQL data stores and multi-platform cloud deployments.',
      skills: [
        'PostgreSQL',
        'MySQL',
        'MongoDB',
        'Supabase',
        'Firebase',
        'Netlify',
        'Cloudflare Pages',
        'Streamlit Cloud',
        'GitHub Pages',
      ],
    },
    {
      id: 'tools',
      label: 'Core CS & Tools',
      ringIndex: 4,
      accentColor: '#06b6d4',
      description: 'Software engineering fundamentals, version control, and ML prototyping.',
      skills: [
        'Data Structures & Algorithms',
        'OOP',
        'Git',
        'GitHub',
        'Linux/Terminal',
        'VS Code',
        'Streamlit',
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      id: 'jala-sarathi',
      title: 'Jala Sarathi',
      tagline: 'Can I go to sea today? Ask by voice.',
      category: ['AI & ML', 'Web & PWA'],
      problem:
        'Andhra Pradesh fisherfolk need marine, market, and fisheries-governance guidance before dawn, but official information is fragmented and often not available in simple Telugu or Tenglish voice form.',
      built:
        'Production-ready voice-first companion for Andhra Pradesh fisherfolk: ask in Telugu, Tenglish, or English and one voice agent routes the question to Marine, Market, or Fisheries Governance specialists. Includes live marine guidance with official-warning priority, clearly labelled demo fish-price and buyer-offer comparison, scheme guidance, voice-raised tickets with tracking, conversation memory, officer review, and offline-ready SOS guidance — with no citizen login and no Aadhaar, bank, or raw-voice storage. Built for AGENTRON Hackathon 2K26, where it secured 1st place.',
      flowSteps: ['Ask by Voice', 'Route Intent', 'Specialist Answer', 'Voice + Text', 'Ticket / SOS'],
      techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Sarvam AI', 'Gemini', 'Open-Meteo', 'PWA', 'Vercel'],
      image: './assets/projects/jala-sarathi.jpg',
      imageAlt: 'Jala Sarathi voice companion for Andhra Pradesh fisherfolk with harbour, fishing boat, voice waves, and marine, market, and governance specialists',
      liveUrl: PLACEHOLDERS.JALA_SARATHI_LIVE_URL,
      repoUrl: PLACEHOLDERS.JALA_SARATHI_REPO_URL,
    },
    {
      id: 'harxora-studyai',
      title: 'Harxora StudyAI',
      tagline: 'Ask your notes. Get answers with sources.',
      category: ['AI & ML'],
      problem:
        'Before exams the answer is buried in hundreds of pages of notes, and generic chatbots invent confident wrong answers instead of citing the source.',
      built:
        'RAG study assistant: upload study PDFs and chat with them — every answer streams in with inline citations to the exact document and page, a source panel shows the retrieved passage with relevance score, and quiz mode generates MCQs from your own material. Honest refusal when the documents do not cover a question. Designed in Figma, deployed on Render with Docker and CI.',
      flowSteps: ['Upload PDF', 'Chunk & Embed', 'Retrieve', 'Answer + Cite', 'Quiz'],
      techStack: ['Python', 'FastAPI', 'Gemini API', 'RAG', 'Embeddings', 'SQLite', 'Docker'],
      image: './assets/projects/harxora-studyai.jpg',
      imageAlt: 'Harxora StudyAI interface with document library, cited chat answers and source panel',
      liveUrl: PLACEHOLDERS.STUDYAI_LIVE_URL,
      repoUrl: PLACEHOLDERS.STUDYAI_REPO_URL,
    },
    {
      id: 'edu2employ',
      title: 'Edu2Employ',
      tagline: 'From Education to Employment',
      category: ['Web & PWA'],
      problem:
        'Campus placement readiness is fragmented across disconnected spreadsheets, static resumes, and siloed mentor feedback.',
      built:
        'Full-stack career-readiness and placement platform bridging academic learning with industry skills across student, faculty mentor, institutional, employer, and admin workflows — featuring profiles, skill roadmaps, assessments, career portfolios, and job/internship management.',
      techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Prisma ORM', 'Supabase'],
      image: './assets/projects/edu2employ.jpg',
      imageAlt: 'Edu2Employ futuristic placement dashboard with four connected role nodes and floating skill roadmap cards',
      liveUrl: PLACEHOLDERS.EDU2EMPLOY_LIVE_URL,
      repoUrl: PLACEHOLDERS.EDU2EMPLOY_REPO_URL,
    },
    {
      id: 'pims',
      title: 'PIMS',
      tagline: 'Public Issue Management System',
      category: ['Web & PWA'],
      problem:
        'Civic grievances often stall without transparent status visibility or structured routing between citizens and administrators.',
      built:
        'Civic grievance platform enabling public issue reporting, real-time status tracking, and administrative issue management.',
      flowSteps: ['Report', 'Categorise', 'Assign', 'Track', 'Resolve'],
      techStack: ['HTML5', 'CSS3', 'JavaScript'],
      image: './assets/projects/pims.jpg',
      imageAlt: 'PIMS smart-city civic dashboard with glowing city map pins and status timeline',
      liveUrl: PLACEHOLDERS.PIMS_LIVE_URL,
      repoUrl: PLACEHOLDERS.PIMS_REPO_URL,
    },
    {
      id: 'fitlife-pro',
      title: 'FitLife Pro',
      tagline: 'AI-Powered Fitness & Diet Coach',
      category: ['AI & ML', 'Web & PWA'],
      problem:
        'Generic fitness trackers rarely combine personalized health metrics, diet/workout logging, and interactive AI coaching in one place.',
      built:
        'AI-powered fitness and diet coach featuring BMI/health calculators, diet/calorie/workout tracking, Chart.js data visualisations, and an AI fitness assistant.',
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Chart.js', 'Firebase SDK'],
      image: './assets/images/flp.png',
      imageAlt: 'FitLife Pro AI-powered fitness and diet coach web application screenshot',
      isDeviceFramed: true,
      liveUrl: PLACEHOLDERS.FITLIFE_LIVE_URL,
      repoUrl: PLACEHOLDERS.FITLIFE_REPO_URL,
    },
    {
      id: 'ai-resume-ticket',
      title: 'AI Resume Screening & Support Ticket Classification',
      tagline: 'NLP Ranking & Automated Triage',
      category: ['AI & ML'],
      problem:
        'Manual resume screening and support ticket routing create bottlenecks when volumes scale.',
      built:
        'NLP resume-matching dashboard ranking candidates with TF-IDF + cosine similarity, paired with a Logistic Regression ticket classifier for automated issue triage.',
      techStack: ['Python', 'Streamlit', 'Scikit-learn', 'TF-IDF', 'Cosine Similarity', 'Logistic Regression'],
      image: './assets/projects/ai-resume-screening.jpg',
      imageAlt: 'Documents flowing into a neural network outputting ranked candidate cards with match-score rings',
      liveUrl: PLACEHOLDERS.AI_RESUME_LIVE_URL,
      repoUrl: PLACEHOLDERS.AI_RESUME_REPO_URL,
    },
    {
      id: 'sales-forecasting',
      title: 'Sales Forecasting Dashboard',
      tagline: 'Time-Series Analytics & Forecasting',
      category: ['AI & ML'],
      problem:
        'Decision-makers need clear visibility into historical seasonality and future demand uncertainty.',
      built:
        'Interactive time-series forecasting dashboard using Prophet and Plotly to model trends, seasonality, and future forecast intervals.',
      techStack: ['Python', 'Prophet', 'Plotly', 'Streamlit'],
      image: './assets/projects/sales-forecasting.jpg',
      imageAlt: 'Glowing time-series line chart rising into a future forecast cone inside glass analytics panels',
      liveUrl: PLACEHOLDERS.SALES_FORECAST_LIVE_URL,
      repoUrl: PLACEHOLDERS.SALES_FORECAST_REPO_URL,
    },
    {
      id: 'harxora-vibez',
      title: 'Harxora Vibez',
      tagline: 'Offline Music Player PWA',
      category: ['Web & PWA'],
      problem:
        'Web music players typically fail without network connectivity or lack local library management.',
      built:
        'Offline-first Progressive Web App with IndexedDB local library storage, Web Audio API playback, custom playlists/queues, and auto-scrolling lyrics.',
      techStack: ['JavaScript', 'IndexedDB', 'Web Audio API', 'HTML5', 'CSS3'],
      image: './assets/projects/harxora-vibez.jpg',
      imageAlt: 'Offline music player UI with glowing vinyl disc, audio waveform, and playlist cards',
      liveUrl: PLACEHOLDERS.HARXORA_LIVE_URL,
      repoUrl: PLACEHOLDERS.HARXORA_REPO_URL,
    },
    {
      id: 'harxora-weather',
      title: 'Harxora Weather',
      tagline: 'Your sky, beautifully forecast.',
      category: ['Web & PWA'],
      problem:
        'Standard weather apps often rely on static interfaces, API keys, and online-only access.',
      built:
        'Your sky, beautifully forecast. A weather PWA with a living animated sky that changes with real conditions — live weather, hourly and 7-day forecasts, air quality, city search, geolocation, and offline support. No API keys.',
      techStack: ['React', 'TypeScript', 'Vite', 'PWA', 'Open-Meteo API', 'Cloudflare'],
      image: './assets/projects/harxora-weather.jpg',
      imageAlt: 'Harxora Weather PWA interface with living animated sky and forecast cards',
      liveUrl: PLACEHOLDERS.WEATHER_LIVE_URL,
      repoUrl: PLACEHOLDERS.WEATHER_REPO_URL,
    },
    {
      id: '2048-web-game',
      title: '2048 Web Game',
      tagline: 'Deterministic Grid Puzzle',
      category: ['Games'],
      problem:
        'Implementing clean 2D grid tile-merging mechanics and keyboard state transitions in vanilla JS.',
      built:
        'Classic 2048 puzzle game with grid tile-merging logic, keyboard controls, and live score tracking.',
      techStack: ['JavaScript', 'HTML5', 'CSS3'],
      image: './assets/projects/2048.jpg',
      imageAlt: '3D frosted-glass 2048 puzzle grid with glowing cyan and violet energy tiles',
      liveUrl: 'https://harshavardhanm08.github.io/2048-web-game/',
      repoUrl: 'https://github.com/HarshaVardhanM08/2048-web-game',
    },
    {
      id: 'neon-tic-tac-toe',
      title: 'Neon Tic Tac Toe',
      tagline: 'Minimax AI & Two-Player Mode',
      category: ['Games', 'AI & ML'],
      problem:
        'Building an unbeatable single-player opponent alongside responsive two-player board state.',
      built:
        'Neon-themed Tic Tac Toe featuring a Minimax AI mode, two-player gameplay, real-time board updates, and win detection.',
      techStack: ['JavaScript', 'Minimax Algorithm', 'HTML5', 'CSS3'],
      image: './assets/projects/neon-tic-tac-toe.jpg',
      imageAlt: '3D neon glass Tic Tac Toe grid with glowing cyan X and violet O pieces',
      liveUrl: 'https://harshavardhanm08.github.io/neon-tic-tac-toe-web-game/',
      repoUrl: 'https://github.com/HarshaVardhanM08/neon-tic-tac-toe-web-game',
    },
    {
      id: 'rock-paper-scissors',
      title: 'Rock Paper Scissors',
      tagline: 'Interactive Browser Classic',
      category: ['Games'],
      problem:
        'Crafting a lightweight game loop with opponent decision logic and session score tracking.',
      built:
        'Browser-based Rock Paper Scissors game with computer opponent logic and interactive score tracking.',
      techStack: ['JavaScript', 'HTML5', 'CSS3'],
      image: './assets/projects/rock-paper-scissors.jpg',
      imageAlt: '3D cosmic duel ring with glowing crystal rock, glass paper, and geometric scissors emblems',
      liveUrl: 'https://harshavardhanm08.github.io/rock-paper-scissors-web-game/',
      repoUrl: 'https://github.com/HarshaVardhanM08/rock-paper-scissors-web-game',
    },
  ] satisfies ProjectItem[],
  roadmap: [
    {
      id: 'python-foundations',
      stageNumber: '01',
      title: 'Python & Software Foundations',
      status: 'Done',
      skills: ['Python', 'Data Structures & Algorithms', 'Git & GitHub', 'SQL'],
      proofProject: '9-Month Daily DSA Streak + Full-Stack Foundations',
      summary: 'Strong algorithmic problem-solving, clean modular code, and relational data modeling.',
    },
    {
      id: 'ml',
      stageNumber: '02',
      title: 'Machine Learning',
      status: 'Done',
      skills: ['Scikit-learn', 'TF-IDF & NLP', 'Prophet Forecasting', 'Model Evaluation'],
      proofProject: 'AI Resume Screening, Ticket Classifier & Sales Forecasting',
      summary: 'End-to-end supervised ML, feature engineering, and interactive Streamlit/Plotly apps.',
    },
    {
      id: 'dl',
      stageNumber: '03',
      title: 'Deep Learning & Transformers',
      status: 'In Progress',
      skills: ['Neural Networks', 'Attention Mechanisms', 'Embeddings'],
      proofProject: 'CSE–AI Core & Neural Architecture Study',
      summary: 'Mastering transformer internals, representation learning, and vector embeddings.',
    },
    {
      id: 'llm-rag',
      stageNumber: '04',
      title: 'LLM Engineering & RAG',
      status: 'In Progress',
      skills: ['Prompt Engineering', 'Retrieval Pipelines', 'Evaluation Harnesses'],
      proofProject: 'FitLife Pro AI Coach & Structured RAG Builds',
      summary: 'Grounded generation with chunking, semantic retrieval, and quantitative evals.',
    },
    {
      id: 'agents',
      stageNumber: '05',
      title: 'AI Agents',
      status: 'Next',
      skills: ['Tool Calling', 'Multi-Step Planning', 'Memory & State'],
      proofProject: 'Autonomous Task & Workflow Agents',
      summary: 'Reliable tool-using agents with structured outputs and deterministic guardrails.',
    },
    {
      id: 'llmops',
      stageNumber: '06',
      title: 'LLMOps & Production',
      status: 'Next',
      skills: ['Observability', 'Latency & Cost Control', 'CI/CD Evals'],
      proofProject: 'Production-Ready AI Services',
      summary: 'Monitoring, regression testing, and shipping resilient AI software to real users.',
    },
  ] satisfies RoadmapStage[],
  codingConsistency: {
    streakPeriod: 'April → Present (Ongoing)',
    streakSummary:
      'Maintaining an active daily problem-solving streak across LeetCode and CodeChef since April — still going strong to build rock-solid DSA foundations for AI engineering.',
    profiles: [
      {
        platform: 'LeetCode',
        url: 'https://leetcode.com/u/C8Pj37jMGX/',
        handle: 'C8Pj37jMGX',
        streakNote: 'Ongoing daily problem-solving streak (Apr–Present) across arrays, trees, graphs, and DP.',
      },
      {
        platform: 'CodeChef',
        url: 'https://www.codechef.com/users/harsha_812',
        handle: 'harsha_812',
        streakNote: 'Consistent algorithmic practice and contest problem solving.',
      },
    ] satisfies CodingProfile[],
    achievements: [
      {
        title: '1st Place — AGENTRON Hackathon 2K26',
        detail: 'Secured 1st place with Team Keyboard Smashers (AG-116).',
        linkLabel: 'View Jala Sarathi',
        linkUrl: PLACEHOLDERS.JALA_SARATHI_LIVE_URL,
      },
      {
        title: 'Smart India Hackathon (SIH)',
        detail: 'Qualified at the institutional level.',
      },
      {
        title: 'Supersus Hackathon',
        detail: "Participated at Vignan's Institute of Information Technology (VIIT).",
      },
      {
        title: 'Vignan Coding Olympiad (HackerEarth)',
        detail: 'Round 1: solved 5/7 problems · Round 2 Set 2: solved 6/8 problems.',
      },
    ] satisfies CodingAchievement[],
  },
  certifications: [
    {
      id: 'nptel-privacy-security',
      title: 'Privacy and Security in Online Social Media (ELITE)',
      issuer: 'NPTEL · IIT Madras / IIIT Hyderabad',
      meta: 'Jul–Oct 2026 · 12-week · 4 credits',
      category: 'Cloud & Data',
      pdfPath: './assets/certs/nptel-privacy-security.pdf',
    },
    {
      id: 'prompt-engineering',
      title: 'Prompt Engineering',
      issuer: 'FreeAcademy.ai',
      meta: 'FA-2026-PE-WVRHMI · Aug 2026 · 29 Lessons',
      category: 'AI & ML',
      pdfPath: './assets/certs/prompt-engineering-certificate.pdf',
    },
    {
      id: 'techsurf-2025',
      title: 'TechSurf 2025 — Certificate of Excellence',
      issuer: 'Contentstack',
      meta: 'Credential ID: TECHSURF-JGKDETST · 2025',
      category: 'Web & Platform',
      pdfPath: './assets/certs/tech-surf-certificate.pdf',
    },
    {
      id: 'aws-academy-de',
      title: 'AWS Academy Data Engineering',
      issuer: 'AWS Academy',
      meta: '40 Hours · 2025',
      category: 'Cloud & Data',
      pdfPath: './assets/certs/aws-academy-data-engineering.pdf',
    },
    {
      id: 'aws-eduskills',
      title: 'AWS Data Engineering Internship',
      issuer: 'EduSkills',
      meta: '120 Hours · 2025',
      category: 'Cloud & Data',
      pdfPath: './assets/certs/aws-data-engineering-eduskills.pdf',
    },
    {
      id: 'aws-virtual-de',
      title: 'Data Engineering Virtual Internship',
      issuer: 'AWS Academy',
      meta: '10 Weeks · 2025',
      category: 'Cloud & Data',
      pdfPath: './assets/certs/aws-data-engineering-virtual-internship.pdf',
    },
    {
      id: 'future-interns-ml',
      title: 'Machine Learning Internship',
      issuer: 'Future Interns',
      meta: 'Feb – Mar 2026',
      category: 'AI & ML',
      pdfPath: './assets/certs/future-interns-ml.pdf',
    },
    {
      id: 'ml-image-processing',
      title: 'Machine Learning and Image Processing',
      issuer: 'Applied ML Certification',
      category: 'AI & ML',
      pdfPath: './assets/certs/ml-image-processing.pdf',
    },
    {
      id: 'ai-tools-chatgpt',
      title: 'AI Tools & ChatGPT Workshop',
      issuer: 'be10x',
      meta: 'Feb 2026',
      category: 'AI & ML',
      pdfPath: './assets/certs/ai-tools-chatgpt-workshop.pdf',
    },
    {
      id: 'chatgpt-genai-primer',
      title: 'ChatGPT Generative AI Primer',
      issuer: 'Gen AI Certification',
      category: 'AI & ML',
      pdfPath: './assets/certs/chatgpt-genai-primer.pdf',
    },
    {
      id: 'python-programming-gfg',
      title: 'Python Programming',
      issuer: 'GeeksforGeeks',
      meta: '2025',
      category: 'Programming',
      pdfPath: './assets/certs/python-course-gfg.pdf',
    },
    {
      id: 'python-skill-up',
      title: 'Python Skill Up',
      issuer: 'GeeksforGeeks',
      meta: '2025',
      category: 'Programming',
      pdfPath: './assets/certs/python-skill-up-gfg.pdf',
    },
    {
      id: 'basics-of-python',
      title: 'Basics of Python',
      issuer: 'Infosys Springboard',
      meta: '2025',
      category: 'Programming',
      pdfPath: './assets/certs/basics-of-python.pdf',
    },
    {
      id: 'java-fundamentals',
      title: 'Java Programming Fundamentals',
      issuer: 'Infosys Springboard',
      meta: '2025',
      category: 'Programming',
      pdfPath: './assets/certs/java-fundamentals.pdf',
    },
    {
      id: 'c-essentials-1',
      title: 'C Essentials 1',
      issuer: 'Cisco',
      meta: '2025',
      category: 'Programming',
      pdfPath: './assets/certs/c-programming.pdf',
    },
    {
      id: 'javascript-essentials',
      title: 'JavaScript Essentials',
      issuer: 'Cisco',
      meta: '2025',
      category: 'Web & Platform',
      pdfPath: './assets/certs/javascript-essentials.pdf',
    },
    {
      id: 'css-essentials',
      title: 'CSS Essentials',
      issuer: 'Cisco',
      meta: '2025',
      category: 'Web & Platform',
      pdfPath: './assets/certs/css-essentials.pdf',
    },
    {
      id: 'html-coursera',
      title: 'Introduction to HTML',
      issuer: 'Coursera',
      meta: '2025',
      category: 'Web & Platform',
      pdfPath: './assets/certs/html-coursera.pdf',
    },
    {
      id: 'sql-fundamentals',
      title: 'SQL Fundamentals',
      issuer: 'Simplilearn',
      meta: '2025',
      category: 'Cloud & Data',
      pdfPath: './assets/certs/sql-fundamentals.pdf',
    },
  ] satisfies CertificationItem[],
};
