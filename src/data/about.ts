export interface SkillCategory {
  name: string;
  tagline: string;
  color: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  yearTag: string;
  role: string;
  company: string;
  location: string;
  overview: string;
  highlights: string[];
  stack: string[];
}

export interface PersonalInfoItem {
  label: string;
  value: string;
  href?: string;
  accent?: boolean;
}

export const SOFTWARE_SKILLS: SkillCategory[] = [
  {
    name: "FRONTEND",
    tagline: "Interfaces with speed, motion discipline, and accessibility.",
    color: "#fcee0a",
    skills: [
      "HTML",
      "CSS",
      "SCSS",
      "TAILWIND",
      "BOOTSTRAP",
      "JAVASCRIPT",
      "TYPESCRIPT",
      "JQUERY",
      "REACT JS",
      "NEXT JS",
    ],
  },
  {
    name: "BACKEND",
    tagline: "APIs, relational & document stores, caching, and realtime layers.",
    color: "#00f0ff",
    skills: [
      "NODE JS",
      "EXPRESS JS",
      "MYSQL",
      "POSTGRESQL",
      "MONGODB",
      "REDIS",
      "PYTHON",
    ],
  },
  {
    name: "AI",
    tagline: "Agent workflows, retrieval pipelines, and LLM integrations.",
    color: "#ff2a6d",
    skills: ["LANGCHAIN", "LANGGRAPH", "OPENAI API"],
  },
  {
    name: "DEVOPS",
    tagline: "Containerized delivery, reverse proxies, and cloud infrastructure.",
    color: "#eef2f6",
    skills: ["DOCKER", "NGINX", "AZURE"],
  },
];

export const OTHER_SKILLS = ["Video Editor", "Content Creator"];

export const PERSONAL_INFOS: PersonalInfoItem[] = [
  { label: "Full Name", value: "Nguyen Van Luan (Levi)" },
  { label: "Date of Birth", value: "19/08/2000" },
  { label: "Based In", value: "Hanoi, Vietnam" },
  { label: "Freelance", value: "Available", accent: true },
  { label: "Languages", value: "Vietnamese, English" },
  { label: "Phone", value: "+84 367 031 442", href: "tel:+84367031442" },
  {
    label: "Email",
    value: "luan1982000@gmail.com",
    href: "mailto:luan1982000@gmail.com",
  },
  {
    label: "GitHub",
    value: "KhungLongAnCo",
    href: "https://github.com/KhungLongAnCo",
  },
  {
    label: "Facebook",
    value: "luanluan",
    href: "https://www.facebook.com/luan.nguyenvanluan.393/",
  },
  {
    label: "YouTube",
    value: "@KhungLongAnCo2000",
    href: "https://www.youtube.com/@KhungLongAnCo2000",
  },
  {
    label: "TikTok",
    value: "@khunglonganco1908",
    href: "https://www.tiktok.com/@khunglonganco1908",
  },
];

export const VERIFIED_STATS = [
  {
    target: "6",
    suffix: "+",
    label: "Years of experience",
    detail: "Shipping production web apps since 2019",
  },
  {
    target: "30",
    suffix: "+",
    label: "Completed projects",
    detail: "Enterprise AI platforms, SaaS, and marketplaces",
  },
  {
    target: "20",
    suffix: "+",
    label: "Happy clients",
    detail: "Across Vietnam, Germany, and global teams",
  },
  {
    target: "20,000",
    suffix: "+",
    label: "Active users served",
    detail: "Production traffic maintained at scale",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "fpt-software",
    period: "AUG 2023 - PRESENT",
    yearTag: "2023 -> 2026",
    role: "Full-Stack & AI Engineer",
    company: "FPT Software (AI Center)",
    location: "Hanoi, Vietnam",
    overview:
      "At the AIC Center, I build strategic AI products and internal platforms spanning React/Next.js frontends, Python backends, and LangChain/LangGraph agent pipelines.",
    highlights: [
      "Shipped PAS Brain AI, Code Vista, Test-Vista, PM-GPT, and COBOL-Migration",
      "Collaborated directly with international clients including enterprise teams in Germany",
      "Bridged UX polish with realtime streaming, OAuth2, Jira sync, and Azure deployments",
    ],
    stack: ["Next.js", "React", "Python", "LangChain", "LangGraph", "Azure"],
  },
  {
    id: "vmo-group",
    period: "APR 2020 - AUG 2023",
    yearTag: "2020 -> 2023",
    role: "Front-End Developer & Tech Lead",
    company: "VMO-Group",
    location: "Hanoi, Vietnam",
    overview:
      "Maintained production platforms with over 20,000 active users and led front-end architecture across global marketplaces and Web3 products.",
    highlights: [
      "Led front-end delivery, code reviews, and deployments on teams of 20+ engineers",
      "Delivered I-nautix, Pipeflare, Horizen, and Bicycle Blue Book V3",
      "Awarded Certificate of Merit for outstanding engineering performance",
    ],
    stack: ["React", "Next.js", "TypeScript", "Node.js", "NestJS", "MySQL"],
  },
  {
    id: "intelads",
    period: "AUG 2019 - MAR 2020",
    yearTag: "2019 -> 2020",
    role: "Full-Stack Web Developer",
    company: "Intelads | BeeGuide",
    location: "Hanoi, Vietnam",
    overview:
      "Began my engineering career building end-to-end outdoor advertising and bus signage management systems.",
    highlights: [
      "Built full-stack web workflows with React and Java Spring Boot",
      "Worked directly with business stakeholders and managed relational schemas",
      "Reviewed code and coordinated releases across a 5+ member product team",
    ],
    stack: ["React", "JavaScript", "Java Spring Boot", "PostgreSQL", "MariaDB"],
  },
];
