export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  image?: string;
  badge?: string;
  githubUrl?: string;
  liveUrl?: string;
  features: string[];
}

export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Tools" | "AI & ML";
  iconName: string;
  color: string;
  level: number;
  officialUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export const PERSONAL_INFO = {
  name: "MOUNIKA DEVIREDDY",
  title: "Software Developer",
  role: "Full Stack & Mobile Developer",
  tagline: "Technology can build a better tomorrow",
  slogan1: "Turning Ideas into Real Solutions",
  slogan2: "Code. Create. Make an Impact.",
  slogan3: "Let's Build Together",
  bio: "I am a software developer with expertise in Flutter, Java, Spring Boot, React, and GIS applications. Experienced in developing live Play Store applications, geospatial dashboards, AI forecasting portals, and scalable full-stack web products.",
  location: "India",
  email: "devireddymounikareddy9@gmail.com",
  github: "https://github.com/devireddymounika",
  linkedin: "https://www.linkedin.com/in/mounika-devireddy-9a57851b3/",
  resumeDocxUrl: "/resume/Devireddy_Mounika_Reddy_Professional_Resume_Updated.docx",
  resumePdfUrl: "/resume/Devireddy_Mounika_Reddy_Professional_Resume_Updated.pdf",
  resumeUrl: "/resume/Devireddy_Mounika_Reddy_Professional_Resume_Updated.docx",
  stats: {
    projectsCount: "5+",
    experienceYears: "2+",
    certificationsCount: "5+",
  },
};

export const SKILLS: Skill[] = [
  { name: "Python", category: "AI & ML", iconName: "Code", color: "#3776AB", level: 92, officialUrl: "https://www.python.org/" },
  { name: "JavaScript", category: "Frontend", iconName: "Code", color: "#F7DF1E", level: 90, officialUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "React", category: "Frontend", iconName: "Atom", color: "#61DAFB", level: 88, officialUrl: "https://react.dev/" },
  { name: "Node.js", category: "Backend", iconName: "Server", color: "#339933", level: 85, officialUrl: "https://nodejs.org/" },
  { name: "TensorFlow", category: "AI & ML", iconName: "Cpu", color: "#FF6F00", level: 84, officialUrl: "https://www.tensorflow.org/" },
  { name: "PyTorch", category: "AI & ML", iconName: "Cpu", color: "#EE4C2C", level: 80, officialUrl: "https://pytorch.org/" },
  { name: "MongoDB", category: "Database", iconName: "Database", color: "#47A248", level: 82, officialUrl: "https://www.mongodb.com/" },
  { name: "MySQL", category: "Database", iconName: "Database", color: "#4479A1", level: 82, officialUrl: "https://www.mysql.com/" },
  { name: "pgAdmin 4", category: "Database", iconName: "Database", color: "#336791", level: 85, officialUrl: "https://www.pgadmin.org/" },
  { name: "FastAPI", category: "Backend", iconName: "Server", color: "#009688", level: 85, officialUrl: "https://fastapi.tiangolo.com/" },
  { name: "QGIS", category: "Tools", iconName: "Globe", color: "#589632", level: 86, officialUrl: "https://qgis.org/" },
  { name: "OpenAI", category: "AI & ML", iconName: "Cpu", color: "#10A37F", level: 85, officialUrl: "https://openai.com/" },
  { name: "Flutter", category: "Frontend", iconName: "Smartphone", color: "#02569B", level: 90, officialUrl: "https://flutter.dev/" },
  { name: "HTML", category: "Frontend", iconName: "Code", color: "#E34F26", level: 95, officialUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { name: "CSS", category: "Frontend", iconName: "Code", color: "#1572B6", level: 90, officialUrl: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { name: "GitHub", category: "Tools", iconName: "GitBranch", color: "#181717", level: 90, officialUrl: "https://github.com/" },
  { name: "Java", category: "Backend", iconName: "Code", color: "#F89820", level: 88, officialUrl: "https://dev.java/" },
  { name: "Spring Boot", category: "Backend", iconName: "Server", color: "#6DB33F", level: 85, officialUrl: "https://spring.io/projects/spring-boot" },
  { name: "PostgreSQL", category: "Database", iconName: "Database", color: "#336791", level: 85, officialUrl: "https://www.postgresql.org/" },
  { name: "Docker", category: "Tools", iconName: "Box", color: "#2496ED", level: 78, officialUrl: "https://www.docker.com/" },
  { name: "Git", category: "Tools", iconName: "GitBranch", color: "#F05032", level: 90, officialUrl: "https://git-scm.com/" },
  { name: "REST APIs", category: "Backend", iconName: "Globe", color: "#10B981", level: 92, officialUrl: "https://restfulapi.net/" },
];

export const PROJECTS: Project[] = [
  {
    id: "raise-ai",
    title: "RAISE – Rice AI Stress Evaluator",
    subtitle: "AI-powered mobile app to detect rice crop stress using image classification and provide actionable insights.",
    description:
      "Developed an AI-powered, Human-in-the-Loop crop diagnostic platform in collaboration with ICAR-Indian Institute of Rice Research (IIRR). The system pairs a 32-class PyTorch EfficientNetV2 deep learning model with an edge-cloud architecture (Flutter + Spring Boot + FastAPI). Features on-device offline quantized TFLite inference and real-time scientist-farmer tele-consultation.",
    techStack: ["Flutter", "Python", "TensorFlow", "Spring Boot"],
    image: "/assets/projects/raise-iirr.jpg",
    badge: "Play Store Live App",
    liveUrl: "https://play.google.com/store/apps/details?id=com.iirr.raise&hl=en_IN",
    features: [
      "Developed in collaboration with ICAR-Indian Institute of Rice Research (IIRR)",
      "32-class PyTorch EfficientNetV2 deep learning model with edge-cloud architecture",
      "On-device offline quantized TFLite inference & real-time scientist-farmer tele-consultation",
      "Automated continuous retraining loop protecting smallholder farmers from crop loss",
    ],
  },
  {
    id: "geo-rice",
    title: "IIRR Geo-Rice Dashboard",
    subtitle: "Interactive agricultural GIS decision-support portal mapping multi-decadal rice datasets across India.",
    description:
      "Interactive Agricultural Geospatial Information System (GIS) and decision-support web application for ICAR-IIRR. Visualizes, queries, analyzes, and maps multi-decadal agricultural datasets across India over real-world spatial coordinates.",
    techStack: ["React", "GIS", "Python", "PostgreSQL"],
    image: "/assets/projects/geo-rice.jpg",
    badge: "GIS & Analytics",
    liveUrl: "http://iirr-grid.in/",
    features: [
      "Multi-decadal agricultural dataset visualization across India",
      "Real-world spatial coordinate mapping for disease & pest dynamics",
      "Decision-support analytics for soil characteristics and crop health",
    ],
  },
  {
    id: "pheno-forecasting",
    title: "Pheno Forecasting Portal",
    subtitle: "AI-based rice pest pheno-forecasting portal and meteorological advisory system.",
    description:
      "AI-driven meteorological and pest phenological forecasting platform developed for ICAR-IIRR. Integrates machine learning prediction models, weather APIs, radar precipitation maps, and agro-climatic advisories to forecast crop pest outbreaks.",
    techStack: ["Python", "Machine Learning", "FastAPI", "React"],
    image: "/assets/projects/rice-pest.jpg",
    badge: "AI Forecasting Portal",
    liveUrl: "http://www.iirrricepest.org/",
    features: [
      "Real-time weather alerts and 15-day extended agro-climate forecasting",
      "Geolocation-based weather warnings and pest phenological models",
      "Optimized decision support dashboard for agricultural scientists and farmers",
    ],
  },
  {
    id: "fintrack",
    title: "Personal Finance Tracker",
    subtitle: "Web app to track expenses, manage budgets and visualize spending patterns.",
    description:
      "FinTrack is a full-featured personal finance and budget management application designed to help users track transactions, manage category budgets, monitor milestone savings goals, and analyze financial performance with interactive visual charts.",
    techStack: ["React", "Node.js", "MongoDB"],
    image: "/assets/projects/fintrack.jpg",
    badge: "Full Stack Web App",
    liveUrl: "https://fintrack-xi-dun.vercel.app/",
    githubUrl: "https://github.com/devireddymounika/fintrack",
    features: [
      "Full-featured personal finance & budget management web application",
      "Real-time transaction tracking and custom category budget management",
      "Milestone savings goal monitoring & financial performance analysis",
    ],
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    subtitle: "Interactive 3D portfolio with room navigation and dynamic content.",
    description:
      "Interactive 3D developer workspace portfolio built with React, Three.js, React Three Fiber, and Tailwind CSS. Features realistic room modeling, dynamic lighting, interactive 3D light switches, and camera navigation.",
    techStack: ["HTML", "CSS", "JavaScript", "Three.js"],
    image: "/assets/hero_room_1.jpg",
    badge: "Interactive 3D Web",
    liveUrl: "https://mounika-portfolio-sable.vercel.app/",
    githubUrl: "https://github.com/devireddymounika/mounika-portfolio",
    features: [
      "Interactive 3D room navigation with GSAP smooth camera rigs",
      "Realistic lighting, PBR materials, and interactive light switches",
      "Responsive layout with full tech stack and project showcase",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Developer",
    company: "ICAR-Indian Institute of Rice Research (IIRR)",
    period: "2024 - Present",
    description: [
      "Developed and published the live RAISE IIRR mobile app on Google Play Store using Flutter.",
      "Engineered the IIRR Geo Rice geospatial dashboard using React, GIS tools, and PostgreSQL.",
      "Implemented AI/ML models for the Rice Pest Pheno Forecasting Portal.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Tech & Software Solutions",
    period: "2023 - 2024",
    description: [
      "Built interactive web applications using React, Spring Boot, and PostgreSQL.",
      "Developed FinTrack, a financial tracking and budget analytics web platform.",
      "Designed and consumed RESTful APIs and implemented secure user authentication.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Technology in Computer Science & Engineering",
    institution: "Computer Science Engineering",
    period: "2020 - 2024",
    details: "Specialized in Full Stack Web, Mobile Application Development (Flutter), and AI Applications.",
  },
];

export const CERTIFICATIONS = [
  "Flutter Mobile Application Development",
  "Java SE Software Engineering",
  "Spring Boot & RESTful Microservices Architecture",
  "PostgreSQL Relational Database Systems",
  "AI / ML Predictive Analytics Specialist",
];
