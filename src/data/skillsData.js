import {
  Code2,
  ServerCog,
  Database,
  Binary,
  BrainCircuit,
  Palette,
  Clapperboard,
  Wrench,
  Rocket,
} from "lucide-react";

const skills = [
  {
    title: "Frontend",
    icon: Code2,
    items: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },

  {
    title: "Backend",
    icon: ServerCog,
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
    ],
  },

  {
    title: "Databases",
    icon: Database,
    items: [
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "Firestore",
    ],
  },

  {
    title: "Programming",
    icon: Binary,
    items: [
      "Java",
      "Python",
      "C",
      "C++",
      "JavaScript",
    ],
  },

  {
    title: "Core CS",
    icon: BrainCircuit,
    items: [
      "Data Structures",
      "Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "SQL",
    ],
  },

  {
    title: "Design",
    icon: Palette,
    items: [
      "UI/UX Design",
      "Figma",
      "Wireframing",
      "Prototyping",
    ],
  },

  {
    title: "Creative",
    icon: Clapperboard,
    items: [
      "Video Editing",
      "Graphic Design",
      "Branding",
      "Content Creation",
    ],
  },

  {
    title: "Tools",
    icon: Wrench,
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Vercel",
      "npm",
    ],
  },

  {
    title: "Currently Learning",
    icon: Rocket,
    items: [
      "Artificial Intelligence",
      "System Design",
      "Next.js",
      "Docker",
      "Cloud Computing",
    ],
  },
];

export default skills;