const projects = [
  {
    id: 1,
    title: "OceanAI",
    subtitle: "AI-Powered Marine Intelligence Platform",
    description:
      "AI-powered marine intelligence platform that provides satellite-based environmental monitoring, interactive dashboards, geospatial visualization, and analytics to support ocean research and decision-making.",
    image: "/projects/oceanai.png",
    category: "AI • Full Stack",
    featured: true,
    technologies: [
      "React",
      "Node.js",
      "Firebase",
      "REST API",
      "AI"
    ],
    features: [
      "Interactive Dashboard",
      "Real-time Monitoring",
      "Analytics & Insights",
      "Responsive UI"
    ],
    github: "https://github.com/DeepakV077/dooms",
    live: "https://oceanai.vercel.app",
    badge: "Featured",
    accent: "#2563EB",
    overview:
      "OceanAI is an AI-powered marine intelligence platform designed to visualize environmental data, monitor marine conditions, and provide interactive analytics through a modern dashboard.",
    problem:
      "Marine monitoring data is often scattered across multiple systems and difficult to analyze efficiently.",
    solution:
      "OceanAI centralizes marine data into a single dashboard with AI-powered insights and interactive visualization.",
    myRole:
      "Designed and developed the complete frontend architecture, responsive UI, dashboard components, and API integration.",
    challenges: [
      "Building responsive analytics dashboards",
      "Optimizing performance",
      "Designing reusable components"
    ],
    learnings: [
      "Scalable React architecture",
      "State management",
      "Dashboard UX principles"
    ]
  },
  {
    id: 2,
    title: "Zyra Academy",
    subtitle: "EdTech Platform & Founder Project",
    description:
      "Official platform for Zyra Academy that enables students to explore courses, access learning resources, build professional resumes, and strengthen their technical careers through a modern, scalable web application.",
    image: "/projects/zyra.png",
    category: "EdTech • Startup",
    featured: false,
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "JavaScript"
    ],
    features: [
      "Authentication",
      "Responsive Design",
      "Cloud Database",
      "Modern UI"
    ],
   
    live: "https://zyraacademy.vercel.app",
    badge: "Founder Project",
    accent: "#7C3AED",
    overview:
      "Zyra Academy is a modern EdTech platform and founder initiative built to empower tech learners with structured courses, resume building tools, and career learning resources.",
    problem:
      "Aspiring developers struggle to find a centralized platform that combines quality curriculum, practical tools like resume generators, and career-readiness materials.",
    solution:
      "Developed Zyra Academy, a unified educational portal with course pathways, interactive resume utilities, and database-driven progress tracking.",
    myRole:
      "Founder and Lead Developer. Architected the client-side system, database schemas on Supabase, authentication flow, and course management portal.",
    challenges: [
      "Managing dynamic curriculum state",
      "Implementing real-time resume template generation",
      "Securing user data and course enrollments"
    ],
    learnings: [
      "Startup product lifecycle management",
      "Supabase architecture and authentication",
      "Rich text rendering and PDF layout generation"
    ]
  },
  {
    id: 3,
    title: "Mazhai Thuli",
    subtitle: "Smart Rainwater Harvesting Monitoring Platform",
    description:
      "Software platform developed for the AICTE Rural Internship to monitor storage tank levels, detect water levels, generate overflow alerts, and support groundwater recharge through intelligent rainwater harvesting.",
    image: "/projects/mazhaithuli.png",
    category: "Smart Village • Sustainability",
    featured: false,
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Firebase",
      "Recharts"
    ],
    features: [
      "Tank Level Monitoring",
      "Overflow Alerts",
      "Groundwater Recharge",
      "Analytics Dashboard"
    ],
   
    live: "https://rainwater-harvesting-33.onrender.com",
    badge: "AICTE Rural Internship",
    accent: "#06B6D4",
    overview:
      "Mazhai Thuli is a smart rainwater harvesting and level monitoring system designed for AICTE Rural Internship to optimize water conservation and prevent wastage.",
    problem:
      "Rainwater harvesting in rural areas lacks real-time monitoring, leading to storage overflow, inefficient groundwater recharge, and lack of visibility.",
    solution:
      "A software application integrated with IoT sensors that displays real-time tank level telemetry, alerts users of overflows, and optimizes groundwater injection.",
    myRole:
      "Lead Developer. Built the telemetry dashboard, integrated Firebase database triggers, and designed data visualizer using Recharts.",
    challenges: [
      "Visualizing rapid real-time telemetry datasets",
      "Designing offline-first caching for remote monitoring",
      "Configuring threshold-based notification systems"
    ],
    learnings: [
      "Real-time database triggers",
      "Telemetry data visualization using Recharts",
      "IoT-to-web telemetry synchronization"
    ]
  },
  {
    id: 4,
    title: "AffordShop",
    subtitle: "Modern Full Stack E-Commerce Platform",
    description:
      "A scalable e-commerce application with secure authentication, product management, shopping cart, and a clean user experience.",
    image: "/projects/affordshop.png",
    category: "E-Commerce",
    featured: false,
    technologies: [
      "React",
      "Express.js",
      "PostgreSQL",
      "Tailwind CSS"
    ],
    features: [
      "Authentication",
      "Shopping Cart",
      "Product Management",
      "Responsive UI"
    ],
    github: "https://github.com/DeepakV077/AffordShop",
    live: "",
    badge: "Production Ready",
    accent: "#10B981",
    overview:
      "AffordShop is a full-featured, production-ready, full-stack e-commerce marketplace featuring product management, shopping cart functionality, and secure transactions.",
    problem:
      "Generic e-commerce platforms are bloated, slow, and expensive to customize, while custom builds often lack secure API design and clean codebase separation.",
    solution:
      "AffordShop delivers a decoupled full-stack React-Express-PostgreSQL application with clean data endpoints, session validation, and optimized loading times.",
    myRole:
      "Full Stack Developer. Developed the Express.js backend REST APIs, PostgreSQL data schemas, cart state logic, and Tailwind-based UI components.",
    challenges: [
      "Managing complex relational database schemas for orders",
      "Optimizing state consistency for shopping cart",
      "Implementing secure session routing"
    ],
    learnings: [
      "Relational database design (PostgreSQL)",
      "RESTful API design and middleware execution",
      "State synchronization and storage caching"
    ]
  },
  {
    id: 5,
    title: "Avis Saloon",
    subtitle: "Luxury Salon Management & Appointment Platform",
    description:
      "A premium business website developed for AVIS Salon featuring online appointment booking, service management, product showcase, customer engagement, and a modern responsive user experience that strengthens the salon's digital presence.",
    image: "/projects/avis.png",
    category: "Business Solution",
    featured: false,
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Firebase",
      "JavaScript"
    ],
    features: [
      "Online Appointment Booking",
      "Service Management",
      "Product Showcase",
      "Responsive Design",
      "Modern UI/UX",
      "Business Branding"
    ],
    github: "",
    live: "https://avis-saloon.vercel.app",
    badge: "Client Project",
    accent: "#F59E0B",
    overview:
      "AVIS Salon is a luxury salon management and booking portal featuring online appointment scheduling, service showcase, product displays, and customer engagement tools.",
    problem:
      "Traditional salon businesses suffer from booking friction, manual schedule management, and lack of visual branding for high-end services.",
    solution:
      "Created a modern appointment management platform with real-time slot selection, visual portfolios, service categorization, and branding pages.",
    myRole:
      "Freelance Full Stack Developer. Designed the branding language, built booking flows, and implemented Firebase database logic for slot reservations.",
    challenges: [
      "Preventing scheduling conflicts in real-time bookings",
      "Designing an elegant, high-end user interface matching salon aesthetics",
      "Managing client-side appointment states"
    ],
    learnings: [
      "Real-time appointment slot concurrency locking",
      "Luxury UI/UX design styling patterns",
      "Firebase Firestore database querying"
    ]
  },
  {
    id: 6,
    title: "UR Salon",
    subtitle: "Professional Salon Website",
    description:
      "A modern salon website designed to showcase premium grooming services, pricing, products, and brand identity through an elegant and responsive interface.",
    image: "/projects/ur.png",
    category: "Business Website",
    featured: false,
    technologies: [
      "React",
      "Tailwind CSS",
      "JavaScript"
    ],
    features: [
      "Service Showcase",
      "Pricing Section",
      "Product Display",
      "Responsive Layout",
      "Premium UI"
    ],
    github: "",
    live: "https://ur-salon.in",
    badge: "Business Website",
    accent: "#0F172A",
    overview:
      "UR Salon is a professional salon website designed to showcase premium grooming services, pricing, and brand identity through an elegant user experience.",
    problem:
      "Local grooming services need an online presence to publish service descriptions and pricing catalogs without complex admin systems.",
    solution:
      "A lightweight, highly responsive business marketing site displaying services, interactive pricing tables, and salon portfolios.",
    myRole:
      "Frontend Developer. Designed and developed the user interface, custom CSS animations, responsive pricing matrices, and contact call-to-actions.",
    challenges: [
      "Implementing performant CSS layouts for interactive pricing menus",
      "Ensuring pixel-perfect responsive layouts on small devices",
      "Optimizing image assets for ultra-fast load times"
    ],
    learnings: [
      "Advanced responsive layouts",
      "Static site optimization and asset delivery",
      "Interactive web transitions and menu systems"
    ]
  }
];

export default projects;