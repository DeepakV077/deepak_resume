const projects = [
  {
    id: 1,
    slug: "securetrail",
    priority: 1,
    tier: "featured",
    badge: "Open Source CLI · v1.2.1",
    title: "SecureTrail",
    subtitle: "Unified Security Scanning CLI for Developers",
    category: "Open Source / Developer Tools / Application Security",
    description:
      "An open-source security scanning CLI designed to help developers identify security risks in their codebases before deployment.",
    previewType: "terminal",
    image: "",
    imageAlt: "SecureTrail command-line security scan preview",
    technologies: [
      "TypeScript",
      "Node.js",
      "npm",
      "GitHub Actions",
      "CLI Architecture",
      "DevSecOps",
    ],
    features: [
      "Secret detection with automatic redaction across outputs",
      "Environment configuration & .env security scanning",
      "Dependency vulnerability scanning via OSV data",
      "Opt-in Static Application Security Testing (SAST)",
      "Unified risk intelligence & prioritized findings",
      "Terminal, deterministic JSON, and SARIF 2.1.0 reporting",
      "CI/CD integration with exit-code contracts & monorepo support",
      "Configurable scanning workflows (.securetrailrc.json)",
    ],
    github: "https://github.com/DeepakV077/securetrail",
    npm: "https://www.npmjs.com/package/securetrail",
    live: "",
    installCommand: "npm install -g securetrail",
    terminalLines: [
      { type: "cmd", text: "npm install -g securetrail" },
      { type: "cmd", text: "securetrail scan . --format sarif --output results.sarif" },
      { type: "info", text: "SecureTrail v1.2.1 · Scanners: secrets, environment, dependencies" },
      { type: "ok", text: "secrets       42 files analyzed · coverage complete" },
      { type: "ok", text: "environment   .env boundary checks verified" },
      { type: "warn", text: "dependencies  OSV advisory check completed · review findings" },
      { type: "cmd", text: "securetrail risk ." },
      { type: "info", text: "SARIF 2.1.0 written to results.sarif · sensitive literals redacted" },
    ],
    overview:
      "SecureTrail is an open-source, MIT-licensed command-line security scanner built in TypeScript and published on npm. It brings secrets scanning, environment configuration checks, OSV-backed dependency auditing, and opt-in Babel AST SAST analysis into one developer-friendly CLI workflow.",
    problem:
      "Developers often rely on disconnected tools to check for leaked secrets, unsafe environment configuration, vulnerable packages, and risky code patterns—causing security checks to be skipped before commits or CI runs.",
    solution:
      "Built a unified CLI (`securetrail scan .` and `securetrail risk .`) with deterministic JSON (schema v1.0.0) and SARIF 2.1.0 outputs, strict exit codes for CI/CD pipelines, and automatic redaction of matched secret literals across all reports.",
    myRole:
      "Author and maintainer. Designed the multi-scanner CLI architecture, Babel AST analysis integration, monorepo lockfile resolution, risk prioritization engine, configuration validation, and npm/GitHub Actions release workflow.",
    architecture:
      "Modular TypeScript scanner pipeline running built-in Secrets, Environment, Dependency (OSV), and opt-in SAST scanners with normalized per-file coverage tracking (`eligibleFiles`, `analyzedFiles`, `unsupportedFiles`, `timedOutFiles`), guarded output writers, and workspace root resolution.",
    challenges: [
      "Preventing accidental exposure of detected secret literals in terminal, JSON, SARIF, and config outputs",
      "Tracking accurate scan completeness across partial, timed-out, or unsupported files (`--fail-on-incomplete`)",
      "Resolving monorepo workspace lockfiles across npm, pnpm, and Yarn projects",
      "Ensuring reliable cross-platform CLI execution on Node.js >= 20",
    ],
    learnings: [
      "AST-based static analysis using @babel/parser and @babel/traverse",
      "SARIF 2.1.0 schema compliance for GitHub Code Scanning integration",
      "Designing strict CI/CD exit-code contracts and unit/integration testing with Jest",
    ],
  },
  {
    id: 2,
    slug: "kareem-bhai-veetu-biryani",
    priority: 2,
    tier: "featured",
    badge: "Client Full-Stack Platform",
    title: "Kareem Bhai Veetu Biryani",
    subtitle: "Full-Stack Food Ordering & Delivery Management System",
    category: "Full Stack / Food Delivery / Business Application",
    description:
      "A full-stack food ordering and delivery management application developed for a local food business in Chennai.",
    previewType: "architecture",
    image: "",
    imageAlt: "Kareem Bhai Veetu Biryani full-stack order lifecycle and role workflow diagram",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "Supabase",
      "PostgreSQL",
      "Razorpay",
    ],
    features: [
      "Customer registration, authentication & address management",
      "Product browsing, offers, combos, cart & checkout",
      "Razorpay payment integration with verification & webhooks",
      "Live order lifecycle tracking & customer order history",
      "Admin order management & catalog control",
      "Delivery partner assignment & fulfillment workflows",
    ],
    github: "",
    live: "",
    orderLifecycle: [
      "Confirmed",
      "Preparing",
      "Out for Delivery",
      "Delivered",
    ],
    overview:
      "A complete full-stack food ordering, payment, and delivery operations platform built for a Chennai-based food business, connecting customers, kitchen/admin operators, and delivery partners inside one cohesive system.",
    problem:
      "Local food businesses often rely on manual phone/WhatsApp order taking or high-commission aggregators, leaving them without structured order tracking, verified digital payments, or delivery assignment workflows.",
    solution:
      "Engineered a custom React + Express.js + Supabase/PostgreSQL application covering customer ordering, Razorpay checkout verification, webhook state synchronization, and role-separated admin and delivery partner dashboards.",
    myRole:
      "Full Stack Developer. Designed the PostgreSQL relational schema, Supabase Row Level Security policies, Express.js payment verification and webhook endpoints, and customer, admin, and delivery interfaces.",
    architecture:
      "React + Vite frontend communicating with Express.js backend services and Supabase (Auth + PostgreSQL with RLS). Role-based access separates Customer, Admin, and Delivery Partner capabilities around the four-stage order lifecycle: Confirmed → Preparing → Out for Delivery → Delivered.",
    challenges: [
      "Enforcing strict Row Level Security and role-based access control across customer, admin, and delivery views",
      "Handling Razorpay signature verification and asynchronous webhook events reliably",
      "Designing an intuitive multi-role order state machine from confirmation through delivery",
    ],
    learnings: [
      "Production-oriented PostgreSQL schema design and Supabase RLS policies",
      "Idempotent payment verification and webhook signature validation",
      "Translating local business operations into clear digital workflows",
    ],
  },
  {
    id: 3,
    slug: "oceanai",
    priority: 3,
    tier: "selected",
    badge: "AI & Visualization",
    title: "OceanAI",
    subtitle: "AI-Powered Marine Intelligence Platform",
    category: "AI / Marine Intelligence",
    description:
      "An AI-powered marine intelligence platform providing marine species prediction, weather prediction, and interactive environmental data visualization.",
    previewType: "image",
    image: "/projects/oceanai.webp",
    imageAlt: "OceanAI marine intelligence dashboard screenshot",
    technologies: ["React", "Node.js", "Firebase", "REST API", "AI"],
    features: [
      "Marine species prediction interface",
      "Weather prediction & condition tracking",
      "Environmental data visualization",
      "Interactive responsive dashboard",
    ],
    github: "https://github.com/DeepakV077/dooms",
    live: "https://oceanai.vercel.app",
    overview:
      "OceanAI is an AI-powered marine intelligence platform built to centralize environmental indicators, marine species insights, and weather predictions inside a clean analytical interface.",
    problem:
      "Marine and coastal intelligence data is frequently fragmented across disparate sources, making quick interpretation difficult for researchers and planners.",
    solution:
      "Developed a centralized web dashboard integrating REST APIs and AI-assisted prediction views for species patterns, weather conditions, and environmental trends.",
    myRole:
      "Designed and developed the frontend architecture, interactive dashboard components, responsive layouts, and API integration.",
    architecture:
      "React single-page dashboard backed by Node.js/REST API integrations and Firebase services for structured marine data views.",
    challenges: [
      "Structuring multi-parameter environmental data into readable visual cards",
      "Keeping dashboard layouts responsive across desktop and mobile viewports",
      "Designing reusable data-visualization components",
    ],
    learnings: [
      "Modular React dashboard architecture",
      "Asynchronous API state handling",
      "Information hierarchy for analytical UIs",
    ],
  },
  {
    id: 4,
    slug: "zyra-academy",
    priority: 4,
    tier: "selected",
    badge: "Technical Lead",
    title: "Zyra Academy",
    subtitle: "EdTech Web Platform & Learning Portal",
    category: "EdTech / Web Platform",
    description:
      "Web platform for Zyra Academy enabling learners to explore technical education resources, webinars, and career-oriented programs.",
    previewType: "image",
    image: "/projects/zyra.webp",
    imageAlt: "Zyra Academy web platform screenshot",
    technologies: ["React", "Vite", "Tailwind CSS", "Supabase"],
    features: [
      "Technical education & webinar showcase",
      "Supabase-backed data integration",
      "Responsive modern UI architecture",
      "Fast Vite production bundling",
    ],
    github: "",
    live: "https://zyraacademy.vercel.app",
    overview:
      "Zyra Academy is an EdTech web platform delivering structured technical education resources, webinars, and student-focused digital initiatives.",
    problem:
      "Students exploring modern software engineering often struggle to navigate scattered tutorials without clear learning pathways or cohesive digital tools.",
    solution:
      "As Technical Lead, built and maintained the Zyra Academy web application using React, Vite, Tailwind CSS, and Supabase with a focus on clarity, performance, and responsive design.",
    myRole:
      "Technical Lead (2025 – Present). Led technical direction, frontend architecture, UI/UX implementation, Supabase integration, and deployment.",
    architecture:
      "React + Vite application styled with Tailwind CSS and integrated with Supabase backend services.",
    challenges: [
      "Coordinating product updates alongside visual and content iterations",
      "Designing clean, fast-loading pages for student audiences",
      "Integrating Supabase services cleanly within the frontend",
    ],
    learnings: [
      "Technical coordination across product and design workflows",
      "Supabase integration patterns with React and Vite",
      "Performance-focused frontend delivery",
    ],
  },
  {
    id: 5,
    slug: "mazhai-thuli",
    priority: 5,
    tier: "selected",
    badge: "Software Platform",
    title: "Mazhai Thuli",
    subtitle: "Smart Rainwater Harvesting Monitoring Software",
    category: "Sustainability / Smart Water Management",
    description:
      "A software platform developed for a proposed smart rainwater harvesting solution for Nallur Village, covering storage tank level monitoring, water level detection, overflow alerts, and groundwater recharge workflow monitoring.",
    previewType: "image",
    image: "/projects/mazhaithuli.webp",
    imageAlt: "Mazhai Thuli rainwater harvesting monitoring dashboard screenshot",
    technologies: ["React", "Vite", "Tailwind CSS", "Firebase", "Recharts"],
    features: [
      "Storage tank level monitoring interface",
      "Water level detection & threshold visualization",
      "Overflow alert notifications",
      "Proposed overflow-water diversion workflow for groundwater recharge",
    ],
    github: "",
    live: "https://rainwater-harvesting-33.onrender.com",
    overview:
      "Mazhai Thuli is a software monitoring platform built for a proposed smart rainwater harvesting initiative for Nallur Village. My contribution was strictly software development—creating the web interface to track storage levels, trigger overflow alerts, and model the proposed overflow-water diversion workflow for groundwater recharge.",
    problem:
      "Rural rainwater harvesting proposals need clear digital monitoring and alert workflows so storage overflow can be identified early and routed toward groundwater recharge.",
    solution:
      "Built a web-based monitoring and visualization platform with Firebase integration and Recharts data views to represent tank levels, water level thresholds, overflow alerts, and the proposed diversion workflow.",
    myRole:
      "Software Developer (software development only; did not build or deploy physical IoT hardware). Built the React dashboard, Recharts visualizations, and Firebase data layer.",
    architecture:
      "React + Vite dashboard styled with Tailwind CSS, using Recharts for level visualization and Firebase for application data persistence.",
    challenges: [
      "Presenting water-level thresholds and overflow alerts with immediate visual clarity",
      "Modeling the proposed groundwater recharge diversion workflow clearly in software",
      "Maintaining responsive charts across varying viewport sizes",
    ],
    learnings: [
      "Data visualization design with Recharts",
      "Structuring alert thresholds and monitoring states",
      "Designing software interfaces for sustainability initiatives",
    ],
  },
  {
    id: 6,
    slug: "avis-saloon",
    priority: 6,
    tier: "selected",
    badge: "Client Website",
    title: "Avis Saloon",
    subtitle: "Business & Brand Showcase Website",
    category: "Client Website / Business Website",
    description:
      "A responsive business website created for Avis Saloon to strengthen digital branding, present grooming services clearly, and enhance customer experience.",
    previewType: "image",
    image: "/projects/avis.webp",
    imageAlt: "Avis Saloon responsive business website screenshot",
    technologies: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    features: [
      "Cohesive business branding & visual identity",
      "Structured grooming service presentation",
      "Gallery & customer contact experience",
      "Mobile-first responsive layout",
    ],
    github: "",
    live: "https://avis-saloon.vercel.app",
    overview:
      "A custom business website developed for Avis Saloon to establish a polished digital presence, showcase services and pricing, and make customer inquiries effortless across devices.",
    problem:
      "Local service businesses often lack a clean, mobile-friendly website that communicates service quality and brand identity effectively.",
    solution:
      "Designed and shipped a fast, responsive React + Tailwind CSS business website focused on visual polish, service clarity, and mobile usability.",
    myRole:
      "Freelance Web Developer. Handled client requirements gathering, UI/UX design, frontend implementation, and deployment.",
    architecture:
      "Static-first React + Vite application styled with Tailwind CSS and deployed on Vercel.",
    challenges: [
      "Balancing rich visual service presentation with fast mobile page loads",
      "Translating client brand preferences into an accessible layout",
    ],
    learnings: [
      "End-to-end client communication and requirement translation",
      "Service-business UX and mobile-first responsive polish",
    ],
  },
  {
    id: 7,
    slug: "ur-salon",
    priority: 7,
    tier: "selected",
    badge: "Client Website",
    title: "UR Salon",
    subtitle: "Professional Salon Digital Presence",
    category: "Client Website / Business Website",
    description:
      "A responsive business website crafted for UR Salon to present grooming services, pricing, and brand identity with modern UI/UX.",
    previewType: "image",
    image: "/projects/ur.webp",
    imageAlt: "UR Salon business website screenshot",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    features: [
      "Service catalog & structured pricing",
      "Brand-aligned visual presentation",
      "Responsive desktop and mobile layouts",
      "Clean customer navigation",
    ],
    github: "",
    live: "https://ur-salon.in",
    overview:
      "UR Salon is a client business website built to present grooming services, pricing tables, and brand identity through a refined, responsive web interface.",
    problem:
      "Customers needed a clear online destination to browse grooming services and pricing without clutter or slow-loading pages.",
    solution:
      "Built a lightweight, responsive React and Tailwind CSS website emphasizing clean typography, scannable service menus, and direct customer engagement.",
    myRole:
      "Freelance Frontend Developer. Designed the visual layout, service presentation components, and responsive styling.",
    architecture:
      "Lightweight React single-page business site built with Tailwind CSS and deployed to a custom domain.",
    challenges: [
      "Structuring detailed service and pricing sections cleanly on narrow mobile screens",
      "Optimizing layout clarity for first-time visitors",
    ],
    learnings: [
      "Business-oriented UI/UX structuring",
      "Responsive pricing and catalog presentation",
    ],
  },
  {
    id: 8,
    slug: "affordshop",
    priority: 8,
    tier: "additional",
    badge: "Full Stack Project",
    title: "AffordShop",
    subtitle: "Full-Stack E-Commerce Web Application",
    category: "Full Stack / E-Commerce",
    description:
      "A full-stack e-commerce web application built with React, Express.js, and PostgreSQL featuring authentication, product management, and cart workflows.",
    previewType: "image",
    image: "/projects/affordshop.webp",
    imageAlt: "AffordShop e-commerce application screenshot",
    technologies: ["React", "Express.js", "PostgreSQL", "Tailwind CSS"],
    features: [
      "User authentication workflow",
      "Product catalog & management",
      "Shopping cart state management",
      "Responsive storefront layout",
    ],
    github: "https://github.com/DeepakV077/AffordShop",
    live: "",
    overview:
      "AffordShop is a full-stack e-commerce project exploring decoupled REST API architecture with React on the frontend and Express.js + PostgreSQL on the backend.",
    problem:
      "Practiced designing a clean separation between storefront UI state and relational database persistence for products, users, and carts.",
    solution:
      "Implemented a React + Tailwind CSS frontend paired with Express.js REST endpoints and PostgreSQL data modeling.",
    myRole:
      "Full Stack Developer. Built the frontend storefront, REST API endpoints, and PostgreSQL schema.",
    architecture:
      "Decoupled React client communicating with an Express.js API server backed by PostgreSQL.",
    challenges: [
      "Designing relational schemas for products, users, and cart items",
      "Synchronizing client cart state with backend API responses",
    ],
    learnings: [
      "PostgreSQL relational modeling",
      "Express.js REST API structuring and middleware patterns",
    ],
  },
];

export default projects;
