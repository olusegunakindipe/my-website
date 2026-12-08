import { AcademicResearcher } from "../../public/assets/icons/AcademicResearcher";
import { Approach } from "../../public/assets/icons/Approach";
import { Software } from "../../public/assets/icons/Software";
import { WebConsultant } from "../../public/assets/icons/WebConsultant";
import { Work } from "../../public/assets/icons/Work";
import { Workflow } from "../../public/assets/icons/Workflow";

export const navigation = [
  { id: "home", name: "Home" },
  { id: "services", name: "Services" },
  { id: "projects", name: "Projects" },
  { id: "about", name: "About Me" },
  { id: "experience", name: "Experience" },
  { id: "articles", name: "Articles" },
  { id: "contact", name: "Contact" },
];

export const projects = [
  {
    title: "ISDRC Nigeria",
    description:
      "Tech consultant to the Inclusive and Sustainable Development Research Center (ISDRC), an independent think tank delivering research and policy support for inclusive growth across the Global South. I guide their technology and digital platform so their research reaches policymakers clearly.",
    imageUrl: "/assets/isdrc.webp",
    link: "https://isdrcnigeria.org/",
  },
  {
    title: "CVJungle",
    description:
      "Built CVJungle, a CV and LinkedIn optimization product that aligns real experience to role, seniority, and industry. Truthful rewrites, ATS readable PDF export, and matching LinkedIn headline and About without inventing skills.",
    imageUrl: "/assets/cvjungle-hero.webp",
    link: "https://cvjungle.com/",
  },
  {
    title: "zkTUBE",
    description:
      "Founding frontend engineer at zkTube, an early-stage blockchain and ZK-rollup company. I set up the entire frontend architecture from scratch, chose the stack, defined component standards with React and Ant Design, and built the core UI library the platform grew on.",
    imageUrl: "/assets/zktube.webp",
    link: "https://zktube.io/",
  },
  {
    title: "Aavegotchi",
    description:
      "Contributed to Aavegotchi, a blockchain gaming multiverse on Base where players earn crypto, customize onchain avatars, and compete across interoperable games. Worked on product experiences at the intersection of Web3, NFTs, and play to earn gameplay.",
    imageUrl: "/assets/aavegotchi.webp",
    link: "https://www.aavegotchi.com/",
  },
];

export const detailItems = [
  {
    icon: <Software height="24" width="24" fill="white" />,
    heading: "SOFTWARE ENGINEERING",
    description:
      "Build robust, AI-ready web applications with React, Next.js, TypeScript, Node.js, and Python (FastAPI), from fast frontends with strong Core Web Vitals to scalable backends and OAuth 2.0/OIDC identity on AWS Cognito, Lambda, and DynamoDB, deployed on AWS and GCP.",
  },
  {
    icon: <WebConsultant height="24" width="24" fill="white" />,
    heading: "WEB CONSULTANT",
    description:
      "Strategic guidance for AI-augmented digital products. From product discovery to launch, I help teams ship experiences that convert, adapt, and stay ahead of the curve.",
  },
  {
    icon: <Workflow height="24" width="24" fill="white" />,
    heading: "AI & MACHINE LEARNING",
    description:
      "Integrate LLM APIs (Anthropic, OpenAI) and agentic workflows into your stack, and adopt AI-assisted development with clear guardrails: mandatory code review, automated tests, and security checks, so teams ship faster without compromising quality.",
  },
  {
    icon: <AcademicResearcher height="24" width="24" fill="white" />,
    heading: "ACADEMIC RESEARCHER",
    description:
      "Turn complex research into clear digital products: interactive tools, intelligent visualizations, and publication-ready platforms powered by thoughtful engineering and AI where it adds leverage.",
  },
];

export const processItems = [
  {
    icon: <Work height="24" width="24" fill="white" />,
    heading: "How I Work",
    description:
      "From discovery to deployment, I pair clear communication with AI-assisted engineering. Models accelerate research, scaffolding, and reviews, while humans stay accountable for architecture, quality, and outcomes.",
  },
  {
    icon: <Approach height="24" width="24" fill="white" />,
    heading: "My Approach",
    description:
      "I blend design thinking, full-stack craft, and AI tooling to ship tailored solutions. Every decision, from frontend to backend, is grounded in strategy, performance, and experiences that feel intelligent without feeling opaque.",
  },
  {
    icon: <Workflow height="24" width="24" fill="white" />,
    heading: "Workflow",
    description:
      "My workflow is lean, agile, and AI-enhanced. From clean codebases and automated checks to cloud deployment, I run the full build cycle so you can launch with confidence and iterate faster.",
  },
];

export const testimonials = [
  {
    quote: "Our expectations were surpassed by the exceptional web design",
    description:
      "Detail and creativity exceeded our expectations during our website redesign. The visually stunning and user-friendly site he produced immediately enhanced our online presence",
    imageSrc: "/assets/abisoye.jpeg",
    name: "Abisoye Aremu",
    company: "Adevar Inc",
  },
  {
    quote: "Top-notch service from start to finish",
    description:
      "The process was smooth and the outcome outstanding. Our new site reflects our brand perfectly. We couldn’t be happier!",
    imageSrc: "/assets/tsam.jpeg",
    name: "Olufemi Titilayo",
    company: "Silverline Technologies",
  },
  {
    quote: "Absolutely transformed our online presence",
    description:
      "The intuitive design and professional look helped us gain more traction. Highly recommend working with Olusegun!",
    imageSrc: "/assets/emmanuella.jpeg",
    name: "Chiedu Emmanuella",
    company: "Chops Delight",
  },
  // TODO: DRAFT, not yet approved by Oluwasola Omoju. Confirm wording with
  // them before deploying, and swap imageSrc for their headshot once added.
  {
    quote: "A trusted technology partner for our research mission",
    description:
      "Olusegun brings clear thinking and sound technical judgment to everything we do online. His guidance has helped ISDRC present our research and policy work to stakeholders with confidence.",
    imageSrc: "/assets/isdrc-logo.jpeg",
    name: "Oluwasola Omoju",
    company: "Executive Director, ISDRC",
  },
];

export const stats = [
  { value: "6+", label: "Years shipping production web apps" },
  { value: "10K+", label: "Concurrent users served" },
  { value: "30+", label: "Locales delivered" },
  { value: "26%", label: "Organic traffic lift from App Router migration" },
];

export const experience = [
  {
    role: "Tech Consultant",
    company: "ISDRC Nigeria",
    period: "May 2026 – Present",
    current: true,
    summary:
      "Technology consultant to the Inclusive and Sustainable Development Research Center, an independent think tank delivering research and policy support for inclusive growth across the Global South.",
    highlights: [
      "Guide the organisation's technology direction and digital platform so its research and policy work reaches policymakers and stakeholders clearly.",
      "Advise on web strategy, tooling, and best practices for presenting publications, events, and partner information online.",
    ],
    tech: ["Tech Strategy", "Web Platform", "Consulting"],
  },
  {
    role: "Full Stack Engineer",
    company: "Keystone Education Group",
    period: "May 2022 – Present",
    current: true,
    summary:
      "Leading full-stack development of a global ed-tech platform connecting students with higher education institutions.",
    highlights: [
      "Rebuilt authentication end to end, moving from NextAuth to a custom AWS Cognito, DynamoDB, and JWT solution with concurrency-safe token refresh and role-based access across 30+ locales.",
      "Architected an OAuth 2.0 / OIDC authorization server on AWS Lambda and API Gateway, with login, token exchange, refresh, JWKS, and discovery endpoints.",
      "Led the Pages Router to App Router migration of high-traffic pages, driving a 26% increase in organic traffic and better Core Web Vitals.",
      "Designed database sharding, a Lokalise to Sanity translation pipeline for 30+ languages, and GitHub Actions CI/CD with zero-downtime deploys on Vercel and GCP Cloud Run.",
      "Brought Claude and other AI-assisted tools into team standards, and mentored junior engineers through structured code reviews.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "AWS",
      "Sanity",
      "GCP",
    ],
  },
  {
    role: "Software Engineer – Full Stack",
    company: "Easy Mobile Logistics Ltd (Lalamove)",
    period: "Aug 2021 – Feb 2022",
    summary:
      "Contributed to the web and mobile products of a global on-demand logistics platform.",
    highlights: [
      "Enhanced driver rating and real-time sensor tracking features with React, Redux, and generator functions.",
      "Built and maintained RESTful endpoints in PHP and Laravel for React and TypeScript frontends.",
      "Wrote comprehensive Jest and Testing Library suites that improved component reliability.",
    ],
    tech: ["React", "Redux", "TypeScript", "PHP", "Laravel", "Jest"],
  },
  {
    role: "Full Stack Engineer",
    company: "Astera Manufacturer Limited",
    period: "Apr 2020 – Aug 2021",
    summary:
      "Built web applications supporting IoT and LED event management systems.",
    highlights: [
      "Built Angular and Laravel single-page applications for complex IoT product workflows.",
      "Delivered a company-wide staff attendance system and an internal billing module.",
      "Optimised SQL query strategies and expanded test coverage to reduce user-reported bugs.",
    ],
    tech: ["Angular", "Laravel", "PHP", "SQL"],
  },
  {
    role: "Software Engineer",
    company: "YianIOT Technologies",
    period: "Jul 2019 – Mar 2020",
    summary:
      "Developed high-performance web applications and backend systems for IoT projects.",
    highlights: [
      "Built responsive Vue.js dashboards for IoT devices.",
      "Reduced API response times with Elasticsearch and Laravel MVC optimisations.",
      "Managed MySQL and SQL Server databases for performance and reliability.",
    ],
    tech: ["Vue.js", "Elasticsearch", "Laravel", "MySQL"],
  },
  {
    role: "Founding Frontend Engineer",
    company: "zkTube Technologies",
    period: "2019 – 2020",
    summary: "Early-stage blockchain and ZK-rollup technology company.",
    highlights: [
      "Established the entire frontend architecture from scratch, selecting the stack and defining component standards.",
      "Built the core UI component library and page structure in React and Ant Design.",
    ],
    tech: ["React", "Ant Design", "Web3"],
  },
];

export const education = [
  {
    degree: "MSc Computer Technology (Merit)",
    school: "Xiamen University, China",
    period: "2017 – 2019",
  },
  {
    degree: "BSc Computer Science (First Class Honours)",
    school: "University of Ibadan, Nigeria",
    period: "2011 – 2015",
  },
];
