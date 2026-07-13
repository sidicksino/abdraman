import { Project, Experience, TechNode, Philosophy, TimelineItem } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "healthtrack-pro",
    title: "HealthTrack Pro",
    category: "mobile",
    categoryLabel: "Mobile Application",
    description: "A comprehensive health monitoring mobile application featuring real-time biometric tracking, customized analytics dashboards, and end-to-end encrypted sync to cloud systems.",
    technologies: ["React Native", "Node.js", "MongoDB", "Express"],
    image: "/images/projects/healthtrack-pro.webp",
    link: "#"
  },
  {
    id: "cloudpay",
    title: "CloudPay Platform",
    category: "web",
    categoryLabel: "Fintech Platform",
    description: "A secure, scalable multi-currency payment processor handling transactional volumes. Designed and built with a high-availability microservices architecture and interactive dashboards.",
    technologies: ["Next.js", "Node.js", "MySQL", "TypeScript"],
    image: "/images/projects/cloudpay.webp",
    link: "#"
  },
  {
    id: "taskflow",
    title: "TaskFlow Workspace",
    category: "backend",
    categoryLabel: "Productivity Engine",
    description: "A robust real-time collaboration tool with WebSocket communication, concurrent task board states, instant notifications, and background queues for high-velocity teams.",
    technologies: ["React Native", "Node.js", "MongoDB", "Redis"],
    image: "/images/projects/taskflow.webp",
    link: "#"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: "edu-masters",
    type: "education",
    title: "Master's Degree in IT (General)",
    organization: "UNILAK University, Rwanda",
    period: "2026 – Present",
    description: [
      "Pursuing a Master's Degree in Computing and Information Science.",
      "Successfully completed Master 1 (M1).",
      "Currently studying Master 2 (M2)."
    ],
    technologies: ["Node.js", "PostgreSQL", "Git", "RESTful APIs"]
  },
  {
    id: "edu-bachelors",
    type: "education",
    title: "Bachelor's Degree in Software Engineering",
    organization: "UNILAK University, Rwanda",
    period: "2025",
    description: [
      "Earned a Bachelor's Degree in Software Engineering.",
      "Built full-stack web and mobile applications across the front end, back end, and database layers."
    ],
    technologies: ["React.js", "React Native", "Node.js", "Python", "MongoDB", "MySQL"]
  },
  {
    id: "edu-english-software",
    type: "education",
    title: "English Language & basics of computer ",
    organization: "Certified Course",
    period: "2021",
    description: [
      "Completed a course in English Language and Basics of Compter."
    ]
  },
  {
    id: "edu-secondary-2020",
    type: "education",
    title: "Secondary School Certificates",
    organization: "Al Salam Arabic School & Sudanese Friendship School",
    period: "2020",
    description: [
      "Obtained the Secondary School Certificate from Al Salam Arabic School, N'Djamena, Chad, with a Pass grade.",
      "Obtained the Sudanese Secondary School Certificate from Sudanese Friendship School with a score of 68%."
    ]
  },
  {
    id: "edu-basic",
    type: "education",
    title: "Basic Education Certificate",
    organization: "Tine, Chad",
    period: "2017",
    description: [
      "Obtained the Basic Education Certificate with a Good grade."
    ]
  }
];

export const TECH_NODES: TechNode[] = [
  {
    id: "react-native",
    name: "React Native",
    layer: "presentation",
    icon: "atom",
    description: "Cross-platform mobile application development for native iOS and Android experiences.",
    experience: "3+ Years"
  },
  {
    id: "nodejs",
    name: "Node.js",
    layer: "business",
    icon: "hexagon",
    description: "Asynchronous, event-driven server runtime for executing scalable APIs and backend systems.",
    experience: "4+ Years"
  },
  {
    id: "mongodb",
    name: "MongoDB",
    layer: "persistence",
    icon: "leaf",
    description: "Highly flexible document-oriented NoSQL database for fast application prototyping.",
    experience: "3+ Years"
  },
  {
    id: "mysql",
    name: "MySQL",
    layer: "persistence",
    icon: "database",
    description: "Relational database management system for structured datasets demanding high consistency.",
    experience: "4+ Years"
  }
];

export const PHILOSOPHY: Philosophy[] = [
  {
    number: "01",
    title: "Clean Architecture",
    description: "Every system I build follows strict separation of concerns, SOLID principles, and deterministic layer boundaries. Reliability starts in the blueprint."
  },
  {
    number: "02",
    title: "Scalable Systems",
    description: "From dozens to millions. I build application backends with non-blocking architectures, optimized schemas, and cache strategies to grow smoothly."
  },
  {
    number: "03",
    title: "User-Centered Design",
    description: "Technology is a tool for people. I focus on creating snappy, readable, and highly accessible user interfaces that make software a joy to use."
  },
  {
    number: "04",
    title: "Continuous Learning",
    description: "The horizon of tech constantly shifts. I actively study software engineering patterns, databases, and emerging runtime optimizations to stay ahead."
  }
];

export const TIMELINE_CARDS: TimelineItem[] = [
  {
    id: "timeline-1",
    title: "The Spark",
    content: "My curiosity sparked from wanting to understand how complex apps are built behind the UI. It drove me to learn software systems from the ground up.",
    icon: "zap",
    year: "2015"
  },
  {
    id: "timeline-2",
    title: "Academic Focus",
    content: "Earning my Bachelor's degree gave me solid foundations in databases, operating systems, and discrete math, turning curiosity into structured theory.",
    icon: "graduation-cap",
    year: "2017"
  },
  {
    id: "timeline-3",
    title: "Professional Engineering",
    content: "Stepping into developer roles taught me the art of working in teams, shipping reliable production systems, and maintaining clean codebases.",
    icon: "terminal",
    year: "2021"
  },
  {
    id: "timeline-4",
    title: "Advanced Craftsmanship",
    content: "Completing my Master's degree deepened my specialization in distributed databases, system performance audits, and modern architectural standards.",
    icon: "award",
    year: "2023"
  },
  {
    id: "timeline-5",
    title: "Today & Beyond",
    content: "Crafting beautiful mobile applications with React Native and robust backend systems. Committed to engineering excellence and clean design.",
    icon: "rocket",
    year: "2026"
  }
];
