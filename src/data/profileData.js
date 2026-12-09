export const siteConfig = {
  name: "Deepak V",
  brandLabel: "Deepak V",
  title: "Deepak V | Full Stack Developer & Open Source Developer",
  description:
    "Deepak V is a full-stack developer building web applications, open-source developer tools, and business software. Explore projects, technical experience, research, and achievements.",
  canonicalUrl: "https://deepakvdev.vercel.app/",
  location: "Chennai, India",
  resumeUrl: import.meta.env.VITE_RESUME_URL?.trim() || "",
};

export const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Work", href: "#work", id: "work" },
  { label: "About", href: "#about", id: "about" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Research", href: "#research", id: "research" },
  { label: "Achievements", href: "#achievements", id: "achievements" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const socialLinks = [
  {
    name: "GitHub",
    handle: "DeepakV077",
    href: "https://github.com/DeepakV077",
    ariaLabel: "Visit Deepak V on GitHub",
  },
  {
    name: "LinkedIn",
    handle: "Deepak V",
    href: "https://linkedin.com/in/deepakv30082006",
    ariaLabel: "Visit Deepak V on LinkedIn",
  },
  {
    name: "npm",
    handle: "securetrail",
    href: "https://www.npmjs.com/package/securetrail",
    ariaLabel: "View SecureTrail package on npm",
  },
];

export const heroData = {
  eyebrow: "FULL STACK DEVELOPER · OPEN SOURCE",
  headline: "I build software that solves real problems.",
  description:
    "I'm Deepak V, a full-stack developer building web applications, developer tools, and business software. I combine software engineering and thoughtful design to create reliable, user-focused digital products.",
  primaryCta: {
    label: "Explore My Work",
    href: "#work",
  },
  secondaryCta: {
    label: "Download Resume",
  },
  portrait: {
    src: "/profile.webp",
    alt: "Portrait of Deepak V, Full Stack Developer and Open-Source Developer",
    width: 720,
    height: 576,
  },
};

export const aboutData = {
  eyebrow: "ABOUT",
  heading: "Engineering practical software with clarity and care.",
  paragraphs: [
    "I'm Deepak V, a Computer Science Engineering student and Full Stack Developer passionate about building practical software products and reliable web applications.",
    "My work spans full-stack development, open-source developer tools, business applications, and UI/UX design. I currently contribute as Technical Lead at Zyra Academy, Design Lead of the IEEE Computer Society, IEEE-HKN Member, and Magic Member of the SEC Computer Society.",
    "I combine software engineering, design thinking, and problem-solving while strengthening my expertise in Data Structures and Algorithms, system design, and modern development practices.",
  ],
  education: {
    institution: "Sri Sairam Engineering College, Chennai",
    degree: "B.E. Computer Science and Engineering",
    period: "2024 – 2028",
    cgpa: "8.91 / 10 (up to Semester 3)",
  },
  focusAreas: [
    {
      label: "Engineering Focus",
      value: "MERN Stack, TypeScript CLIs, PostgreSQL & Supabase",
    },
    {
      label: "Design & Craft",
      value: "UI/UX Design, Responsive Systems & Video Editing",
    },
    {
      label: "Core Foundations",
      value: "Data Structures & Algorithms, OOP, DBMS & System Design",
    },
  ],
};

export const contactData = {
  eyebrow: "CONTACT",
  headline: "Let's build something meaningful.",
  description:
    "I'm open to software engineering internships, full-stack roles, freelance web applications, and technical collaboration.",
  opportunities: [
    "Internship opportunities",
    "Software engineering roles",
    "Freelance projects",
    "Technical collaboration",
  ],
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || "",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || "",
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || "",
  },
};
