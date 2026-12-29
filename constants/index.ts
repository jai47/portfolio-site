import { ASSETS } from "./assets";

export { ASSETS } from "./assets";

export const styles = {
  paddingX: "sm:px-16 px-6",
  paddingY: "sm:py-16 py-6",
  padding: "sm:px-16 px-6 sm:py-16 py-10",
  heroHeadText:
    "font-extrabold text-white text-[80px] leading-[1.05] tracking-tight mt-2",
  heroSubText:
    "text-[#dfd9ff] font-semibold text-[35px] leading-[1.35]",
  sectionHeadText:
    "text-white font-black text-[28px] sm:text-[40px] md:text-[50px] lg:text-[60px]",
  sectionSubText:
    "text-[12px] sm:text-[14px] md:text-[18px] text-secondary uppercase tracking-wider",
};

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "tech", title: "Tech" },
  { id: "projects", title: "Projects" },
  { id: "research", title: "Research" },
  { id: "education", title: "Education" },
  { id: "contact", title: "Contact" },
];

// Entries without a logo in public/assets/tech show `label` inside the ball.
type Technology = { name: string } & (
  | { icon: string; label?: never }
  | { label: string; icon?: never }
);

export const technologies: Technology[] = [
  { name: "JavaScript", icon: ASSETS.tech.javascript },
  { name: "TypeScript", icon: ASSETS.tech.typescript },
  { name: "Python", icon: ASSETS.tech.python },
  { name: "C++", icon: ASSETS.tech.cplusplus },
  { name: "React.js", icon: ASSETS.tech.react },
  { name: "Next.js", icon: ASSETS.tech.nextjs },
  { name: "Tailwind CSS", icon: ASSETS.tech.tailwind },
  { name: "Redux Toolkit", icon: ASSETS.tech.redux },
  { name: "Framer Motion", icon: ASSETS.tech.framermotion },
  { name: "GSAP", label: "GSAP" },
  { name: "shadcn/ui", label: "ui" },
  { name: "Node.js", icon: ASSETS.tech.nodejs },
  { name: "NestJS", icon: ASSETS.tech.nestjs },
  { name: "Express.js", icon: ASSETS.tech.express },
  { name: "FastAPI", icon: ASSETS.tech.fastapi },
  { name: "Payload CMS", label: "CMS" },
  { name: "PostgreSQL", icon: ASSETS.tech.postgresql },
  { name: "MongoDB", icon: ASSETS.tech.mongodb },
  { name: "Redis", icon: ASSETS.tech.redis },
  { name: "Prisma", icon: ASSETS.tech.prisma },
  { name: "Docker", icon: ASSETS.tech.docker },
  { name: "Kubernetes", label: "K8s" },
  { name: "Kafka", label: "Kafka" },
  { name: "Nginx", label: "NGX" },
  { name: "AWS", icon: ASSETS.tech.aws },
  { name: "GraphQL", icon: ASSETS.tech.graphql },
  { name: "Git", icon: ASSETS.tech.git },
  { name: "scikit-learn", label: "SKL" },
  { name: "XGBoost", label: "XGB" },
  { name: "Wav2Vec2", label: "W2V" },
  { name: "RAG", label: "RAG" },
  { name: "MCP", label: "MCP" },
];

export const experiences = [
  {
    title: "Freelancing",
    company: "Self-Employed",
    date: "Sep 2026 – Present",
    points: [
      "Built Bandobastt, an event-vendor marketplace on Payload CMS with Razorpay, discipline search, verified vendor onboarding and dashboards, portfolio and pricing pages.",
      "Built RolePilot, a web app that automates the job-hunting workflow, using FastAPI, RAG, and React.",
      "Built Spanwrap Pipeline, an automated blog research and generation pipeline that takes topics from research through to drafted posts.",
    ],
  },
  {
    title: "Full Stack Software Engineer",
    company: "Cogneet",
    date: "Feb 2026 – Sep 2026",
    points: [
      "Developed and maintained scalable full-stack applications across frontend (React/Next.js) and backend (Node.js/NestJS) in production.",
      "Collaborated with product, design, and QA teams to ship production-ready features and optimize system performance.",
    ],
  },
  {
    title: "Machine Learning Intern",
    company: "AlgoCure",
    date: "Feb 2026 – Mar 2026",
    points: [
      "Developed core ML algorithms driving the company's proprietary models using transformer-based and classical feature extraction methods.",
    ],
  },
  {
    title: "Operational & Technical Lead Intern",
    company: "Xcubit",
    date: "Aug 2025 – Jan 2026",
    points: [
      "Led technical and operational workflows for a full-stack event platform (xcubit.in) built with Next.js 15, MongoDB, Redis, and Razorpay; handled 3,000+ registrations.",
      "Implemented a Redis-based read-through caching layer with graceful degradation, cutting database load and improving response times.",
    ],
  },
  {
    title: "Software Developer Intern",
    company: "Vief.in / VastavIntellect.com",
    date: "Dec 2024 – Feb 2025",
    points: [
      "Built production features for a legal and IP consultancy platform.",
      "Implemented secure authentication, REST APIs, and content management workflows.",
    ],
  },
];

const tag = (name: string, color: string) => ({ name, color });

export const projects = [
  {
    name: "Bandobastt",
    description:
      "Event-vendor marketplace on Payload CMS with Razorpay, discipline search, verified vendor onboarding and dashboards, and portfolio and pricing pages.",
    tags: [
      tag("Payload CMS", "blue-text-gradient"),
      tag("Razorpay", "green-text-gradient"),
    ],
    image: ASSETS.projects.bandobastt,
    live_link: "https://bandobastt.com",
  },
  {
    name: "RolePilot",
    description: "Web app that automates the job-hunting workflow.",
    tags: [
      tag("FastAPI", "blue-text-gradient"),
      tag("RAG", "green-text-gradient"),
      tag("React", "pink-text-gradient"),
    ],
    image: ASSETS.projects.rolepilot,
    live_link: "https://jobs.spanwrap.com",
  },
  {
    name: "Spanwrap Pipeline",
    description:
      "Automated blog research and generation pipeline that takes topics from research through to drafted posts.",
    tags: [tag("Automation", "blue-text-gradient")],
    image: ASSETS.projects.spanwrap,
    live_link: "https://pipeline.spanwrap.com",
  },
  {
    name: "hj2 — VPS Deployment CLI",
    description:
      "Published npm CLI deploying Node.js/static apps to any Ubuntu/Debian VPS: auto-generated Nginx reverse proxy + Let's Encrypt TLS, hardened systemd sandboxing, health-check-gated blue-green releases with instant rollback, and multi-server profiles.",
    tags: [
      tag("Node.js", "blue-text-gradient"),
      tag("Nginx", "green-text-gradient"),
      tag("Certbot/TLS", "pink-text-gradient"),
      tag("systemd", "blue-text-gradient"),
      tag("Blue-Green Deploy", "green-text-gradient"),
    ],
    image: ASSETS.projects.creator,
    live_link: "https://www.npmjs.com/package/@jai47/hj2",
  },
  {
    name: "BikeBuddiesMore.com",
    description:
      "Headless commerce + community platform: 14-module NestJS backend, Shopify Storefront API (GraphQL) for product/cart/checkout, multi-vendor marketplace with HMAC-verified webhooks, dual-layer auth, and a 23+ component admin dashboard.",
    tags: [
      tag("Remix", "blue-text-gradient"),
      tag("NestJS", "green-text-gradient"),
      tag("MongoDB", "pink-text-gradient"),
      tag("Shopify", "blue-text-gradient"),
      tag("GraphQL", "green-text-gradient"),
    ],
    image: ASSETS.projects.bikebuddies,
    live_link: "https://bikesbuddiesandmore.com/",
    // source_code_link: "https://github.com/jai47",
  },
  {
    name: "The Box Factory",
    description:
      "Enterprise inventory & ops system with row-level locking, three-layer security gate, automated low-stock alerts, and AI-powered search.",
    tags: [
      tag("Next.js", "blue-text-gradient"),
      tag("Payload CMS", "green-text-gradient"),
      tag("PostgreSQL", "pink-text-gradient"),
      tag("Docker", "blue-text-gradient"),
      tag("AWS", "green-text-gradient"),
      tag("ERP/CRM", "pink-text-gradient"),
    ],
    image: ASSETS.projects.boxFactory,
    live_link: "https://boxf.47.run",
    source_code_link: "https://github.com/jai47",
  },
  {
    name: "Aakaar Medical",
    description:
      "CMS-powered product site with a 17-block layout builder, 6 Payload plugins, live preview, and on-demand ISR revalidation.",
    tags: [
      tag("Next.js", "blue-text-gradient"),
      tag("Payload CMS", "green-text-gradient"),
      tag("MongoDB", "pink-text-gradient"),
      tag("AWS", "blue-text-gradient"),
      tag("GSAP", "green-text-gradient"),
    ],
    image: ASSETS.projects.aakaar,
    live_link: "https://vm-aakaar.in",
    source_code_link: "https://github.com/jai47",
  },
  {
    name: "HRMS",
    description:
      "20-module ERP-style HR system covering attendance, biometrics, payroll, leaves, reviews, and tasks with RBAC and Zod validation.",
    tags: [
      tag("Next.js", "blue-text-gradient"),
      tag("Prisma", "green-text-gradient"),
      tag("PostgreSQL", "pink-text-gradient"),
      tag("NextAuth", "blue-text-gradient"),
      tag("ERP/CRM", "green-text-gradient"),
    ],
    image: ASSETS.projects.hrms,
    live_link: "https://hrms-sts3.vercel.app",
    source_code_link: "https://github.com/jai47",
  },
  {
    name: "Xcubit.in",
    description:
      "Full-stack event hosting platform with ticket purchases, NextAuth auth, Razorpay payments, and Redis read-through caching — handled 3,000+ registrations.",
    tags: [
      tag("Next.js", "blue-text-gradient"),
      tag("MongoDB", "green-text-gradient"),
      tag("Redis", "pink-text-gradient"),
      tag("NextAuth", "blue-text-gradient"),
      tag("GSAP", "green-text-gradient"),
    ],
    image: ASSETS.projects.xcubit,
    live_link: "https://xcubit.vercel.app/",
    source_code_link: "https://github.com/jai47",
  },
  {
    name: "VastavIntellect.com",
    description:
      "Production-grade legal & IP consultancy platform with React 19, JWT auth, TinyMCE CMS, document uploads, and Excel reporting.",
    tags: [
      tag("React", "blue-text-gradient"),
      tag("Node.js", "green-text-gradient"),
      tag("MongoDB", "pink-text-gradient"),
      tag("JWT", "blue-text-gradient"),
      tag("Express", "green-text-gradient"),
    ],
    image: ASSETS.projects.vastav,
    live_link: "https://vastavintellect.com",
    source_code_link: "https://github.com/jai47",
  },
  {
    name: "Sankalp",
    description:
      "Centralized club management platform with event hosting, attendance tracking, verifiable certificates, Socket.io realtime updates, and Docker deployment.",
    tags: [
      tag("Next.js", "blue-text-gradient"),
      tag("Socket.io", "green-text-gradient"),
      tag("Redux", "pink-text-gradient"),
      tag("Express", "blue-text-gradient"),
      tag("Docker", "green-text-gradient"),
    ],
    image: ASSETS.projects.mobile,
    source_code_link: "https://github.com/jai47",
  },
  {
    name: "Depression Detection",
    description:
      "Full-stack app detecting depression from voice samples using Wav2Vec2, XGBoost, and a Flask ML API — privacy-first, inspired by AICVMD-2025 research.",
    tags: [
      tag("Next.js", "blue-text-gradient"),
      tag("Flask", "green-text-gradient"),
      tag("Wav2Vec2", "pink-text-gradient"),
      tag("XGBoost", "blue-text-gradient"),
      tag("MongoDB", "green-text-gradient"),
    ],
    image: ASSETS.projects.backend,
    source_code_link: "https://github.com/jai47",
  },
  {
    name: "Echiesta",
    description:
      "Live event registration platform that handled 3,000+ registrations and 1,300+ attendees — won 2nd prize at HackSplash.",
    tags: [
      tag("React", "blue-text-gradient"),
      tag("Node.js", "green-text-gradient"),
      tag("Express", "pink-text-gradient"),
      tag("Firebase", "blue-text-gradient"),
    ],
    image: ASSETS.projects.web,
    source_code_link: "https://github.com/jai47",
  },
];

export const projectTechnologies = Array.from(
  new Set(projects.flatMap((p) => p.tags.map((t) => t.name)))
).sort((a, b) => a.localeCompare(b));

export const research = [
  {
    title: "Fatigue-Aware Offer Targeting",
    status: "US Patent Filed",
    date: "2026",
    description:
      "Filed US patent on expected-net-utility offer targeting using itemized receipt data.",
  },
  {
    title: "Depression Detection from Video",
    status: "Patent Granted",
    date: "2025",
    description:
      "Patent granted for a video-based depression detection pipeline using FaceNet.",
  },
  {
    title: "Depression Detection from Audio",
    status: "Conference Paper",
    date: "2025",
    description:
      "Published at AICVMD-2025, BHU; classical + transformer-based (Wav2Vec2) methods.",
  },
];

export const certifications = [
  { name: "OCI Architect Associate 2025", issuer: "Oracle" },
];

export const education = [
  {
    school: "Echelon Institute of Technology",
    affiliation: "Affiliated to J.C. Bose University, YMCA",
    degree: "B.Tech, Computer Science & Engineering",
    location: "Faridabad, Haryana",
    date: "2022 – 2026",
  },
];

export const siteConfig = {
  name: "Jai Mishra",
  title: "Jai | Portfolio",
  email: "official.jaimishra@gmail.com",
  phone: "+91 9599027965",
  location: "Faridabad, Haryana, 121001",
  linkedin: "https://linkedin.com/in/jai47",
  github: "https://github.com/jai47",
  about:
    "I'm an AI engineer and full-stack developer with experience in building scalable production systems and AI-powered applications. I'm proficient in Python, FastAPI, Node.js, and modern ML techniques, with hands-on experience in transformer-based models and audio-based ML, and I design distributed architectures using Kafka, Redis, Docker, and Kubernetes. My work is backed by published research, a granted patent, and a strong foundation in building and deploying production-grade software.",
  heroTagline: "AI Engineer · Frontend · Backend · Fullstack",
};
