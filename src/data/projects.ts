export type ProjectCategory = "All" | "AI & LLM" | "Full-Stack" | "Front-End";

export interface ProjectItem {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, "All">;
  business: string;
  responsibilities: string[];
  technologies: string[];
  size: string;
  role: string;
  time: string;
  link?: string | null;
  country?: string;
  featured?: boolean;
}

export const LIST_PROJECTS: ProjectItem[] = [
  {
    id: "music-talent",
    name: "Music Talent",
    category: "Front-End",
    business:
      "An interactive guitar self-learning web platform for Vietnamese beginners featuring a 16-week structured roadmap, interactive SVG chord diagrams with Web Audio playback, music theory fretboard explorer, song library, and practice tools.",
    responsibilities: [
      "Designed and built the 12-lesson curriculum, interactive music theory guide, 16-chord SVG library, and practice songbook in Astro",
      "Implemented browser-native Web Audio API synthesis for chord playback, metronome, 6-string tuner, and localStorage progress tracking",
      "Set up automated static builds and GitHub Pages deployment with GitHub Actions",
    ],
    technologies: ["Astro", "TypeScript", "Web Audio API", "SVG", "GitHub Pages"],
    size: "Solo",
    role: "Owner & Front-End",
    time: "DEC 2026",
    link: "https://luan1982000.github.io/music-talent/",
  },
  {
    id: "pas-brain-ai",
    name: "PAS Brain AI",
    category: "AI & LLM",
    business:
      "An AI-powered internal knowledge wiki that connects directly to SharePoint and aggregates enterprise information for fast retrieval.",
    responsibilities: [
      "Worked directly with enterprise clients in Germany",
      "Collaborated across Front-End, Back-End, and AI Engineering teams",
    ],
    technologies: ["React", "Python", "LangChain", "LangGraph", "Azure"],
    size: "20+ members",
    role: "Full-Stack SE & AI Engineer",
    time: "MAR 2026 - PRESENT",
    link: null,
    country: "Germany",
    featured: true,
  },
  {
    id: "luyen-viet-with-ai",
    name: "Luyện Viết Cùng AI",
    category: "AI & LLM",
    business:
      "An independent AI-assisted writing studio helping Vietnamese learners practice, review, and sharpen writing skills with instant structured feedback.",
    responsibilities: [
      "Product design, full-stack architecture, AI pipeline, and deployment end to end",
    ],
    technologies: ["Next.js", "PostgreSQL", "Docker", "OpenAI"],
    size: "Solo Founder",
    role: "Owner & Full-Stack",
    time: "OCT 2025 - PRESENT",
    link: "https://luyenviet.io/",
    featured: true,
  },
  {
    id: "code-vista",
    name: "Code Vista",
    category: "AI & LLM",
    business:
      "AI developer assistant allowing engineers to query codebases, troubleshoot issues, and generate code snippets from natural language.",
    responsibilities: [
      "Built and maintained the core web interface with Next.js",
    ],
    technologies: ["Next.js", "TypeScript"],
    size: "1 FE",
    role: "Front-End",
    time: "JAN 2025 - APR 2025",
    link: "https://codevista.ai/",
    featured: true,
  },
  {
    id: "luan-blog",
    name: "Luan Blog",
    category: "Full-Stack",
    business:
      "Personal engineering publication for sharing practical notes, system architecture insights, and lessons learned in modern web development.",
    responsibilities: [
      "Designed and built both front-end reading experience and Express/MongoDB backend",
    ],
    technologies: ["Next.js", "Node.js", "Express", "MongoDB"],
    size: "Solo",
    role: "Full-Stack",
    time: "MAR 2025 - APR 2025",
    link: "https://luan-blog-2025.vercel.app/",
  },
  {
    id: "test-vista",
    name: "Test-Vista",
    category: "AI & LLM",
    business:
      "AI quality engineering platform that automatically analyzes specifications and generates structured test cases.",
    responsibilities: [
      "Architected and maintained the front-end workflows and realtime generation UI",
    ],
    technologies: ["Next.js", "Node.js", "Redis", "MongoDB"],
    size: "8 members",
    role: "Front-End",
    time: "APR 2024 - PRESENT",
    link: null,
  },
  {
    id: "aic-center",
    name: "FPT AI Center Portal",
    category: "Front-End",
    business:
      "Official web presence introducing FPT Software's AI Center initiatives, research programs, and products.",
    responsibilities: [
      "Implemented responsive landing architecture and performance optimization in Next.js",
    ],
    technologies: ["Next.js"],
    size: "3 members",
    role: "Front-End",
    time: "MAR 2024 - APR 2024",
    link: "https://fpt-aicenter.com/en",
  },
  {
    id: "pm-gpt",
    name: "PM-GPT",
    category: "AI & LLM",
    business:
      "AI project management assistant that drafts user stories, breaks down tasks, and synchronizes assignments directly with Jira.",
    responsibilities: [
      "Built the entire front-end including OAuth2 flows, Socket.IO realtime updates, Jira authentication, and bi-directional task sync",
    ],
    technologies: ["React", "Node.js", "Socket.IO", "LangChain", "GPT Models"],
    size: "2 members",
    role: "Front-End",
    time: "JAN 2024 - MAR 2024",
    featured: true,
  },
  {
    id: "cobol-migration",
    name: "COBOL-Migration",
    category: "AI & LLM",
    business:
      "Legacy modernization platform leveraging LLMs to analyze COBOL repositories, provide autocompletion, and translate systems into modern languages.",
    responsibilities: [
      "Built the developer workspace UI for repository analysis and code translation review",
    ],
    technologies: ["React", "Node.js", "Python", "GPT Models"],
    size: "10+ members",
    role: "Front-End",
    time: "AUG 2023 - JAN 2024",
  },
  {
    id: "i-nautix",
    name: "I-nautix",
    category: "Front-End",
    business:
      "Global marketplace connecting maritime inspectors with inspection management and scheduling operations.",
    responsibilities: [
      "Worked directly with international clients on product requirements",
      "Led front-end architecture, feature delivery, code reviews, and production deployments",
    ],
    technologies: ["React", "NestJS", "Node.js", "MySQL"],
    size: "20+ members",
    role: "Front-End Leader",
    time: "APR 2022 - AUG 2023",
  },
  {
    id: "angkorpass-reseller",
    name: "Angkorpass Reseller",
    category: "Front-End",
    business:
      "Ticketing and reseller portal for booking and managing Angkor temple entry passes.",
    responsibilities: [
      "Developed and maintained front-end booking flows and partner dashboards",
    ],
    technologies: ["React", "Node.js", "MySQL"],
    size: "2 members",
    role: "Front-End Developer",
    time: "MAR 2022 - APR 2022",
    link: null,
  },
  {
    id: "pipeflare",
    name: "Pipeflare",
    category: "Full-Stack",
    business:
      "Community and marketing platform within the Horizen (ZEN) cryptocurrency ecosystem serving over 20,000 active users.",
    responsibilities: [
      "Worked directly with product stakeholders",
      "Built and maintained front-end features and supporting Laravel backend endpoints",
    ],
    technologies: ["JavaScript", "CSS", "PHP", "Laravel", "MySQL"],
    size: "20+ members",
    role: "Full-Stack Developer",
    time: "MAY 2021 - MAR 2022",
    link: "https://pipeflare.io/",
  },
  {
    id: "horizen",
    name: "Horizen",
    category: "Full-Stack",
    business:
      "Web ecosystem and community portal for the Horizen (ZEN) blockchain platform.",
    responsibilities: [
      "Collaborated directly with client teams",
      "Maintained front-end modules alongside Ruby backend features",
    ],
    technologies: ["Ruby", "JavaScript", "SCSS"],
    size: "20+ members",
    role: "Full-Stack Developer",
    time: "MAY 2021 - MAR 2022",
    link: "https://www.horizen.io/",
  },
  {
    id: "bicycle-blue-book-v3",
    name: "Bicycle Blue Book V3",
    category: "Front-End",
    business:
      "Next-generation bicycle valuation and online marketplace rebuilt on Next.js and TypeScript.",
    responsibilities: [
      "Built modern marketplace UI flows and SSR listing pages in Next.js",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "Express"],
    size: "8 members",
    role: "Front-End Developer",
    time: "FEB 2021 - MAY 2021",
  },
  {
    id: "bicycle-blue-book",
    name: "Bicycle Blue Book",
    category: "Front-End",
    business:
      "Established US marketplace for buying, selling, and trading bicycles with accurate valuation guides.",
    responsibilities: [
      "Developed and maintained marketplace front-end components in React",
    ],
    technologies: ["React", "Node.js"],
    size: "20+ members",
    role: "Front-End Developer",
    time: "APR 2020 - FEB 2021",
    link: "https://www.bicyclebluebook.com/",
  },
  {
    id: "intelads",
    name: "IntelAds",
    category: "Full-Stack",
    business:
      "Outdoor signage and transit advertising management platform streamlining campaign booking and tracking.",
    responsibilities: [
      "Worked directly with customers on campaign tooling",
      "Built full-stack React and Java Spring Boot features",
      "Reviewed team code and coordinated deployments",
    ],
    technologies: ["React", "JavaScript", "Java", "PostgreSQL"],
    size: "5+ members",
    role: "Full-Stack Developer",
    time: "AUG 2019 - MAR 2020",
    link: "https://intelads.vn/",
  },
];
